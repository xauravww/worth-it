import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import {
  ATSJob,
  fetchAshbyJobs,
  fetchCustomCareerJobs,
  fetchGreenhouseJobs,
  fetchLeverJobs,
  fetchRipplingJobs,
  fetchSmartRecruitersJobs,
  fetchWorkdayJobs,
} from "@/lib/atsScraper";
import indiaCompanies from "@/lib/companies_india.json";
import globalCompanies from "@/lib/companies.json";

const ID_CHUNK_SIZE = 1000;

export async function POST(req: Request) {
  const { searchParams } = new URL(req.url);
  const limit = Number(searchParams.get("limit")) || 50;
  const offset = Number(searchParams.get("offset")) || 0;
  const shouldPrune = searchParams.get("prune") === "true";
  const graceHoursParam = searchParams.get("graceHours");
  const graceHours = graceHoursParam !== null ? Math.max(0, Number(graceHoursParam) || 0) : 48;
  const syncStartedAt = new Date();
  const pruneCutoff = new Date(syncStartedAt.getTime() - graceHours * 60 * 60 * 1000);

  const merged: Record<string, string> = {
    ...(globalCompanies as Record<string, string>),
    ...(indiaCompanies as Record<string, string>),
  };

  const allEntries = Object.entries(merged).filter(
    ([, host]) => !/internshala\.com|unstop\.com|ycombinator\.com|gullyhire\.in/.test(host)
  );
  const entries = allEntries.slice(offset, offset + limit);

  const batches = await Promise.allSettled(
    entries.map(async ([slug, host]) => {
      let jobs: ATSJob[];
      if (host.includes("greenhouse")) jobs = await fetchGreenhouseJobs(slug);
      else if (host.includes("ashbyhq")) jobs = await fetchAshbyJobs(slug);
      else if (host.includes("lever")) jobs = await fetchLeverJobs(slug);
      else if (host.includes("rippling")) jobs = await fetchRipplingJobs(slug);
      else if (host.includes("smartrecruiters")) jobs = await fetchSmartRecruitersJobs(slug);
      else if (host.includes("myworkdayjobs.com")) jobs = await fetchWorkdayJobs(`https://${host}`, slug);
      else jobs = await fetchCustomCareerJobs(`https://${host}/careers`, slug);
      return { slug, host, jobs };
    })
  );

  const successful = batches
    .filter((b): b is PromiseFulfilledResult<{ slug: string; host: string; jobs: ATSJob[] }> => b.status === "fulfilled")
    .map((b) => b.value);

  const jobs: ATSJob[] = successful.flatMap((b) => b.jobs);
  let inserted = 0;
  let refreshed = 0;
  let pruned = 0;

  if (jobs.length > 0) {
    const createResult = await prisma.job.createMany({
      data: jobs.map((j) => ({
        id: j.id,
        company: j.company,
        title: j.title,
        location: j.location,
        url: j.url,
        ats: j.ats,
        salary: j.salary,
        postedAt: j.postedAt,
      })),
      skipDuplicates: true,
    });
    inserted = createResult.count;

    const allIds = Array.from(new Set(jobs.map((j) => j.id)));
    for (let i = 0; i < allIds.length; i += ID_CHUNK_SIZE) {
      const chunk = allIds.slice(i, i + ID_CHUNK_SIZE);
      const upd = await prisma.job.updateMany({
        where: { id: { in: chunk } },
        data: { updatedAt: syncStartedAt },
      });
      refreshed += upd.count;
    }
  }

  const companiesWithJobs = successful.filter((b) => b.jobs.length > 0);

  if (shouldPrune) {
    for (const entry of companiesWithJobs) {
      // Skip pruning responses that may be paginated/capped so un-fetched pages aren't dropped.
      if (entry.host.includes("smartrecruiters") && entry.jobs.length >= 100) {
        continue;
      }
      if (entry.host.includes("myworkdayjobs.com") && entry.jobs.length >= 20) {
        continue;
      }
      if (!/(greenhouse|ashbyhq|lever|rippling|smartrecruiters|myworkdayjobs\.com)/.test(entry.host)) {
        continue;
      }
      const activeIds = entry.jobs.map((j) => j.id);
      const del = await prisma.job.deleteMany({
        where: {
          company: entry.slug,
          id: { notIn: activeIds },
          updatedAt: { lt: pruneCutoff },
        },
      });
      pruned += del.count;
    }
  }

  const total = await prisma.job.count();
  return NextResponse.json({
    totalCompanies: allEntries.length,
    companiesProcessed: entries.length,
    companiesWithJobs: companiesWithJobs.length,
    fetched: jobs.length,
    inserted,
    refreshed,
    pruned,
    totalInDb: total,
    hasMore: offset + entries.length < allEntries.length,
  });
}
