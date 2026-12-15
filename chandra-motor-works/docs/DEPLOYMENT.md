# Deployment — release 1.5.0

## Before replacing the current site

1. Keep a copy of the currently deployed repository for rollback.
2. Confirm you have a Supabase backup using your normal project backup process.
3. Review `js/config.js`. Confirm the production Supabase URL and publishable/anon key are correct and `DEMO_MODE=false`. Never place a service-role key in the browser application.

## Database migration status

**Release 1.5.0 needs no SQL migration.** It only uses the existing settings, product, stock, price and cashbook paths. It does not add or alter database tables, columns, RPC signatures or policies.

Earlier migration prerequisites remain:

- `supabase/migrations/20261213_cashbook_audit_permissions.sql` for cashbook/audit/role-permission features, if not already applied.
- `supabase/migrations/20261214_bill_line_price_overrides.sql` for bill-line price overrides, if not already applied.

Check Supabase migration history before applying either. Apply a missing migration once in staging first. Do not run `supabase/setup.sql` over an existing populated database.

## Replace the GitHub Pages frontend

1. Extract `chandra-motor-works-v1.5.0.zip`.
2. Upload the **contents** of the included `chandra-motor-works/` folder to the same GitHub Pages repository root. `index.html` must remain at the root. Keep `assets/`, `css/`, `docs/`, `js/`, `supabase/`, `tests/`, `.nojekyll`, `manifest.webmanifest` and `sw.js` in place.
3. Keep the correct production `js/config.js` values. Verify the project URL, publishable/anon key and `DEMO_MODE=false` before committing.
4. Commit and push through the existing GitHub Pages workflow.
5. The service-worker cache version is `cmw-app-v1.5.0`. After deployment, close old tabs/installed app windows and reopen the published URL. Refresh if an older cached shell remains.
6. Test with staging Owner, Manager and Worker accounts before production use. Verify their different access levels for stock, prices, billing, cashbook and audit screens.

### GitHub Pages artifact reminder

For `actions/deploy-pages@v5`, the deployment step must resolve exactly one Pages artifact. If the upload action uses a customized artifact name, set the same name on the deploy action. Avoid uploading two artifacts with the same name in a single workflow run, which causes the “Multiple artifacts named github-pages” failure.

## Local preview and checks

Use Node.js 20 or later:

```bash
npm test
node --check js/app.js
node --check js/services/store.js
node --check sw.js
python -m http.server 8000
```

Open `http://localhost:8000`; do not use a `file://` URL.

## Rollback

Restore the saved previous front-end files and redeploy. Release 1.5.0 makes no database schema or stored-record changes, so no database rollback is required for this release.
