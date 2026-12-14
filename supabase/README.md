# Supabase environments and incumbent parent store

## Existing project is the parent store

The connected Supabase project `nemara-store-demo` (`ucbtvjjiwebsbwcwrzbw`) is the existing Nemara parent-store product. It is **not disposable demo data** and must not be replaced with a blank schema.

Its current public schema includes:
- `products`, `categories`, `orders`, `order_items`
- `store_settings`, `store_admins`
- `blog_posts`, `banners`, `ad_campaigns`
- `product_interactions`
- `support_conversations`, `support_messages`

This inventory confirms existing commerce, content, advertising, analytics and support functionality. Preserve these features and existing data.

## Migration strategy

1. Treat all existing rows as belonging to the Nemara parent store unless a reviewed migration proves otherwise.
2. Build a feature and schema inventory, including functions, triggers, policies, storage buckets, auth flows and application routes.
3. Create a staging clone or separate staging project and test migrations there.
4. Introduce a stable parent-store record and tenant identifiers through additive migrations; do not drop/rename existing tables as a first step.
5. Add tenant membership and role authorization, then RLS policies and cross-tenant tests.
6. Adapt existing product/order/settings/blog/support features to the active store context.
7. Add theme catalog, versions, licenses, installs and Theme Engine contracts.
8. Back up production before applying reviewed migrations. Keep rollback steps for every migration.

## Security

The current project has reported security warnings that need review before public multi-tenant launch. In particular, inspect SECURITY DEFINER functions, RLS policies, leaked-password protection and duplicate policies. Do not blanket-disable or blindly rewrite existing policies: understand each use case first.

Never commit `.env.local`, secret keys, database passwords or service-role credentials. Browser clients use only the publishable key. Secret/service-role credentials remain server-side and are used only for narrowly scoped trusted operations.

## Separate environments

A staging environment is recommended for safe migration testing, but it does not replace the incumbent parent store. Production remains the current project until a deliberate, tested migration plan says otherwise.
