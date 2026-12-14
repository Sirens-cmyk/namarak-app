# Nemara — Commerce Platform

Nemara is a multi-tenant SaaS commerce platform combined with a curated theme marketplace and an independent creator ecosystem.

## Product modules

- **Nemara Core** — store creation, tenant isolation, catalog, orders, customers, settings and domains.
- **Nemara Themes** — searchable theme marketplace, previews, purchases and license management.
- **Creator Hub** — seller onboarding, theme submissions, sales, commissions and payouts.
- **Theme Engine** — signed, versioned and compatibility-checked theme installation and updates.
- **Platform Admin** — moderation, plans, platform operations, support and audit trails.

## Technology baseline

- Next.js 16.5.1 / React 19.3.1 / TypeScript
- Supabase Auth, PostgreSQL and Storage
- Vercel deployment
- Modular monolith first; extract services only when scale requires it.

Supabase packages are pinned in `package.json`. Node.js 22+ is required by the selected Supabase JS SDK.

## Repository status

This repository is the new codebase. The existing Supabase project `nemara-store-demo` is a single-store prototype with existing tables and migrations. It is **not** being overwritten or treated as the production multi-tenant database. Production schema work will be introduced through reviewed migrations after the target database is confirmed.

## Local development

1. Install Node.js 22 or newer.
2. Copy `.env.example` to `.env.local` and fill in the Supabase project URL and publishable key.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open http://localhost:3000.

## Security principles

- Every tenant-owned record carries a `store_id` and is protected by row-level security.
- Never expose Supabase secret/service-role keys in browser code or `NEXT_PUBLIC_*` variables.
- Authorization is based on trusted server-side membership/role records, never user-editable profile metadata.
- Theme packages are declarative and sandboxed; marketplace uploads never execute arbitrary seller JavaScript on the platform.
- Payment webhooks are signature-verified and idempotent. Money movement is recorded in an append-only ledger.

## Product decisions

- Marketplace commission baseline: 20% Nemara / 80% seller, subject to payment fees and local legal/payment-provider constraints.
- Theme license baseline: one store, perpetual use of the purchased version, one year of updates; renewal unlocks later versions.
- Six-player/free or other game-related rules do not apply to Nemara; Nemara uses its own commerce subscription and marketplace billing model.

See [Architecture](docs/architecture.md) and [Roadmap](docs/roadmap.md).
