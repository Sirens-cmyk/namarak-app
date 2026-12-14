# Supabase environments

The connected account currently contains a healthy project named `nemara-store-demo` (`ucbtvjjiwebsbwcwrzbw`). It has a single-store schema and existing migrations for products, orders, settings, blog and support.

Do not apply the new multi-tenant platform schema to that project until its purpose and existing data have been reviewed. Do not drop or rewrite its tables.

The platform needs a clean development database (and separate staging/production environments). Before creating one:
1. Confirm the target Supabase organization and expected monthly cost.
2. Create a dedicated project for the Nemara platform.
3. Verify it is healthy.
4. Add reviewed, versioned migrations.
5. Enable RLS on every exposed table and explicitly grant only the required Data API privileges.
6. Run Supabase security/performance advisors and tenant-isolation tests.

Never commit `.env.local`, secret keys, database passwords or service-role credentials.
