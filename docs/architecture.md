# Nemara System Architecture

## 1. Product boundary

Nemara is one platform with four customer-facing workspaces and one shared platform control plane:

1. Store owner workspace (Nemara Core)
2. Storefront runtime (customer's public shop)
3. Theme marketplace (Nemara Themes)
4. Seller workspace (Creator Hub)
5. Platform operations (admin)

The first release is a **modular monolith**. Modules have explicit boundaries and shared contracts, but ship as one Next.js application and one PostgreSQL database. This avoids premature microservice complexity while preserving future extraction paths.

## 2. Logical architecture

```text
Visitors / Store owners / Sellers / Platform admins
                       |
                Next.js App Router
                       |
   +-------------------+--------------------+
   |                   |                    |
Nemara Core       Nemara Themes        Creator Hub
   |                   |                    |
   +-------------------+--------------------+
                       |
              Application services
                       |
   +-------------------+--------------------+
   |                   |                    |
Tenant & Access    Commerce & Billing    Theme Engine
   |                   |                    |
   +-------------------+--------------------+
                       |
              PostgreSQL / Supabase
          Auth | Storage | Realtime | Jobs
                       |
                Payment adapters
```

## 3. Application modules

### Nemara Core — incumbent parent store
The existing `nemara-store-demo` application is the starting product and parent-store engine. Preserve its existing commerce, product, order, settings, category, blog, banner, advertising, product-interaction and support capabilities. The existing database inventory includes `products`, `categories`, `orders`, `order_items`, `store_settings`, `store_admins`, `blog_posts`, `banners`, `ad_campaigns`, `product_interactions`, `support_conversations` and `support_messages`.

The platform parent storefront is the public acquisition and sales surface for Nemara plans and themes. Customer stores are provisioned from this engine as isolated tenant instances; they are not separate unrelated products. Existing parent-store data and tenant-store data must be explicitly distinguished.

- Tenant/store provisioning and onboarding
- Store members, roles and invitations
- Product catalog, categories, variants, inventory and media
- Customer records, carts, checkout, orders and fulfilment
- Store pages, navigation, branding, SEO and domain settings
- Store subscription and feature entitlements

### Nemara Themes
- Theme catalog, category, tags, search and filters
- Theme detail, screenshots and isolated live preview
- Version history, compatibility matrix and release notes
- Checkout, order history and license issuance
- Reviews and moderation (after verified purchase)

### Creator Hub
- Seller application, identity/business review and status
- Seller profile and payout destination (provider-tokenized; no raw card/bank secrets)
- Theme submission, validation results and review workflow
- Version uploads, release notes, sales and commission reports
- Payout requests and dispute/chargeback visibility

### Theme Engine
- Validate a declarative theme manifest against a versioned JSON schema
- Verify package checksum and platform signature
- Check engine/API compatibility and required capabilities
- Install immutable theme version to a store
- Apply safe settings and page/block configuration
- Stage updates, run compatibility checks and support rollback
- Never evaluate seller-provided scripts or arbitrary server code

### Platform Admin
- User, store and seller moderation
- Theme review queue and takedowns
- Plans, feature entitlements and pricing
- Orders, payment reconciliation, commission and payout review
- Audit log, support and platform health

## 4. Multi-tenant model

The existing parent store remains the platform's own store and sales portal. Customer stores are separate tenant instances provisioned by Nemara Core. The parent store must never accidentally read or expose customer tenant data.

A store is a tenant. Tenant-owned business records include `store_id`. A user can belong to multiple stores through `store_members`.

Initial roles:
- Platform: `platform_admin`, `support_agent`, `reviewer`
- Store: `owner`, `admin`, `manager`, `catalog_editor`, `order_manager`, `viewer`
- Marketplace: `seller`

Authorization is enforced at the server boundary and with PostgreSQL RLS. A request must establish the active store and verify membership before reading or mutating tenant data. A slug or custom domain is a routing hint, never proof of access.

## 5. Core data domains

### Existing parent-store capabilities to preserve
The current schema is a feature-bearing store application, not an empty demo. Preserve and adapt its product/category catalog, order management, store settings, blog publishing, banners, ad campaigns, product interaction analytics and support conversations/messages. Before introducing tenant IDs, classify each existing row as platform-parent data or customer-tenant data; existing rows belong to the parent store unless an explicit audited migration says otherwise.

### Identity and tenants
- profiles
- stores
- store_members
- store_invitations
- store_domains
- platform_roles

### Commerce
- products
- product_variants
- product_media
- categories
- inventory_locations
- inventory_levels
- customers
- carts / cart_items
- orders / order_items
- fulfilments
- discounts

### Themes and marketplace
- theme_categories
- themes
- theme_versions
- theme_assets
- theme_submissions
- theme_compatibility
- theme_licenses
- theme_installs
- marketplace_orders
- marketplace_order_items
- theme_reviews

### Billing and money
- plans
- plan_entitlements
- subscriptions
- payment_attempts
- payment_webhook_events
- commission_rules
- ledger_accounts
- ledger_entries
- payout_requests
- payout_transfers
- refunds / disputes

### Operations
- notifications
- support_tickets
- audit_events
- idempotency_keys
- background_jobs

## 6. Money model

The marketplace baseline is 20% platform / 80% seller. The commission is calculated from the eligible theme line-item amount, with taxes, payment fees, refunds and chargebacks represented separately. The split is not implemented as a mutable balance field.

All money movements are recorded in an append-only ledger with:
- currency and integer minor units
- source order/payment/refund
- debit and credit account
- idempotency key
- provider reference
- immutable event timestamp

A payout is allowed only after payment settlement, refund/chargeback checks, seller verification and provider availability. No payment is considered successful from a browser redirect alone; only a verified provider webhook or server-side verification can settle it.

## 7. Theme package contract

Each theme release includes a manifest with:
- theme identifier and semantic version
- display name, author and category
- supported engine/API versions
- supported store capabilities
- required/optional modules
- page templates and declarative blocks
- design tokens and default settings
- asset index and checksums
- migration notes

The package is immutable after publication. A new release creates a new version. Store installations pin a specific version and update only after an explicit or policy-authorized update.

Seller code is never executed inside the platform runtime. Dynamic content is expressed through validated schemas and approved blocks.

## 8. Routing

- `nemara.example/` — platform and marketplace
- `app.nemara.example/` — authenticated store owner workspace
- `creators.nemara.example/` — seller workspace (may share the same app deployment)
- `{store}.shops.nemara.example/` — customer storefront
- Custom domains resolve to a verified store domain record

The initial implementation can use path-based routing locally; wildcard and custom domains are enabled after domain verification is implemented.

## 9. Security baseline

- RLS enabled on every exposed table.
- Explicit grants are required for Data API access; new public tables are not assumed to be exposed automatically.
- Publishable key only in the browser; secret/service-role key is server-only and used only in narrowly scoped trusted operations.
- Never authorize using user-editable `user_metadata`.
- Use secure, HTTP-only cookie sessions for SSR.
- Verify webhook signatures and store provider event IDs to prevent replay.
- Rate-limit login, checkout, guest endpoints, reviews and seller uploads.
- Validate uploads by MIME, size, checksum and archive structure; scan before publication.
- Audit privileged actions and financial state transitions.
- Backups, restore drills and production migrations are required before launch.

## 10. Deployment

- Vercel: Next.js application and preview deployments
- Supabase: PostgreSQL, Auth, Storage and Realtime
- Background processing: start with a managed job/queue adapter; do not rely on request-lifetime work for payment reconciliation or package processing
- Observability: structured logs, error tracking, health checks and audit events

## 11. Environments

Separate development, staging and production environments. The existing `nemara-store-demo` Supabase project is the **incumbent Nemara parent-store platform** and must be preserved as the starting point. Its current schema and features are inventoried before any migration. It is not discarded or replaced by a parallel store builder. First introduce a compatibility/adaptation layer, then add tenant ownership and theme-installation capabilities through additive, reversible migrations. A separate staging clone should be used for testing; production changes require backup, migration review and tenant-isolation tests.
