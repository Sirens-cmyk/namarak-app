# Nemara Data Model

This document defines the first logical data model. Physical migrations are intentionally held until a clean development Supabase project is confirmed.

## Identity and tenant relationships

- `profiles`: public profile fields keyed by `auth.users.id`.
- `stores`: tenant root; owns slug, status, locale, currency and creator.
- `store_members`: many-to-many relation between users and stores, with store-scoped roles.
- `store_invitations`: pending invitations, hashed token, expiry and accepted timestamp.
- `store_domains`: verified subdomain/custom domain mapped to one store.
- `platform_roles`: trusted platform-wide permissions; never sourced from user-editable metadata.

A user can own or collaborate on multiple stores. Store data must not be keyed only by a user ID.

## Store commerce

Every store-owned record has `store_id`:
- `products`, `product_variants`, `product_media`
- `categories`, `inventory_locations`, `inventory_levels`
- `customers`, `carts`, `cart_items`
- `orders`, `order_items`, `fulfilments`
- `discounts`, `store_pages`, `store_settings`

Use integer minor units for monetary amounts (for example, cents) plus an ISO currency code. Order items snapshot product name, SKU, price, selected options and tax/discount allocations so later catalog edits cannot rewrite order history.

## Marketplace

- `seller_profiles`: seller application and verification state.
- `themes`: stable theme identity and seller ownership.
- `theme_versions`: immutable releases with package checksum, manifest and compatibility.
- `theme_assets`: asset inventory for a release.
- `theme_submissions`: moderation/review state and findings.
- `theme_licenses`: purchaser, store, theme, version policy and lifecycle.
- `theme_installs`: installed theme version and activation state per store.
- `marketplace_orders`, `marketplace_order_items`: theme-specific purchases; separate from customer orders in each store.
- `theme_reviews`: verified-purchase reviews.

A theme license is attached to one store. Reinstalling the same licensed theme on that same store is permitted by the license policy; moving it to another store requires a new license or an explicit transfer.

## SaaS billing and money

- `plans`, `plan_entitlements`, `subscriptions`
- `payment_attempts`, `payment_webhook_events`
- `commission_rules`
- `ledger_accounts`, `ledger_entries`
- `payout_requests`, `payout_transfers`
- `refunds`, `disputes`

Keep marketplace settlement and SaaS subscription billing as separate billing contexts. Ledger entries are append-only and use integer minor units. A displayed balance is a projection of ledger entries, not a mutable source of truth.

## Tenant isolation requirements

1. Every tenant-owned table includes a non-null `store_id`.
2. Unique constraints that are tenant-scoped include `store_id` (for example, unique product slug per store).
3. RLS is enabled on every exposed table.
4. Store membership is checked through a trusted relation, not `user_metadata`.
5. Updates include both `USING` and `WITH CHECK` conditions.
6. Cross-tenant tests cover SELECT, INSERT, UPDATE and DELETE.
7. Public storefront access is read-only and limited to published/active records.
8. Admin/service operations are server-only, narrowly scoped and audited.

## Payment invariants

- A browser redirect never marks a payment paid.
- Provider webhook signature and event ID are verified before state changes.
- Repeated webhook delivery is idempotent.
- Order/payment/ledger transitions occur in a database transaction.
- Refunds and chargebacks create reversing ledger entries; historical entries are not edited.
- Seller payable amounts are not withdrawable until settlement and risk checks pass.
