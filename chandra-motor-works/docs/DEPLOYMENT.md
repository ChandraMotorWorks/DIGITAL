# Deployment guide

## Existing Supabase project

1. Back up the database and test the migration in a non-production Supabase project first.
2. Confirm the existing app is using the schema from `supabase/setup.sql` and that the owner has `team.manage`.
3. In Supabase SQL Editor, run `supabase/migrations/20261213_cashbook_audit_permissions.sql` once. Do **not** rerun `supabase/setup.sql` on an existing populated database.
4. Verify the new `worker_cashbook_entries` table, RLS policy, RPC functions, triggers and publication entries exist.
5. Review Manager/Worker permissions in the app under **Workers → Role permissions**. Price editing is disabled for both by default. The owner can explicitly grant `price.write` if needed. `team.manage` and `settings.write` remain owner-only.
6. Test with a temporary Worker account and confirm that it can see only its own cashbook entries and cannot read the activity audit or any other worker's cashbook.

## New Supabase project

1. Run `supabase/setup.sql` once in the new project.
2. Create the owner Auth user and apply the owner bootstrap UUID statements documented in the root README.
3. Run `supabase/migrations/20261213_cashbook_audit_permissions.sql`.
4. Invite workers and assign shop membership after validating the permission matrix.

## GitHub Pages front end

1. Keep the existing Supabase URL and publishable/anon key in `js/config.js`; do not place a service-role key or database password in the repository.
2. Set `DEMO_MODE=false` for the production build after confirming the Supabase configuration.
3. Upload the **contents** of the `chandra-motor-works` folder to the existing GitHub Pages repository root. Keep `index.html`, `css`, `js`, `assets`, `supabase`, `docs`, `tests`, `manifest.webmanifest`, `sw.js` and `.nojekyll` paths intact.
4. Publish from the existing branch/root configuration. Relative asset URLs are retained for project subpaths.
5. On each Android device, open the GitHub Pages URL and refresh/reinstall the PWA if an older cached app shell is shown.
6. Test Owner, Manager and Worker separately before entering live cash/stock data.

## Rollback considerations

The migration adds tables, indexes, functions, policies and triggers, and changes default Manager/Worker role-permission mappings. It intentionally does not delete business data. For rollback, use a database backup and an explicitly reviewed reverse migration; do not manually drop the cashbook or audit structures while records may reference them. Reapply desired Manager/Worker permission codes through the owner UI after any role-mapping restore.
