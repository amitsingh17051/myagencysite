# Northstar Studio & Cyber Hub

Full-stack website built with **Next.js (App Router, TypeScript)**, **Tailwind CSS**, **PostgreSQL 16**, **Prisma**, and **Docker** — tailored for an **80% Web & Mobile Development Agency** (development → AWS production, security, SEO) and **20% Cyber Cafe** (menu, hourly PC rates, printing, refreshments), with a full **Admin Backend (`/admin`)**.

> Deployment guide for **AWS Lightsail $12/mo (2 GB RAM) + Certbot SSL**: see [DEPLOY.md](DEPLOY.md).

## Key Features

### Public Website
- **`/`** — Agency-first landing page (80%) + compact Cyber Cafe spotlight (20%) with live Open/Closed status, preview rates, FAQs, testimonials, and lead form
- **`/work` & `/work/[slug]`** — Filterable portfolio & SEO-friendly case study detail pages
- **`/services`** — Web apps, mobile apps, Docker/AWS deployment, security hardening, and technical SEO
- **`/cyber-cafe`** — Full editable menu & pricing (browsing/gaming PCs, printing/forms, snacks/drinks), specs, timings, map link, and FAQs
- **`/contact`** — Project / cafe inquiry form with Zod validation, rate limiting, and honeypot spam protection
- **SEO built in** — Dynamic `metadata`, `/sitemap.xml`, `/robots.txt`, and JSON-LD schemas (`ProfessionalService`, `LocalBusiness`, `FAQPage`, `BreadcrumbList`)

### Admin Dashboard (`/admin`)
- Protected session authentication (bcrypt hashing + hashed DB sessions + `HttpOnly` cookies)
- **Projects Manager** (CRUD, featured toggle, draft/published, image upload, per-project SEO)
- **Cyber Cafe Menu & Rates Manager** (categories, items, pricing, badges, availability)
- **Services, FAQs & Testimonials Managers**
- **Site Settings & Contact Details** (brand names, hero text, phone, WhatsApp, address, cafe hours, global SEO defaults)
- **Inquiries Inbox** (view/filter leads, update status, delete)

## Run Locally with Docker

```bash
cp .env.example .env
# For local plain http://localhost testing, set COOKIE_SECURE=false and APP_PORT=3001
docker compose up -d --build
```

Then visit:
- Site: `http://localhost:3001` (or `http://localhost:3000` with default `APP_PORT`)
- Admin: `http://localhost:3001/admin`
- Default seed credentials come from `ADMIN_SEED_EMAIL` and `ADMIN_SEED_PASSWORD` in `.env`

## Local Development (Without Rebuilding App Container)

```bash
docker compose -f docker-compose.dev.yml up -d
# Ensure DATABASE_URL in .env points to localhost:5433
npm install
npx prisma db push
npm run db:seed
npm run dev
```

## Security Highlights
- Strict response headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS` in production, `X-Robots-Tag: noindex` on `/admin` and `/api`)
- Image upload magic-byte verification (allows only real JPEG, PNG, WebP, GIF, AVIF; blocks SVG/HTML XSS)
- Rate limiting on login and contact form endpoints + honeypot field
- Internal Docker network for PostgreSQL (never exposed publicly) & non-root production container user

## Previous Coming-Soon Page
The original static Coming Soon site is preserved in Git tag `coming-soon-backup`.
