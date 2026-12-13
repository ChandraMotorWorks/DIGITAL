# Architecture overview

```text
Android / Desktop browser
  ├─ HTML5 pages and shared shell
  ├─ CSS3 responsive styles / PWA app shell
  └─ Vanilla JavaScript ES modules
       ├─ UI and route controller
       ├─ service/data adapter (Demo or Supabase)
       └─ Supabase JS client (only loaded in Supabase mode)
                    │ HTTPS
                    ▼
              Supabase platform
                ├─ Auth (individual worker identities)
                ├─ PostgreSQL + Row Level Security
                ├─ Storage (product photos)
                ├─ Realtime change notifications
                └─ RPC functions (atomic bills, stock, transfers, receiving)
```

## Deployment architecture

- Static front end hosted on GitHub Pages; source code is visible by design.
- Supabase publishable/anon key can be embedded in the front-end only because database RLS and function permission checks protect data.
- A service-role key or database password must never be put in browser code.
- No dedicated Python/Node server is required.
- `supabase/setup.sql` is the single initial database installation script for a fresh test project.

## Data integrity model

- UUID identities for products, variants, customers, bills and movements.
- A product has zero or more variants; each variant has its own unit, specification JSON, current price and stock per location.
- Stock balances are the current quantity projection. `stock_movements` is the append-only transaction history.
- Billing, stock adjustment, transfer dispatch/receipt and purchase receipt are PostgreSQL RPC operations.
- Bill lines store product/variant/unit/price/discount/tax snapshots so later catalogue updates do not rewrite the invoice history.
- Price changes append to `price_history`.
- Supabase Realtime signals changes to open screens; refresh is deferred while a bill cart or edit modal is active so another worker’s update does not erase in-progress input.

## Main service files

- `js/app.js`: all screens, route navigation, forms and presentation.
- `js/services/store.js`: data adapter; local Demo Mode or Supabase data access.
- `js/supabase-client.js`: lazy Supabase client creation; no external library is loaded in Demo Mode.
- `js/config.js`: shop name, Supabase URL/key and mode switch.
- `supabase/setup.sql`: schema, roles, RLS, Storage policies and database functions.
