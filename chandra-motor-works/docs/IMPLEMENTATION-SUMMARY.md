# Implementation summary — mobile UX and billing refinement

## Delivered changes

- Stock adjustment now uses progressive Category → Product → Variant → Quantity/Location selection. Shop and Godown are exclusive icon tiles; Stock In/Out are visible action tiles; quantity slider and exact input share one value.
- Stock list filters are compact and filter the actual quantity rows: All, In stock and Out of stock.
- Billing uses progressive product browsing and asks for a price decision for every item before adding it. A permitted user can choose a bill-line-only adjusted price using slider or exact entry. The original catalogue price remains unchanged.
- `complete_sale` checks `price.write` server-side, uses the adjusted unit price for all bill calculations and invoice snapshots, and records override details in the existing audit log.
- Fixed the audit UI `localDateFrom is not defined` ReferenceError by adding the missing local-date helper in `js/app.js`.
- Added configurable accent presets and a custom colour setting, persisted via the existing `application_settings` key/value store and preloaded from local cache to avoid a green flash.
- Improved customer selection in billing with search, Walk-in sale and quick customer creation. Empty customer lists now explain the available next step.
- Added search-before-select variant controls to purchase and transfer forms.
- Bumped the service-worker cache key so browsers fetch the new app shell.

## Main files changed

`index.html`, `css/styles.css`, `js/app.js`, `js/services/store.js`, `supabase/setup.sql`, `supabase/migrations/20261214_bill_line_price_overrides.sql`, `sw.js`, `tests/demo-workflows.mjs`, and the documentation under `docs/`.

## Preserved

The app remains Vanilla JavaScript ES modules, static-hosted and GitHub Pages compatible. Existing Supabase Auth identities, Owner/Manager/Worker roles, UUID relationships, product/variant/category records, product images, pricing history, stock balance and movement tables, stock RPCs, purchase/transfer functions, payment collection, sales snapshots, RLS, cashbook and realtime architecture are retained. No live database rows were deleted or reset. No new runtime dependency was introduced.

## Database migration

Existing Supabase databases must apply `supabase/migrations/20261214_bill_line_price_overrides.sql` once after the schema and the 20261213 cashbook/audit/permissions migration. Fresh installs can use the updated `supabase/setup.sql`, then apply the 20261213 migration; the 20261214 migration is also safe to apply to keep fresh and upgraded deployments in step. See `DEPLOYMENT.md`.
