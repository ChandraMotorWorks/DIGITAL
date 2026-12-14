# Test report

## Automated checks performed

| Check | Result |
|---|---|
| `node --check js/app.js` | Passed |
| `node --check js/services/store.js` | Passed |
| `node --check js/supabase-client.js` | Passed |
| `node --check js/config.js` | Passed |
| `node --check tests/demo-workflows.mjs` | Passed |
| `npm test` existing Demo Mode workflows | Passed |
| Demo cashbook credit/debit retrieval | Passed |
| Demo cashbook net correction adjustment preserves original and supports repeated corrections | Passed |
| Demo daily closing calculation | Passed |
| Demo next-day opening carry-forward | Passed |
| Demo role-permission editor persistence | Passed |
| Static migration review: RLS, owner-only audit reads, append-only correction arithmetic, delegation guard and realtime registration | Passed (static checks only; SQL not executed) |
| Product-image replacement path review: updates existing primary image row and cleans up replaced storage object | Reviewed (live Storage upload not exercised) |

## Existing workflows covered by the Demo Mode test suite

Product creation and variants, opening stock, price history, stock adjustment and negative-stock protection, replenishment, sale and stock deduction, partial payments, overpayment prevention, idempotent bill retry, price-change conflict checks, stock transfers, purchase receipt, customer phone validation, dashboard and report totals.

## Not verified in this environment

- The migration was not executed against PostgreSQL/Supabase. No live project credentials were supplied and there is no local `psql`/PostgreSQL server available in the execution environment.
- Owner/Manager/Worker login, RLS isolation, database RPC permissions, Storage policies and Realtime behavior need verification in a separate Supabase test project.
- A full real-browser mobile/desktop interaction run was not completed. JavaScript syntax and data-layer tests passed, but touch interaction, visual appearance, print output and browser history behavior still need final device testing.
- GitHub Pages deployment and interaction with the user's real production records were not exercised.

Do not treat the unverified checks as passed. Use the deployment and security checklist before production use.
