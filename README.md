# BOTKRIT Store — Project Showcase

[botkrit.com](https://botkrit.com) is an online store for MetaTrader 5 tools (Expert Advisors and indicators) and trading courses, built for Thai-speaking customers.

BOTKRIT is built and run by Thanakrit Inthawong. The source code is private; this repository contains an overview and a few self-contained code samples.

## Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Database and auth | Supabase (PostgreSQL with row-level security, Supabase Auth, Storage) |
| Hosting | Cloudflare Workers via OpenNext |
| Charts | lightweight-charts |
| Payments | Thai PromptPay QR codes (`qrcode`) with payment-slip upload |
| Bot protection | Cloudflare Turnstile |
| Notifications | Telegram and LINE bot webhooks |
| Testing | Vitest |

## Features

- **Storefront** — home page with category shelves, search, product tiles and product detail pages
- **Cart and checkout** — multi-item cart, coupons and order quotes calculated on the server
- **User accounts** — sign-up and login, account page with order history and order detail
- **Membership levels** — Member, Silver, Gold and VIP levels derived from purchases, each with its own discount and benefits
- **PromptPay payment** — a PromptPay QR code for each order; the customer uploads a transfer slip, which is checked automatically by an external verification service and confirms the order
- **MT5 account-bound licences** — each purchase becomes a licence tied to the customer's MetaTrader 5 account number; members can change the bound account themselves within a yearly quota
- **Downloads** — licensed files are downloaded from the account page, and every download is logged
- **Terms page** — licence and usage terms
- **Changelog** — an updates page listing new versions for each product
- **Courses** — courses split into modules and lessons, with a video player, downloadable files and per-lesson progress
- **Free trial** — a trial request flow for new users
- **Admin dashboard** — products, orders, customers, licences, coupons, courses, analytics and announcements
- **Contact and chat** — a contact form and chat, with staff notified through Telegram and LINE

## Architecture overview

```
Browser (Next.js pages, React client components)
        │
        ▼
Cloudflare Workers (Next.js server: pages + /api route handlers)
        │                 │                  │
        ▼                 ▼                  ▼
  Supabase Postgres   Supabase Storage   External services
  (RLS-protected)     (product files,    (payment-slip verification,
                       uploads)           Telegram / LINE bots)
```

- Pages are rendered by the Next.js App Router. Interactive parts such as the cart, buy box and chat are client components.
- Everything that changes state goes through route handlers under `/api` (store, account, admin and webhook groups), which validate the session before they touch the database.
- Prices, discounts and order totals are always recalculated on the server, so the browser never sets the amount to pay.
- The database uses row-level security, so customers can only read their own rows. Writes that need elevated rights run only on the server.

See [docs/architecture.md](docs/architecture.md) for more detail.

## Codebase size (measured)

| File type | Files | Lines |
|---|---:|---:|
| TypeScript (`.ts`) | 204 | 14,889 |
| TSX components / pages (`.tsx`) | 128 | 20,305 |
| SQL schema and migrations | 21 | 1,436 |
| Build scripts (`.mjs`) | 6 | 642 |
| CSS | 1 | 269 |
| **Total** | **360** | **37,541** |

The codebase has 41 pages, 73 API route handlers and 37 unit-test files.

## Code samples

The [samples/](samples/) folder contains small, self-contained TypeScript examples written for this showcase:

- `membership-discount.ts` — membership level and discount pricing
- `order-format.ts` — Thai baht price formatting and order-status labels
- `catalog-query.ts` — filtering, sorting and pagination of a product list
- `demo.ts` — runs all three samples

```
cd samples
npx tsx demo.ts
```

## Licence

All rights reserved. See [LICENSE](LICENSE).
