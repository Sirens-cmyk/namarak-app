# Nemara Delivery Roadmap

## Phase 0 — Foundation
- [x] Confirm hybrid SaaS + marketplace architecture
- [x] Create dedicated code repository
- [x] Record architecture and security decisions
- [ ] Confirm clean Supabase database target
- [ ] Configure development/staging secrets
- [ ] Generate lockfile and run clean build

**Exit gate:** reproducible local build, repository CI, isolated development database.

## Phase 1 — Identity and multi-tenant Core
- Profiles and trusted role assignments
- Store creation wizard
- Store membership and invitations
- Store slug/domain routing
- RLS and tenant-isolation tests
- Owner dashboard and store settings

**Exit gate:** two test users can create separate stores and cannot read or modify each other's records.

## Phase 2 — Store commerce MVP
- Product/category CRUD
- Product media and variants
- Public storefront renderer
- Cart and checkout
- Order management and status history
- Shipping settings and customer notifications

**Exit gate:** a test customer can place an order and the correct store owner can manage it.

## Phase 3 — Themes marketplace
- Theme catalog and search
- Theme detail and isolated preview
- Seller/theme records
- Theme submission and moderation
- Marketplace order and license issuance

**Exit gate:** a verified test purchase grants exactly one store license.

## Phase 4 — Creator Hub and settlement
- Seller onboarding and verification
- Sales dashboard
- 20/80 commission accounting
- Refund and dispute handling
- Payout request and provider adapter

**Exit gate:** ledger reconciles to payment provider settlement and seller payable balances.

## Phase 5 — Theme Engine
- Manifest schema and validator
- Signed package pipeline
- Compatibility checks
- Install/activate/rollback
- Version update workflow

**Exit gate:** install a reviewed theme on a test store, update it, and roll back safely.

## Phase 6 — SaaS billing and launch
- Subscription plans and entitlements
- Usage limits and billing lifecycle
- Custom domain verification and SSL
- Platform admin and support
- Security review, load tests, backups and recovery drill
- Production deployment and release checklist

**Exit gate:** launch readiness checklist is green; no placeholder-only flows remain.

## Build order

Do not build the seller payout screen before the ledger, or the theme install UI before the manifest and engine contract. Do not mix marketplace theme purchases with store customer orders: they are different order domains and have different fulfilment and refund rules.
