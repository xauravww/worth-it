export interface ATSJob {
  id: string;
  company: string;
  title: string;
  location: string;
  url: string;
  ats:
    | "greenhouse"
    | "lever"
    | "ashby"
    | "smartrecruiters"
    | "workable"
    | "recruitee"
    | "breezy"
    | "rippling"
    | "workday"
    | "keka"
    | "freshteam"
    | "custom";
  salary: string | null;
  postedAt: string;
}

function extractSalary(text: string): string | null {
  const match = text.match(
    /(?:₹|\$|€|£|\bRs\.?)\s?[\d,]{2,}(?:\.\d+)?\s?(?:k|m|lakh|lakhs|lac|crore|cr)?(?:\s?[-–to]+\s?(?:₹|\$|€|£|\bRs\.?)?\s?[\d,]{2,}(?:\.\d+)?\s?(?:k|m|lakh|lakhs|lac|crore|cr)?)?/i
  );
  return match ? match[0].trim() : null;
}

export async function fetchGreenhouseJobs(companySlug: string): Promise<ATSJob[]> {
  try {
    const res = await fetch(
      `https://boards-api.greenhouse.io/v1/boards/${companySlug}/jobs?content=true`,
      { signal: AbortSignal.timeout(6000) }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return (data.jobs || []).map((j: any) => ({
      id: `gh-${j.id}`,
      company: companySlug,
      title: j.title || "",
      location: j.location?.name || "Remote",
      url: j.absolute_url || "",
      ats: "greenhouse" as const,
      salary: extractSalary(j.content || ""),
      postedAt: j.updated_at || new Date().toISOString(),
    }));
  } catch {
    return [];
  }
}

export async function fetchLeverJobs(companySlug: string): Promise<ATSJob[]> {
  try {
    const res = await fetch(
      `https://api.lever.co/v0/postings/${companySlug}?mode=json`,
      { signal: AbortSignal.timeout(6000) }
    );
    if (!res.ok) return [];
    const data = await res.json();
    if (!Array.isArray(data)) return [];
    return data.map((j: any) => ({
      id: `lv-${j.id}`,
      company: companySlug,
      title: j.text || "",
      location: j.categories?.location || "Remote",
      url: j.hostedUrl || "",
      ats: "lever" as const,
      salary: extractSalary(j.descriptionPlain || ""),
      postedAt: j.createdAt ? new Date(j.createdAt).toISOString() : new Date().toISOString(),
    }));
  } catch {
    return [];
  }
}

export async function fetchAshbyJobs(companySlug: string): Promise<ATSJob[]> {
  try {
    const res = await fetch(
      `https://api.ashbyhq.com/posting-api/job-board/${companySlug}`,
      { signal: AbortSignal.timeout(6000) }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return (data.jobs || []).map((j: any) => ({
      id: `ab-${j.id}`,
      company: companySlug,
      title: j.title || "",
      location: j.location || "Remote",
      url: j.jobUrl || "",
      ats: "ashby" as const,
      salary: j.compensation?.compensationTierSummary || extractSalary(j.descriptionPlain || ""),
      postedAt: j.publishedAt || new Date().toISOString(),
    }));
  } catch {
    return [];
  }
}

export async function fetchSmartRecruitersJobs(companySlug: string): Promise<ATSJob[]> {
  try {
    const res = await fetch(
      `https://api.smartrecruiters.com/v1/companies/${companySlug}/postings?limit=100`,
      { signal: AbortSignal.timeout(6000) }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return (data.content || []).map((j: any) => ({
      id: `sr-${j.id}`,
      company: companySlug,
      title: j.name || "",
      location: j.location?.city ? `${j.location.city}, ${j.location.country}` : "Remote",
      url: `https://jobs.smartrecruiters.com/${companySlug}/${j.id}`,
      ats: "smartrecruiters" as any,
      salary: null,
      postedAt: j.releasedDate || new Date().toISOString(),
    }));
  } catch {
    return [];
  }
}

export async function fetchWorkableJobs(companySlug: string): Promise<ATSJob[]> {
  try {
    const res = await fetch(
      `https://apply.workable.com/api/v1/widget/accounts/${companySlug}`,
      { signal: AbortSignal.timeout(6000) }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return (data.jobs || []).map((j: any) => ({
      id: `wk-${j.shortcode}`,
      company: companySlug,
      title: j.title || "",
      location: j.city ? `${j.city}, ${j.country}` : "Remote",
      url: j.url || "",
      ats: "workable",
      salary: null,
      postedAt: j.published_on || new Date().toISOString(),
    }));
  } catch {
    return [];
  }
}

export async function fetchRecruiteeJobs(companySlug: string): Promise<ATSJob[]> {
  try {
    const res = await fetch(
      `https://${companySlug}.recruitee.com/api/offers/`,
      { signal: AbortSignal.timeout(6000) }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return (data.offers || []).map((j: any) => ({
      id: `rc-${j.id}`,
      company: companySlug,
      title: j.title || "",
      location: j.location || "Remote",
      url: j.careers_url || "",
      ats: "recruitee",
      salary: extractSalary(j.description || ""),
      postedAt: j.published_at || new Date().toISOString(),
    }));
  } catch {
    return [];
  }
}

export async function fetchBreezyJobs(companySlug: string): Promise<ATSJob[]> {
  try {
    const res = await fetch(
      `https://${companySlug}.breezy.hr/json`,
      { signal: AbortSignal.timeout(6000) }
    );
    if (!res.ok) return [];
    const data = await res.json();
    if (!Array.isArray(data)) return [];
    return data.map((j: any) => ({
      id: `bz-${j.id}`,
      company: companySlug,
      title: j.name || "",
      location: j.location?.name || "Remote",
      url: j.url || "",
      ats: "breezy",
      salary: extractSalary(j.salary || ""),
      postedAt: j.published_date || new Date().toISOString(),
    }));
  } catch {
    return [];
  }
}

export async function fetchCustomCareerJobs(
  careerUrl: string,
  companyName: string
): Promise<ATSJob[]> {
  try {
    const res = await fetch(careerUrl, {
      headers: { "User-Agent": "Mozilla/5.0" },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return [];
    const html = await res.text();
    const origin = new URL(careerUrl).origin;
    const links = [...html.matchAll(/<a[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)];
    const jobs: ATSJob[] = [];
    const seen = new Set<string>();

    for (const m of links) {
      const href = m[1];
      const title = m[2].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
      if (
        title.length < 6 ||
        title.length > 120 ||
        !/job|career|position|opening|role|engineer|manager|designer|intern/i.test(href + " " + title)
      ) {
        continue;
      }
      const fullUrl = href.startsWith("http") ? href : `${origin}${href.startsWith("/") ? "" : "/"}${href}`;
      if (seen.has(fullUrl)) continue;
      seen.add(fullUrl);
      jobs.push({
        id: `custom-${jobs.length + 1}`,
        company: companyName,
        title,
        location: "See listing",
        url: fullUrl,
        ats: "custom",
        salary: extractSalary(title),
        postedAt: new Date().toISOString(),
      });
      if (jobs.length >= 50) break;
    }
    return jobs;
  } catch {
    return [];
  }
}

export async function fetchRipplingJobs(companySlug: string): Promise<ATSJob[]> {
  try {
    const res = await fetch(
      `https://api.rippling.com/platform/api/ats/v1/board/${companySlug}/jobs`,
      { signal: AbortSignal.timeout(6000) }
    );
    if (!res.ok) return [];
    const data = await res.json();
    const list = Array.isArray(data) ? data : data.jobs || [];
    return list.map((j: any) => ({
      id: `rp-${j.uuid || j.id}`,
      company: companySlug,
      title: j.name || j.title || "",
      location: j.workLocation?.label || "Remote",
      url: j.url || `https://ats.rippling.com/${companySlug}/jobs/${j.uuid || j.id}`,
      ats: "rippling",
      salary: extractSalary(j.description || ""),
      postedAt: j.createdAt || new Date().toISOString(),
    }));
  } catch {
    return [];
  }
}

export async function fetchKekaJobs(companySlug: string): Promise<ATSJob[]> {
  return fetchCustomCareerJobs(`https://${companySlug}.keka.com/careers`, companySlug);
}

export async function fetchFreshteamJobs(companySlug: string): Promise<ATSJob[]> {
  return fetchCustomCareerJobs(`https://${companySlug}.freshteam.com/jobs`, companySlug);
}

export async function fetchWorkdayJobs(workdayUrl: string, companyName: string): Promise<ATSJob[]> {
  try {
    const u = new URL(workdayUrl);
    const tenant = u.hostname.split(".")[0];
    const res = await fetch(`https://${u.hostname}/wday/cxs/${tenant}/External/jobs`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "User-Agent": "Mozilla/5.0" },
      body: JSON.stringify({ appliedFacets: {}, limit: 20, offset: 0, searchText: "" }),
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.jobPostings || []).map((j: any) => ({
      id: `wd-${tenant}-${j.bulletFields?.[0] || j.externalPath}`,
      company: companyName,
      title: j.title || "",
      location: j.locationsText || "Remote",
      url: `https://${u.hostname}${j.externalPath || ""}`,
      ats: "workday",
      salary: null,
      postedAt: j.postedOn || new Date().toISOString(),
    }));
  } catch {
    return [];
  }
}
