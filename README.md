# JN Jewellers — jnjewellers.com

Marketplace-style jewellery e-commerce built with **Next.js**, **TypeScript**, and **Tailwind CSS**.

## Features

- Amazon / Flipkart–style header, search, category nav, cart badge
- Product catalogue with filters (price, metal, occasion, rating, stock)
- Sort, pagination-ready query layer, category & product detail pages
- Cart (persisted) + demo checkout
- SEO metadata for jnjewellers.com
- Scalable data layer (`src/lib/products.ts`) — swap for DB/API later

## Local development

```bash
cd ~/jnjewellers
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Deploy & connect jnjewellers.com

### Option A — Vercel (recommended)

1. Push this repo to GitHub.
2. Import the project at [vercel.com](https://vercel.com) → Deploy.
3. In Vercel → Project → **Settings → Domains** → add `jnjewellers.com` and `www.jnjewellers.com`.
4. At your domain registrar, set DNS:
   - **A** record for `@` → `76.76.21.21` (Vercel)
   - **CNAME** for `www` → `cname.vercel-dns.com`
5. Wait for SSL (automatic on Vercel).

### Option B — CLI

```bash
npx vercel login
npx vercel --prod
npx vercel domains add jnjewellers.com
```

## Scaling next steps

| Area        | Next integration              |
|------------|--------------------------------|
| Catalogue  | Postgres / Prisma / Shopify   |
| Search     | Algolia or Meilisearch        |
| Payments   | Razorpay / Stripe             |
| Auth       | NextAuth / Clerk              |
| Images     | Cloudinary / S3 + CDN         |
| Inventory  | Admin CMS + webhooks          |

## Stack

- Next.js App Router
- Zustand cart (localStorage)
- Lucide icons
- Tailwind CSS v4
