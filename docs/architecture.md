# Architecture

This page describes how the BOTKRIT store is put together at the level of ideas. It covers the components and how data moves between them. It does not describe how any security check is implemented.

## Components

| Component | Responsibility |
|---|---|
| Web app (Next.js App Router) | Server-rendered pages for the storefront, account, member, courses, updates, terms and admin areas |
| Client components (React) | Cart state, buy boxes, lesson player, chat widget, charts |
| API route handlers | All reads and writes that need a session or business rules, in four groups: store, account, admin and webhooks |
| Supabase Postgres | Products, plans, orders, order items, payments, licences, coupons, courses, lessons, progress, reviews and product updates |
| Supabase Auth | Customer sign-up, login and sessions |
| Supabase Storage | Product files, course files and uploaded payment slips |
| Cloudflare Workers | Runs the Next.js server at the edge through OpenNext |
| External services | Payment-slip verification, Telegram and LINE notifications, Turnstile bot checks |

## Main data flows

### 1. Browsing

1. A visitor opens a page, which is rendered on the server from product and catalogue data.
2. Client components add interactive features such as filters, the cart and chat.

### 2. Checkout and payment

```
Cart ──► Quote (server recalculates prices, member discount, coupon)
     ──► Order created (status: pending payment)
     ──► PromptPay QR shown for the order amount
     ──► Customer uploads transfer slip
     ──► Slip sent to external verification service
     ──► Order marked paid ──► licences issued ──► staff notified
```

- The browser only sends product IDs and a coupon code. The server works out every amount.
- An order moves through a fixed set of statuses: pending, verifying, paid, rejected, cancelled.

### 3. Licences and downloads

- Each paid item becomes a licence owned by the customer.
- A licence is tied to the MetaTrader 5 account number that the customer enters.
- Customers can change the bound account themselves a limited number of times per year, depending on their membership level. Every change is logged.
- Files are downloaded from the account page. Each download is checked against the customer's licences and recorded.

### 4. Membership

- The membership level (Member, Silver, Gold or VIP) is worked out from what the customer has bought. Only VIP is granted by hand.
- The level sets the discount and the yearly quota of account changes.

### 5. Courses

- A course is made of modules and lessons. Owning a course unlocks its lessons and files.
- Progress is saved for each lesson.

### 6. Product updates (changelog)

- Each new product version is saved as an update entry, which appears on the public updates page.
- Owners of the product can then download the new file from their account.

### 7. Admin

- The admin area manages products, orders, customers, licences, coupons, courses and announcements, and shows analytics.
- Admin API routes are separate from customer routes and require an admin session.

## Design principles

- **Server is the source of truth** for prices, order totals, licence state and membership level.
- **Row-level security** is on for every customer table, so customers can only read their own rows.
- **Idempotent migrations** — schema changes are SQL files that can be run more than once safely.
- **Tests sit next to the logic** — pure business rules live in small modules, each with a Vitest test file.
