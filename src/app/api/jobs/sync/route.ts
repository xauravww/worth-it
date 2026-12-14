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

export async function POST(req: Request) {
  const { searchParams } = new URL(req.url);
  const limit = Number(searchParams.get("limit")) || 50;
  const offset = Number(searchParams.get("offset")) || 0;

  const merged: Record<string, string> = {
    ...(globalCompanies as Record<string, string>),
    ...(indiaCompanies as Record<string, string>),
  };

  const entries = Object.entries(merged)
    .filter(([, host]) =>
      !/internshala\.com|unstop\.com|ycombinator\.com|gullyhire\.in/.test(host)
    )
    .slice(offset, offset + limit);

  const batches = await Promise.allSettled(
    entries.map(([slug, host]) => {
      if (host.includes("greenhouse")) return fetchGreenhouseJobs(slug);
      if (host.includes("ashbyhq")) return fetchAshbyJobs(slug);
      if (host.includes("lever")) return fetchLeverJobs(slug);
      if (host.includes("rippling")) return fetchRipplingJobs(slug);
      if (host.includes("smartrecruiters")) return fetchSmartRecruitersJobs(slug);
      if (host.includes("myworkdayjobs.com")) return fetchWorkdayJobs(`https://${host}`, slug);
      return fetchCustomCareerJobs(`https://${host}/careers`, slug);
    })
  );

  const jobs: ATSJob[] = batches
    .filter((b): b is PromiseFulfilledResult<ATSJob[]> => b.status === "fulfilled")
    .flatMap((b) => b.value);

  if (jobs.length > 0) {
    await prisma.job.createMany({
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
  }

  const total = await prisma.job.count();
  return NextResponse.json({
    companiesProcessed: entries.length,
    fetched: jobs.length,
    totalInDb: total,
  });
}
