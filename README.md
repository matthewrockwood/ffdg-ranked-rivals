# Ranked Rivals

A one-page ranked challenge dashboard built with Next.js, TypeScript, Tailwind CSS, Recharts, Supabase PostgreSQL, and the Riot Games API. It runs with built-in demo data until Supabase is configured.

## 1. Install dependencies

```bash
npm install
```

## 2. Create the Supabase tables

Create a Supabase project, open its SQL Editor, and run `supabase/schema.sql`. Then run `supabase/seed.sql` to add the example players.

## 3. Add your players

Edit `supabase/seed.sql` and add one row per friend using a display name, Riot game name, tag line, and platform region (for example `na1` or `euw1`). Run the insert in Supabase. There is intentionally no player-management page.

## 4. Configure keys

Copy `.env.example` to `.env.local`. Add the Supabase URL, anon key, service-role key, Riot development or production API key, and a long random `CRON_SECRET`. All Riot calls use server-only code. Never prefix the Riot or service-role keys with `NEXT_PUBLIC_`.

## 5. Run locally

```bash
npm run dev
```

Open `http://localhost:3000`. Without environment variables, the site shows demo data. To test an update, call `GET /api/refresh` with `Authorization: Bearer YOUR_CRON_SECRET`.

## 6. Deploy to Vercel

Push the project to a Git repository and import it in Vercel. Add the five values from `.env.example` under Project Settings → Environment Variables and deploy. `vercel.json` schedules `/api/cron/update-ranks` every day at 09:00 UTC. Vercel sends the cron secret automatically when `CRON_SECRET` is configured.

The updater processes each player independently, uses only `RANKED_SOLO_5x5`, and upserts one snapshot per player per date. Invalid IDs, unranked accounts, rate limits, expired keys, and temporary Riot failures do not stop other players or remove the latest saved data.
