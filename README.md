# Lead → Launch

A pipeline dashboard for turning local businesses with no (or weak) website into
live clients. Each lead moves through 6 stages:

1. **Discover** — sourced from an OpenStreetMap search (free, no API key)
2. **Qualify** — prioritize leads with no existing website
3. **Build** — auto-generate a free demo site for the business
4. **Review** — internal QA pass on the demo before it goes out
5. **Outreach** — send the demo link via WhatsApp / SMS / Instagram, with an
   automatic 5-day follow-up if there's no reply
6. **Launch** — the lead converts and the demo becomes their real site

## Stack

Next.js (App Router, TypeScript) + Tailwind, Prisma 7 + SQLite for local dev
(driver-adapter based, portable to Postgres later), no auth (single-user tool).

## Setup

```bash
npm install
cp .env.example .env
npx prisma migrate dev   # creates prisma/dev.db and applies the schema
npx prisma db seed       # seeds 6 example leads spanning every stage
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it redirects to `/leads`.

Re-running `npx prisma db seed` is safe any time (it upserts by slug and
resets each seed lead's messages), which is handy after poking at the API
directly while testing.

## Environment variables

See `.env.example` for the full list with descriptions. Summary:

| Variable | Required for | Notes |
|---|---|---|
| `DATABASE_URL` | Everything | Defaults to a local SQLite file, `./prisma/dev.db` |
| `CRON_SECRET` | Follow-up sweep endpoint | Bearer token checked on `/api/cron/follow-up` |
| `SENDER_NAME` | Outreach message templates | Defaults to `"Alex"` |
| `NEXT_PUBLIC_SITE_URL` | Outreach message templates | Turns each demo's relative `/demo/[slug]` link into an absolute URL in outbound messages; leave unset in local dev |

## Trying each stage

- **Dashboard** (`/leads`): all leads, tap one to open its detail view.
- **Stage tracker**: tap any *done* or *active* circle to view that stage's
  panel for the selected lead — this is view-only navigation, it doesn't
  change the lead's real stage. Pending (future) stages are disabled since
  there's nothing to show yet.
- **Advance**: the button at the bottom of a lead's *current* stage moves it
  forward one stage. Build → Review is blocked until a demo has been
  generated; Outreach → Launch also marks the lead `converted`.
- **Discover** (`/discover`): pick a category and type a location (e.g.
  "Austin, TX") — geocoded via Nominatim, then searched via the Overpass API
  against OpenStreetMap data. Completely free, no API key, no signup. Data
  completeness (especially phone/website) is spottier than a paid provider
  would give you — that's the tradeoff of going free, not a bug. Some
  categories (Yoga Studio, Nail Salon) have weak OSM tag coverage and may
  return few or no results in some areas. Found businesses are de-duplicated
  by OSM element ID and created as new leads at the Discover stage.
- **Build**: "Generate Demo" fills a category-matched template (services,
  tagline, placeholder photos) with the lead's info. It's template-based for
  now — `lib/demoGenerator.ts::generateCopy()` is the seam a future LLM
  copywriting step would plug into.
- **Demo site**: each generated demo renders at `/demo/[slug]` — a clean
  page with no app chrome, meant to look like the business's own site.
- **Outreach**: pick a channel, edit the prefilled pitch (from the brief's
  template), hit Send. Sending is **mocked** — it writes a `Message` row and
  updates the lead's contact fields, no real WhatsApp/SMS/Instagram API call.
- **Follow-up sweep**: see below.

## Testing the follow-up sweep locally

The seeded "Smile Studio Dental Clinic" lead has its outreach message
backdated 6 days, so it's immediately eligible for a follow-up:

```bash
curl -H "Authorization: Bearer $CRON_SECRET" http://localhost:3000/api/cron/follow-up
```

This sends at most one lighter-tone follow-up per eligible lead (gated by
`followupCount`, so re-running the sweep is safe/idempotent) and returns
which leads it acted on.

In production, `vercel.json` wires this to run hourly via Vercel Cron. Set
`CRON_SECRET` as a Vercel project env var and Vercel automatically attaches
it as the `Authorization: Bearer` header on its own cron requests — no extra
wiring needed. On another host, point any scheduler (cron, GitHub Actions,
etc.) at the same URL with that header.

## What's mocked / deferred

This is an MVP scaffold. Deliberately out of scope for now (see the code
comments at each seam for where these would plug in):

- Real Twilio WhatsApp/SMS sending and real Instagram Graph API DMs — outreach
  sending is mocked
- Real deployment of generated demo sites outside this app (they render at an
  in-app route, `/demo/[slug]`)
- LLM-drafted demo copy — `generateCopy()` is template-based, structured so an
  LLM step can replace it later without touching callers
- Auth / multi-user support — this is a single-user local tool
- CSV import or manual lead entry — leads only come in via OpenStreetMap search
- Website-quality/mobile scoring — Qualify only tracks a has-website boolean
