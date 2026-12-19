<div align="center">

<img src="docs/screenshots/home-desktop.png" alt="Worth-It Homepage" width="100%" />

# 💼 Worth-It — Salary/CTC Worth Checker & Live Tech Jobs

**Benchmark your compensation against real Indian & global tech openings** — built with **Next.js 16**, **PostgreSQL (Prisma)**, self-hosted **SearXNG**, and an **OpenAI-compatible LLM pipeline**, syncing **97,000+ open roles** directly from company ATS APIs with a bold Neo-Brutalist UI.

[![Live Site](https://img.shields.io/badge/Live_Site-worth--it.bysaurav.com-FF5C00?style=for-the-badge)](https://worth-it.bysaurav.com)
[![GitHub](https://img.shields.io/badge/GitHub-xauravww%2Fworth--it-181717?style=for-the-badge&logo=github)](https://github.com/xauravww/worth-it)

</div>

---

## 🖼️ Screenshots

### Live Jobs Index & Mobile Experience
<p align="center">
  <img src="docs/screenshots/jobs.png" alt="Worth-It Open Jobs — 97,460+ live ATS roles" width="72%" />
  &nbsp;&nbsp;
  <img src="docs/screenshots/home-mobile.png" alt="Worth-It Mobile Homepage" width="24%" />
</p>

### Salary & CTC Checker
<p align="center">
  <img src="docs/screenshots/salary.png" alt="Worth-It Salary & CTC Benchmark Checker" width="85%" />
</p>

---

## ✨ Features

- **Salary & CTC Checker (`/salary`)**: Enter your role, experience, city, and current CTC (e.g. `React Developer 3 yrs in Bengaluru at 14 LPA`) to get a fair market benchmark, typical range, and matching open roles.
- **Live Jobs Index (`/jobs`)**: Search, filter (city & level), and infinite-scroll across **97,000+ open roles** synced directly from **Greenhouse, Ashby, Lever, SmartRecruiters, Rippling, and Workday** ATS APIs.
- **Trending Insights (`/trending`)**: Explore popular roles, compensation checks, and market activity.
- **API Reference (`/docs`)**: Interactive cURL examples for `POST /api/salary` and `GET /api/jobs`.
- **Admin Console (`/admin`)**: Protected dashboard for system metrics, Salary History, Database explorer, Logs, Preferences (trusted sources & blacklist rules), and Reports.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Styling & UI**: Tailwind CSS v4, Radix UI, Lucide React, Recharts (Neo-Brutalist design system)
- **Database**: PostgreSQL + Prisma (`Job`, `SalaryEntry`, `Log`, `TrustedSource`, `BlacklistRule`)
- **Job Ingestion**: Direct ATS scrapers (Greenhouse, Ashby, Lever, SmartRecruiters, Rippling, Workday) via Axios & Cheerio
- **Search**: Self-hosted **SearXNG** (Docker) with DuckDuckGo / Serper.dev fallback & `node-html-markdown`
- **AI**: OpenAI-compatible LLM (`AI_SERVICE_URL` + `AI_MODEL`)
- **Auth**: JWT sessions (`jose`)

---

## 🗺️ App Routes & APIs

| Route | Description |
| :--- | :--- |
| `/` | Homepage with hero CTA and interactive CTC fairness checker |
| `/jobs` | Searchable live job board syncing 97,000+ roles from direct ATS APIs |
| `/salary` | Dedicated Salary & CTC benchmark analyzer |
| `/trending` | Trending compensation checks and role insights |
| `/docs` | API reference for `POST /api/salary` and `GET /api/jobs` |
| `/privacy` | Privacy policy |
| `/admin/login` | Admin authentication |
| `/admin/dashboard` | Analytics, salary history, database, logs, preferences & reports |

```bash
# Sync live jobs from direct ATS feeds
curl -X POST "http://localhost:3000/api/jobs/sync?limit=50&offset=0"
```

---

## 🚀 Quick Start

1. **Clone & install**
   ```bash
   git clone git@github.com:xauravww/worth-it.git
   cd worth-it
   npm install
   ```

2. **Start SearXNG (free local search)**
   ```bash
   docker run -d --name worthit-searxng -p 8888:8080 searxng/searxng:latest
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your DATABASE_URL, AI_SERVICE_URL, AI_MODEL, AI_CLIENT_API_KEY, and SEARXNG_URL
   ```

4. **Push database schema & run**
   ```bash
   npx prisma db push
   npm run dev
   ```

5. **Sync live jobs**
   ```bash
   curl -X POST "http://localhost:3000/api/jobs/sync?limit=50&offset=0"
   ```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```text
worth-it/
├── prisma/
│   └── schema.prisma              # PostgreSQL Prisma schema
├── src/
│   ├── app/
│   │   ├── page.tsx               # Landing page & quick CTC check
│   │   ├── jobs/                  # Live ATS jobs directory
│   │   ├── salary/                # Salary & CTC benchmark tool
│   │   ├── trending/              # Trending searches & insights
│   │   ├── docs/                  # API reference
│   │   ├── privacy/               # Privacy policy
│   │   ├── api/                   # REST endpoints (/api/salary, /api/jobs, /api/jobs/sync)
│   │   └── admin/                 # Protected admin console
│   ├── components/                # UI & admin components
│   └── lib/
│       ├── atsScraper.ts          # Greenhouse, Lever, Ashby, SmartRecruiters, Rippling, Workday
│       ├── companies.json         # Global ATS company slugs
│       ├── companies_india.json   # India-focused ATS company slugs
│       ├── salaryEngine.ts        # Compensation benchmark & verdict engine
│       ├── priceEngine.ts         # Legacy price analysis engine
│       ├── searchService.ts       # Multi-provider search (SearXNG / DDG / Serper)
│       ├── aiService.ts           # OpenAI-compatible LLM client
│       └── db.ts                  # Prisma client
├── scripts/                       # Search & integration test scripts
└── docs/screenshots/              # README visual showcase
```

---

## 📄 License

MIT
