# Chandra Motor Works — Shop Management System

**Release 1.5.0** · Mobile-first HTML/CSS/Vanilla JavaScript application for GitHub Pages, with Supabase for shared shop data, authentication, storage and database transactions.

## What changed in 1.5.0

- Product cards now have one main action: **Edit**. Archive is available inside the product edit form. Product cards no longer expose a separate stock action.
- Phone catalogue density is controlled with one-tap **1 / 2 / 3 cards per row** buttons. The phone cards retain a square shape. There is no desktop-density selector.
- Stock adjustment stays inline in the selected stock row/card. The user can choose Stock In/Out, use the slider or exact quantity, optionally enter a reason, and save from a sticky action area without returning to a different page. The list is updated locally after a successful adjustment.
- **Find an item** uses a vertical searchable product list rather than a horizontal carousel.
- Price editing stays inside the selected price row/card. Save/Cancel actions remain visible in a sticky action area; price history is nested inside the editor.
- Cashbook Records and Worker Comparison are collapsible sections. Printing opens the sections needed for the print view.
- The startup theme preload no longer references an undefined legacy variable, so the saved Light/Dark palette can be applied before the app styles render.

## Main application areas

| Area | Current workflow |
|---|---|
| Overview | Product-first dashboard; stock quantities are grouped by unit and unlike units are not added together. |
| Products | Compact horizontal category filters, searchable square product cards, and Edit as the card's primary action. |
| Product editing | Category remains preselected; archive is inside Edit; optional specifications, barcode and description remain collapsed; tag UI is hidden while stored tag data is preserved. |
| Prices | Inline slider/exact-price editing with sticky save actions; price history is available inside the editor. |
| Stock | Location/status filters, mobile stock cards, inline Stock In/Out adjustment, slider/exact quantity, optional reason and collapsed movement history. |
| Billing | Per-item price confirmation and permission-checked one-time bill-line overrides. |
| Customers / Operations | Existing customer, bills, transfers, replenishment, purchase, reports and audit workflows are retained. |
| Cashbook | One-day transaction history is grouped by hour and displays transaction time; Cashbook Records and Worker Comparison can be collapsed. |
| Appearance | Separate Light/Dark surface, page, text and border colours, accent/sidebar colours, a reset to professional defaults, and phone-only 1/2/3 card density. |
| PWA | Installable static app shell; cache version `cmw-app-v1.5.0`. |

## Demo Mode and Supabase Mode

The source defaults to Demo Mode and uses browser `localStorage` sample records. Demo data stays on that browser/device and is not shared or suitable for production.

For shared shop data, edit `js/config.js` with your Supabase project URL and publishable/anon key, then set `DEMO_MODE=false`. Never put a Supabase service-role key in client code.

For a brand-new test project, run `supabase/setup.sql` once, then apply the incremental migrations required by the features being used. For an existing populated project, **do not rerun `setup.sql`**. Check migration history first:

- `20261213_cashbook_audit_permissions.sql` for the earlier cashbook/audit/permission features.
- `20261214_bill_line_price_overrides.sql` for the earlier bill-line price override feature.

**Release 1.5.0 adds no SQL migration and does not change the database schema.**

## Test locally

Use Node.js 20 or later:

```bash
npm test
node --check js/app.js
node --check js/services/store.js
node --check sw.js
```

To preview the app, run an HTTP server from the project root:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`. Do not open the app with a `file://` URL.

## GitHub Pages deployment

1. Save a copy of the currently deployed repository for rollback.
2. Extract `chandra-motor-works-v1.5.0.zip`.
3. Upload the **contents** of the included `chandra-motor-works/` folder to the repository root. `index.html` must remain at the root, with `assets/`, `css/`, `docs/`, `js/`, `supabase/`, `tests/`, `manifest.webmanifest` and `sw.js` beside it.
4. Keep the production values in `js/config.js`; verify the Supabase URL, publishable/anon key and `DEMO_MODE=false` before committing.
5. Commit and push through the repository's current Pages workflow. The service worker cache version is `cmw-app-v1.5.0`; close old tabs/installed app windows and reopen the site after deployment if an older shell remains.
6. Verify with staging Owner, Manager and Worker accounts before relying on production workflows.

If the workflow uses `actions/deploy-pages@v5`, ensure the run produces exactly one Pages artifact for the deployment step. If an artifact name is customized, the upload and deploy steps must use the same name. Do not upload multiple artifacts with the same Pages artifact name in one run.

See `docs/ARCHITECTURE.md`, `docs/IMPLEMENTATION-SUMMARY.md`, `docs/TEST-REPORT.md` and `docs/DEPLOYMENT.md` for implementation and test details.
