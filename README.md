# RESOLVE International — Corporate Website (Next.js + React + TypeScript + SEO)

Complete corporate website inspired by Redcon, Orascom, Arab Contractors, and SIAC, styled with the **RESOLVE International** brand identity (`resolve-intl.com`).

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Vercel Deployment

1. Push this project to GitHub.
2. Import the repository at `https://vercel.com/new`.
3. Set `NEXT_PUBLIC_SITE_URL` to `https://resolve-intl.com` (or your staging domain).
4. Click **Deploy**.

## Where to Swap Mock Data & Photos

- `src/data/resolve.ts` — Offices, sectors (01–05), services (01–05), team profiles, case highlights, blogs, news/events.
- `public/images/` — Drop team headshots, client logos, and project photography here.
- `src/app/api/contact/route.ts` — Connect Resend/SendGrid/Database to persist inquiries, speaking requests, and collaborations.
