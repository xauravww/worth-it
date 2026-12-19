#!/usr/bin/env node
/**
 * Daily Worth-It ATS jobs sync + stale-job pruning.
 * Runs directly against PostgreSQL via Prisma (no dependency on Next.js dev/prod server).
 *
 * Usage:
 *   node scripts/sync-jobs-daily.mjs                     # full sync across all companies (48h prune grace)
 *   node scripts/sync-jobs-daily.mjs --limit=50 --offset=0 --dry-run
 *   node scripts/sync-jobs-daily.mjs --limit=50 --offset=0 --grace-hours=0
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

require("dotenv").config({ path: path.join(ROOT, ".env") });
const { PrismaClient } = require("@prisma/client");
const globalCompanies = require(path.join(ROOT, "src/lib/companies.json"));
const indiaCompanies = require(path.join(ROOT, "src/lib/companies_india.json"));

const LOCK_FILE = "/tmp/worthit-jobs-sync.lock";
const ID_CHUNK_SIZE = 1000;
const FETCH_TIMEOUT_MS = 6000;

function parseArgs(argv) {
  const opts = {
    batchSize: 50,
    offset: 0,
    maxCompanies: Infinity,
    graceHours: 48,
    prune: true,
    dryRun: false,
  };
  for (const arg of argv) {
    if (arg.startsWith("--limit=")) opts.maxCompanies = Number(arg.split("=")[1]) || Infinity;
    else if (arg.startsWith("--batch-size=")) opts.batchSize = Math.max(1, Number(arg.split("=")[1]) || 50);
    else if (arg.startsWith("--offset=")) opts.offset = Math.max(0, Number(arg.split("=")[1]) || 0);
    else if (arg.startsWith("--grace-hours=")) opts.graceHours = Math.max(0, Number(arg.split("=")[1]) || 0);
    else if (arg === "--no-prune") opts.prune = false;
    else if (arg === "--dry-run") opts.dryRun = true;
  }
  return opts;
}

function extractSalary(text) {
  if (!text) return null;
  const match = text.match(
    /(?:₹|\$|€|£|\bRs\.?)\s?[\d,]{2,}(?:\.\d+)?\s?(?:k|m|lakh|lakhs|lac|crore|cr)?(?:\s?[-–to]+\s?(?:₹|\$|€|£|\bRs\.?)?\s?[\d,]{2,}(?:\.\d+)?\s?(?:k|m|lakh|lakhs|lac|crore|cr)?)?/i
  );
  return match ? match[0].trim() : null;
}

async function fetchGreenhouseJobs(slug) {
  try {
    const res = await fetch(`https://boards-api.greenhouse.io/v1/boards/${slug}/jobs?content=true`, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!res.ok) return { ok: false, jobs: [] };
    const data = await res.json();
    const jobs = (data.jobs || []).map((j) => ({
      id: `gh-${j.id}`,
      company: slug,
      title: j.title || "",
      location: j.location?.name || "Remote",
      url: j.absolute_url || "",
      ats: "greenhouse",
      salary: extractSalary(j.content || ""),
      postedAt: j.updated_at || new Date().toISOString(),
    }));
    return { ok: true, jobs };
  } catch {
    return { ok: false, jobs: [] };
  }
}

async function fetchLeverJobs(slug) {
  try {
    const res = await fetch(`https://api.lever.co/v0/postings/${slug}?mode=json`, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!res.ok) return { ok: false, jobs: [] };
    const data = await res.json();
    if (!Array.isArray(data)) return { ok: false, jobs: [] };
    const jobs = data.map((j) => ({
      id: `lv-${j.id}`,
      company: slug,
      title: j.text || "",
      location: j.categories?.location || "Remote",
      url: j.hostedUrl || "",
      ats: "lever",
      salary: extractSalary(j.descriptionPlain || ""),
      postedAt: j.createdAt ? new Date(j.createdAt).toISOString() : new Date().toISOString(),
    }));
    return { ok: true, jobs };
  } catch {
    return { ok: false, jobs: [] };
  }
}

async function fetchAshbyJobs(slug) {
  try {
    const res = await fetch(`https://api.ashbyhq.com/posting-api/job-board/${slug}`, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!res.ok) return { ok: false, jobs: [] };
    const data = await res.json();
    const jobs = (data.jobs || []).map((j) => ({
      id: `ab-${j.id}`,
      company: slug,
      title: j.title || "",
      location: j.location || "Remote",
      url: j.jobUrl || "",
      ats: "ashby",
      salary: j.compensation?.compensationTierSummary || extractSalary(j.descriptionPlain || ""),
      postedAt: j.publishedAt || new Date().toISOString(),
    }));
    return { ok: true, jobs };
  } catch {
    return { ok: false, jobs: [] };
  }
}

async function fetchSmartRecruitersJobs(slug) {
  try {
    const res = await fetch(`https://api.smartrecruiters.com/v1/companies/${slug}/postings?limit=100`, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!res.ok) return { ok: false, jobs: [] };
    const data = await res.json();
    const jobs = (data.content || []).map((j) => ({
      id: `sr-${j.id}`,
      company: slug,
      title: j.name || "",
      location: j.location?.city ? `${j.location.city}, ${j.location.country}` : "Remote",
      url: `https://jobs.smartrecruiters.com/${slug}/${j.id}`,
      ats: "smartrecruiters",
      salary: null,
      postedAt: j.releasedDate || new Date().toISOString(),
    }));
    return { ok: true, jobs };
  } catch {
    return { ok: false, jobs: [] };
  }
}

async function fetchRipplingJobs(slug) {
  try {
    const res = await fetch(`https://api.rippling.com/platform/api/ats/v1/board/${slug}/jobs`, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!res.ok) return { ok: false, jobs: [] };
    const data = await res.json();
    const list = Array.isArray(data) ? data : data.jobs || [];
    const jobs = list.map((j) => ({
      id: `rp-${j.uuid || j.id}`,
      company: slug,
      title: j.name || j.title || "",
      location: j.workLocation?.label || "Remote",
      url: j.url || `https://ats.rippling.com/${slug}/jobs/${j.uuid || j.id}`,
      ats: "rippling",
      salary: extractSalary(j.description || ""),
      postedAt: j.createdAt || new Date().toISOString(),
    }));
    return { ok: true, jobs };
  } catch {
    return { ok: false, jobs: [] };
  }
}

async function fetchWorkdayJobs(workdayUrl, slug) {
  try {
    const u = new URL(workdayUrl);
    const tenant = u.hostname.split(".")[0];
    const res = await fetch(`https://${u.hostname}/wday/cxs/${tenant}/External/jobs`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "User-Agent": "Mozilla/5.0" },
      body: JSON.stringify({ appliedFacets: {}, limit: 20, offset: 0, searchText: "" }),
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!res.ok) return { ok: false, jobs: [] };
    const data = await res.json();
    const jobs = (data.jobPostings || []).map((j) => ({
      id: `wd-${tenant}-${j.bulletFields?.[0] || j.externalPath}`,
      company: slug,
      title: j.title || "",
      location: j.locationsText || "Remote",
      url: `https://${u.hostname}${j.externalPath || ""}`,
      ats: "workday",
      salary: null,
      postedAt: j.postedOn || new Date().toISOString(),
    }));
    return { ok: true, jobs };
  } catch {
    return { ok: false, jobs: [] };
  }
}

function fetchByHost(slug, host) {
  if (host.includes("greenhouse")) return fetchGreenhouseJobs(slug);
  if (host.includes("ashbyhq")) return fetchAshbyJobs(slug);
  if (host.includes("lever")) return fetchLeverJobs(slug);
  if (host.includes("rippling")) return fetchRipplingJobs(slug);
  if (host.includes("smartrecruiters")) return fetchSmartRecruitersJobs(slug);
  if (host.includes("myworkdayjobs.com")) return fetchWorkdayJobs(`https://${host}`, slug);
  return Promise.resolve({ ok: false, jobs: [] });
}

function canPruneCompany(host, jobsLength) {
  if (jobsLength <= 0) return false;
  if (host.includes("smartrecruiters") && jobsLength >= 100) return false;
  if (host.includes("myworkdayjobs.com") && jobsLength >= 20) return false;
  return /(greenhouse|ashbyhq|lever|rippling|smartrecruiters|myworkdayjobs\.com)/.test(host);
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const startedAt = new Date();
  const pruneCutoff = new Date(startedAt.getTime() - opts.graceHours * 60 * 60 * 1000);

  if (fs.existsSync(LOCK_FILE)) {
    const pid = Number(fs.readFileSync(LOCK_FILE, "utf8").trim());
    let running = false;
    if (pid) {
      try {
        process.kill(pid, 0);
        running = true;
      } catch {}
    }
    if (running) {
      console.log(`[${startedAt.toISOString()}] Sync already running (pid ${pid}); exiting.`);
      return;
    }
  }
  fs.writeFileSync(LOCK_FILE, String(process.pid));

  const prisma = new PrismaClient();
  try {
    const merged = { ...globalCompanies, ...indiaCompanies };
    const entries = Object.entries(merged)
      .filter(([, host]) => !/internshala\.com|unstop\.com|ycombinator\.com|gullyhire\.in/.test(host))
      .filter(([, host]) => /(greenhouse|ashbyhq|lever|rippling|smartrecruiters|myworkdayjobs\.com)/.test(host));

    const target = entries.slice(opts.offset, opts.offset + opts.maxCompanies);
    const totalBefore = await prisma.job.count();
    console.log(
      `[${startedAt.toISOString()}] Starting Worth-It sync: ${target.length}/${entries.length} ATS companies | prune=${opts.prune} (grace=${opts.graceHours}h) | dryRun=${opts.dryRun} | dbBefore=${totalBefore}`
    );

    let totalFetched = 0;
    let totalInserted = 0;
    let totalRefreshed = 0;
    let totalPruned = 0;
    let companiesWithJobs = 0;

    for (let offset = 0; offset < target.length; offset += opts.batchSize) {
      const batch = target.slice(offset, offset + opts.batchSize);
      const results = await Promise.all(
        batch.map(async ([slug, host]) => {
          const { ok, jobs } = await fetchByHost(slug, host);
          return { slug, host, ok, jobs };
        })
      );

      const batchJobs = results.flatMap((r) => r.jobs);
      totalFetched += batchJobs.length;
      companiesWithJobs += results.filter((r) => r.jobs.length > 0).length;

      let batchInserted = 0;
      let batchRefreshed = 0;
      let batchPruned = 0;

      if (!opts.dryRun && batchJobs.length > 0) {
        const createRes = await prisma.job.createMany({
          data: batchJobs,
          skipDuplicates: true,
        });
        batchInserted = createRes.count;

        const ids = Array.from(new Set(batchJobs.map((j) => j.id)));
        for (let i = 0; i < ids.length; i += ID_CHUNK_SIZE) {
          const chunk = ids.slice(i, i + ID_CHUNK_SIZE);
          const updRes = await prisma.job.updateMany({
            where: { id: { in: chunk } },
            data: { updatedAt: startedAt },
          });
          batchRefreshed += updRes.count;
        }
      }

      if (opts.prune) {
        for (const r of results) {
          if (!r.ok || !canPruneCompany(r.host, r.jobs.length)) continue;
          const activeIds = r.jobs.map((j) => j.id);
          if (opts.dryRun) {
            batchPruned += await prisma.job.count({
              where: {
                company: r.slug,
                id: { notIn: activeIds },
                updatedAt: { lt: pruneCutoff },
              },
            });
          } else {
            const delRes = await prisma.job.deleteMany({
              where: {
                company: r.slug,
                id: { notIn: activeIds },
                updatedAt: { lt: pruneCutoff },
              },
            });
            batchPruned += delRes.count;
          }
        }
      }

      totalInserted += batchInserted;
      totalRefreshed += batchRefreshed;
      totalPruned += batchPruned;

      console.log(
        `  batch ${offset}-${offset + batch.length}: fetched=${batchJobs.length} inserted=${batchInserted} refreshed=${batchRefreshed} pruned=${batchPruned}`
      );
    }

    const totalAfter = await prisma.job.count();
    const elapsedSec = ((Date.now() - startedAt.getTime()) / 1000).toFixed(1);
    console.log(
      `[${new Date().toISOString()}] Done in ${elapsedSec}s | companiesWithJobs=${companiesWithJobs} fetched=${totalFetched} inserted=${totalInserted} refreshed=${totalRefreshed} pruned=${totalPruned} | dbBefore=${totalBefore} dbAfter=${totalAfter}`
    );
  } finally {
    await prisma.$disconnect();
    try {
      fs.unlinkSync(LOCK_FILE);
    } catch {}
  }
}

main().catch((err) => {
  console.error("Sync failed:", err);
  try {
    fs.unlinkSync(LOCK_FILE);
  } catch {}
  process.exit(1);
});
