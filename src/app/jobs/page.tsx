export const revalidate = 43200; // 12 hours (2x/day)

import Link from "next/link";
import { ArrowRight, Briefcase } from "lucide-react";
import prisma from "@/lib/db";
import JobsTable from "@/components/JobsTable";
import {
  ATSJob,
  fetchAshbyJobs,
  fetchGreenhouseJobs,
  fetchLeverJobs,
  fetchSmartRecruitersJobs,
} from "@/lib/atsScraper";
import indiaCompanies from "@/lib/companies_india.json";

async function getLiveIndiaJobs(): Promise<ATSJob[]> {
  const [dbJobs, totalCount] = await Promise.all([
    prisma.job.findMany({
      orderBy: { updatedAt: "desc" },
      take: 30,
    }),
    prisma.job.count(),
  ]);
  if (dbJobs.length > 0) {
    return dbJobs.map((j) => ({
      id: j.id,
      company: j.company,
      title: j.title,
      location: j.location,
      url: j.url,
      ats: j.ats as ATSJob["ats"],
      salary: j.salary,
      postedAt: j.postedAt,
    }));
  }

  const entries = Object.entries(indiaCompanies as Record<string, string>)
    .filter(([, host]) =>
      /greenhouse\.io|ashbyhq\.com|lever\.co|smartrecruiters\.com/.test(host)
    )
    .slice(0, 20);

  const batches = await Promise.allSettled(
    entries.map(([slug, host]) => {
      if (host.includes("greenhouse")) return fetchGreenhouseJobs(slug);
      if (host.includes("ashbyhq")) return fetchAshbyJobs(slug);
      if (host.includes("lever")) return fetchLeverJobs(slug);
      return fetchSmartRecruitersJobs(slug);
    })
  );

  return batches
    .filter((b): b is PromiseFulfilledResult<ATSJob[]> => b.status === "fulfilled")
  return { jobs: [] as ATSJob[], total: 0 };
}

export default async function JobsPage() {
  const [dbJobs, totalCount] = await Promise.all([
    prisma.job.findMany({ orderBy: { updatedAt: "desc" }, take: 30 }),
    prisma.job.count(),
  ]);
  const jobs: ATSJob[] = dbJobs.map((j) => ({
    id: j.id,
    company: j.company,
    title: j.title,
    location: j.location,
    url: j.url,
    ats: j.ats as ATSJob["ats"],
    salary: j.salary,
    postedAt: j.postedAt,
  }));

  return (
    <main className="bg-brand-white text-brand-black font-sans selection:bg-brand-lime selection:text-brand-black min-h-[calc(100vh-8rem)]">
      <section className="border-b-2 border-brand-black bg-brand-sky/30 py-14 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 bg-brand-lime border-2 border-brand-black px-3 py-1 font-mono font-bold uppercase text-xs shadow-brutal-sm mb-4">
              <Briefcase className="w-3.5 h-3.5" /> Live Roles
            </span>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
              Open Jobs
            </h1>
            <p className="font-mono text-sm md:text-base text-brand-black/80 mt-2">
              Live roles from Indian &amp; global tech companies. Check the fair CTC before you apply.
            </p>
          </div>
          <Link
            href="/salary"
            className="w-fit bg-brand-black text-brand-white px-6 py-3 border-2 border-brand-black font-bold uppercase text-xs shadow-brutal hover:bg-brand-lime hover:text-brand-black transition-colors flex items-center gap-2"
          >
            Check Your CTC <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12">
        <JobsTable jobs={jobs} initialTotal={totalCount} />
      </section>
    </main>
  );
}
