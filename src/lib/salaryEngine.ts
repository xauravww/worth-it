"use server";

import prisma from "@/lib/db";
import { performWebSearch } from "@/lib/searchService";
import {
  ATSJob,
  fetchAshbyJobs,
  fetchGreenhouseJobs,
  fetchLeverJobs,
  fetchSmartRecruitersJobs,
} from "@/lib/atsScraper";
import indiaCompanies from "@/lib/companies_india.json";

export interface SalaryResult {
  marketCtcLpa: number;
  currentCtcLpa: number | null;
  expectedRange: string;
  verdict: "Underpaid" | "Fairly Paid" | "Well Paid" | "Market Benchmark";
  confidence: "Low" | "Medium" | "High";
  explanation: string;
  sources: { title: string; url: string; source: string }[];
  jobs: ATSJob[];
}

export async function processSalaryRequest(query: string): Promise<SalaryResult> {
  const ctcMatch = query.match(/(\d+(?:\.\d+)?)\s*(?:lpa|lakhs?|lac)/i);
  const expMatch = query.match(/(\d+(?:\.\d+)?)\s*(?:yrs?|years?|yoe)/i);
  const locMatch = query.match(/\bin\s+([a-zA-Z\s]{2,25})/i);

  const currentCtcLpa = ctcMatch ? parseFloat(ctcMatch[1]) : null;
  const experienceYrs = expMatch ? parseFloat(expMatch[1]) : 0;
  const location = locMatch ? locMatch[1].trim() : "India";

  const role = query
    .replace(ctcMatch?.[0] || "", "")
    .replace(expMatch?.[0] || "", "")
    .replace(locMatch?.[0] || "", "")
    .replace(/\b(at|for|with|ctc|salary)\b/gi, "")
    .trim() || query;

  const [history, webResults, jobs] = await Promise.all([
    prisma.salaryEntry.findMany({
      where: { role: { contains: role.split(" ")[0], mode: "insensitive" } },
      orderBy: { timestamp: "desc" },
      take: 10,
    }),
    performWebSearch(`${role} ${experienceYrs > 0 ? `${experienceYrs} years` : ""} salary in ${location} India LPA`),
    fetchMatchingJobs(role),
  ]);

  if (currentCtcLpa && role.length > 2) {
    await prisma.salaryEntry.create({
      data: { role, location, experienceYrs, ctcLpa: currentCtcLpa, source: "user" },
    });
  }

  const sources = webResults.slice(0, 6).map((r) => {
    let source = "web";
    try {
      source = new URL(r.href).hostname.replace(/^www\./, "");
    } catch {
      // ignore
    }
    return { title: r.title, url: r.href, source };
  });

  const apiUrl = process.env.AI_SERVICE_URL || "http://100.81.27.4:3010/v1/chat/completions";
  const apiKey = process.env.AI_CLIENT_API_KEY || "";
  const model = process.env.AI_MODEL || "gpt-6-astra";

  const snippets = webResults
    .slice(0, 6)
    .map((r) => `- ${r.title}: ${r.body}`)
    .join("\n");

  const prompt = `You are an Indian tech compensation analyst.
Role: ${role}
Experience: ${experienceYrs} years
Location: ${location}
Current CTC: ${currentCtcLpa ? `${currentCtcLpa} LPA` : "Not provided"}
History entries: ${history.map((h) => `${h.role} (${h.experienceYrs}y): ${h.ctcLpa} LPA`).join(", ") || "None"}
Web snippets:
${snippets}

Return ONLY valid JSON:
{
  "marketCtcLpa": <number in LPA, e.g. 18.5>,
  "expectedRange": "<e.g. ₹14 LPA - ₹22 LPA>",
  "verdict": "<Underpaid | Fairly Paid | Well Paid | Market Benchmark>",
  "confidence": "<Low | Medium | High>",
  "explanation": "<2 concise sentences>"
}`;

  try {
    const res = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [{ role: "user", content: prompt }],
        temperature: 0.2,
      }),
      signal: AbortSignal.timeout(10000),
    });

    const data = await res.json();
    const raw = data.choices?.[0]?.message?.content || "";
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    const parsed = JSON.parse(jsonMatch ? jsonMatch[0] : raw);

    return {
      marketCtcLpa: Number(parsed.marketCtcLpa) || currentCtcLpa || 12,
      currentCtcLpa,
      expectedRange: parsed.expectedRange || "₹10 LPA - ₹18 LPA",
      verdict: parsed.verdict || (currentCtcLpa ? "Fairly Paid" : "Market Benchmark"),
      confidence: parsed.confidence || "Medium",
      explanation: parsed.explanation || "Based on current Indian market listings.",
      sources,
      jobs,
    };
  } catch {
    return {
      marketCtcLpa: currentCtcLpa || 12,
      currentCtcLpa,
      expectedRange: "₹10 LPA - ₹18 LPA",
      verdict: currentCtcLpa ? "Fairly Paid" : "Market Benchmark",
      confidence: "Low",
      explanation: "Estimated from available market listings.",
      sources,
      jobs,
    };
  }
}

async function fetchMatchingJobs(role: string): Promise<ATSJob[]> {
  const entries = Object.entries(indiaCompanies as Record<string, string>)
    .filter(([, host]) =>
      /greenhouse\.io|ashbyhq\.com|lever\.co|smartrecruiters\.com/.test(host)
    )
    .slice(0, 8);

  const batches = await Promise.allSettled(
    entries.map(([slug, host]) => {
      if (host.includes("greenhouse")) return fetchGreenhouseJobs(slug);
      if (host.includes("ashbyhq")) return fetchAshbyJobs(slug);
      if (host.includes("lever")) return fetchLeverJobs(slug);
      return fetchSmartRecruitersJobs(slug);
    })
  );

  const keywords = role
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 2);

  const allJobs = batches
    .filter((b): b is PromiseFulfilledResult<ATSJob[]> => b.status === "fulfilled")
    .flatMap((b) => b.value);

  const matched = allJobs.filter((j) =>
    keywords.some((kw) => j.title.toLowerCase().includes(kw))
  );
  return (matched.length > 0 ? matched : allJobs).slice(0, 6);
}
