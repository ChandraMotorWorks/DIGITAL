# Chandra Motor Works — application architecture (release 1.5.0)

## Runtime and boundaries

```text
Phone / browser
  ├─ index.html                 Early theme preload and PWA entry point
  ├─ css/styles.css             Responsive layout, inline editors and theme tokens
  └─ Vanilla JavaScript ES modules
       ├─ js/app.js             Routes, screens, forms, state and UI interactions
       ├─ js/services/store.js  Demo Mode / Supabase data adapter
       ├─ js/supabase-client.js Lazy Supabase client
       └─ js/config.js          Supabase URL, publishable key and Demo Mode flag
                 │
                 ▼
              Supabase
                ├─ Auth identities and shop memberships
                ├─ PostgreSQL with RLS and permission-checked RPCs
                ├─ Product image Storage
                └─ Realtime refresh notifications
```

The application remains a static HTML/CSS/JavaScript app compatible with GitHub Pages. No server-side runtime or new package dependency was introduced. Database tables, IDs, UUID relationships, RPC signatures, RLS policies and user identities are unchanged by release 1.5.0.

## Mobile interaction principles in 1.5.0

The central interaction rule is **act in the context where the item is already visible**. Product, stock and price operations should not make staff leave a list, search for the same item again, or move to a separate page for a small change. Long/rarely used information is progressively disclosed; common actions stay visible.

## Products and product editing

`renderInventory()` reads the existing product/category data and builds a horizontal category-filter rail. Multiple categories may be selected together; All clears the filters. Each category shows its product and variant counts.

Product cards use a square aspect ratio on phone layouts and the user can set **1, 2 or 3 cards per row** using compact buttons. The phone preference is stored through the existing `DB.saveSettings()` settings path as `mobile_grid_columns`. Wide-screen layout uses its fixed four-column layout; users are not shown a desktop-density selector.

A product card exposes **Edit** as its single primary action. There is no separate Archive or Stock control on the card. Archive is available within the product edit form and continues to call the existing `DB.archiveProduct()` adapter. The edit form keeps the selected category preselected and saves `category_id`; optional variant specifications/barcode and product description remain collapsed to reduce form height.

Tag management controls are not exposed in the UI. Product/customer tag data already stored by the application is not deleted. Product/customer save paths continue preserving existing tag associations rather than silently clearing them.

## Stock workflow

`renderStock()` loads existing product variants, balances and stock locations. Location and stock-state filters remain compact controls and filter actual inventory rows.

For each stock row/card, Adjust expands an editor inside that same record. The editor contains:

- Stock In / Stock Out choices.
- Slider and exact quantity input linked to one value.
- Optional reason in a collapsed section.
- A sticky Save adjustment action positioned above the phone bottom navigation.
- Movement History inside a collapsed section.

After a successful operation, the affected balance is updated in the currently loaded list and the list redraws without a full route reload. The user's page position is retained. The adjustment continues through `DB.adjustStock()` and the existing `record_stock_adjustment` RPC; server-side permission checks and negative-stock protection remain authoritative.

The product and replenishment shortcuts retain their selected variant/location. The separate **Find an item** fallback remains available for users starting without a selected stock row; its product stage is a vertical searchable list, not a horizontal carousel. Existing Shop/Main Shop and Godown location identities are unchanged.

## Price management

`renderPricing()` expands the slider/exact amount editor within the selected product-variant row/card. Save and Cancel are placed in a sticky action area above the phone bottom navigation. Price history is nested within the expanded editor and loads only when opened; it is no longer a separate prominent list action. Price changes still use `DB.setPrice()` and the existing price-history path.

Billing retains its separate per-item price confirmation flow. Any adjusted bill price remains a one-time line-item override; the original catalogue price is not modified. Supabase mode continues to rely on the existing `complete_sale` RPC and `price.write` backend authorization introduced in the earlier migration.

## Cashbook

Cashbook Records and Worker Comparison are native collapsible sections. Cashbook Records contains export actions, period/worker/date filters, daily balances and transaction history. Worker Comparison is collapsed by default for owners to reduce initial page height. The print action expands the required sections before opening the print view.

When the selected date range is exactly one date, the transaction history is grouped by local hour and each record displays its local transaction time. Multi-day periods continue to use the period history layout. Daily opening/closing and carry-forward calculations remain in the existing cashbook data path.

## Theme and display preferences

The theme settings use the existing `application_settings` storage path and local appearance cache. The user can customize:

- Accent colour and sidebar background.
- Light-mode page background, surface, main text, muted text and border colours.
- Dark-mode page background, surface, main text, muted text and border colours.
- Phone product-card density (1, 2 or 3 per row).

Advanced text/muted/border controls remain collapsed in Settings. **Reset professional defaults** saves the release defaults for both themes and returns phone density to two cards per row. Accent-button and sidebar foreground colours are chosen using contrast calculations. `index.html` applies the cached theme before the main stylesheet to reduce flash on initial load. The startup preload was corrected in this release to remove a stale undefined `oldVars` reference that could interrupt the early colour setup.

## PWA and cache

The service worker shell cache is `cmw-app-v1.5.0`. It continues caching the app shell and static assets only; it does not queue financial or stock transactions offline.

## Files changed in release 1.5.0

- `index.html`: corrected early theme preload and saved palette restoration.
- `js/app.js`: phone-only density buttons; product card action simplification; archive action within edit; inline stock adjustment refresh behavior; inline price history; reset-to-default theme action; collapsible cashbook records/worker comparison.
- `css/styles.css`: square phone cards, compact 1/2/3 density presentation, sticky stock/price action areas, vertical item finder and collapsible ledger styling.
- `sw.js`: cache key bumped to `cmw-app-v1.5.0`.
- `package.json`: version set to `1.5.0`.
- `tests/demo-workflows.mjs`: additional mobile UI and theme-preload regression assertions alongside existing Demo Mode workflow tests.
- `README.md` and `docs/*`: release-specific architecture, deployment and test notes.

## Database impact

**No SQL migration is required for release 1.5.0.** No table, column, RPC, RLS policy, identifier or stored record is added, removed or modified by this release. The application uses the existing settings store for phone grid and appearance preferences.

The earlier `20261213_cashbook_audit_permissions.sql` and `20261214_bill_line_price_overrides.sql` migrations remain prerequisites for the corresponding features if they have not already been applied. Do not rerun `supabase/setup.sql` on a populated production database.
