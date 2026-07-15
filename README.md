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

## Payments (Razorpay — live-ready)

Real-time checkout is wired with **Razorpay** (UPI, cards, netbanking, wallets) plus optional **COD**.

### Flow

1. Client posts cart + address → `POST /api/payments/create-order`
2. Server recalculates prices (never trusts client totals) and creates a Razorpay order
3. Razorpay Checkout modal opens on the browser
4. On success → `POST /api/payments/verify` (HMAC signature check)
5. Optional real-time webhook → `POST /api/payments/webhook` (`payment.captured`)

### Setup keys

1. Create account: [dashboard.razorpay.com](https://dashboard.razorpay.com)
2. **Settings → API Keys** → Generate Test / Live keys
3. Copy `.env.example` → `.env.local` and fill:

```bash
RAZORPAY_KEY_ID=rzp_test_...
RAZORPAY_KEY_SECRET=...
RAZORPAY_WEBHOOK_SECRET=...   # optional but recommended
```

4. Restart `npm run dev` or production server
5. Checkout → **Pay online** opens Razorpay

### Webhooks (production)

- URL: `https://jnjewellers.com/api/payments/webhook`
- Events: `payment.captured`, `payment.failed`, `order.paid`
- Paste the webhook secret into `RAZORPAY_WEBHOOK_SECRET`

### Test cards (Razorpay test mode)

- Success: `4111 1111 1111 1111` · any future expiry · any CVV
- See [Razorpay test docs](https://razorpay.com/docs/payments/payments/test-card-upi-details/)

### Vercel env

Add the same variables in Vercel → Project → Settings → Environment Variables, then redeploy.

## Scaling next steps

| Area        | Next integration              |
|------------|--------------------------------|
| Catalogue  | Postgres / Prisma / Shopify   |
| Search     | Algolia or Meilisearch        |
| Orders DB  | Postgres (replace in-memory)  |
| Auth       | NextAuth / Clerk              |
| Images     | Cloudinary / S3 + CDN         |
| Inventory  | Admin CMS + webhooks          |

## Stack

- Next.js App Router
- Zustand cart (localStorage)
- Lucide icons
- Tailwind CSS v4
