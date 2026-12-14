# Worth-It

**Salary / CTC Worth Checker & Live Tech Jobs** — benchmark your compensation against real Indian & global tech openings with a Neo-Brutalist UI.

## Features

- **Salary & CTC Checker (`/salary`)**: Enter your role, experience, city, and current CTC (e.g. `React Developer 3 yrs in Bengaluru at 14 LPA`) to get a fair market benchmark, typical range, and matching open roles.
- **Live Jobs Index (`/jobs`)**: Search, filter (city & level), and infinite-scroll across 97,000+ open roles synced from direct ATS APIs (Greenhouse, Ashby, Lever, SmartRecruiters, Rippling, Workday).
- **API Reference (`/docs`)**: cURL examples for `POST /api/salary` and `GET /api/jobs`.
- **Admin Console (`/admin`)**: Dashboard, Salary History, Preferences (trusted sources & blacklist rules), and Reports.

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack) + Tailwind CSS v4
- **Database**: PostgreSQL + Prisma (`Job`, `SalaryEntry`, `Log`, `TrustedSource`, `BlacklistRule`)
- **Search**: Self-hosted **SearXNG** (Docker) with DuckDuckGo fallback
- **AI**: OpenAI-compatible LLM (`AI_SERVICE_URL` + `AI_MODEL`)

## Quick Start

1. **Clone & install**
   ```bash
   git clone https://github.com/xauravww/worth-it.git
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
   # Edit .env with your DATABASE_URL, AI_SERVICE_URL, AI_CLIENT_API_KEY, and SEARXNG_URL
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
