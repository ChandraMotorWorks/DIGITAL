# Test report — release 1.5.0

## Automated checks completed

| Check | Result |
|---|---|
| `npm test` Demo Mode workflow suite | Passed |
| `node --check js/app.js` | Passed |
| `node --check js/services/store.js` | Passed |
| `node --check sw.js` | Passed |
| Inline `index.html` startup script syntax (`node --check`) | Passed |
| CSS parser (`tinycss2`) | Passed; 715 rules parsed, zero parse errors |
| Stock in-place update and sticky save source regression | Passed |
| Vertical Find an item product list source regression | Passed |
| Product-card Edit-only/archive-in-edit source regression | Passed |
| Phone-only 1/2/3 density and square-card source regression | Passed |
| Inline price history and sticky save source regression | Passed |
| Cashbook Records / Worker Comparison collapsible section source regression | Passed |
| Single-day hourly cashbook grouping and local-time source regression | Passed |
| Theme reset, Light/Dark palette persistence and contrast source regression | Passed |
| Early theme preload undefined-variable regression | Passed |
| ZIP integrity | Passed |

## Demo Mode workflow coverage

The existing Demo Mode test suite exercises the application's data adapter for product/variant creation, category assignment, price changes/history, stock adjustment and negative-stock rejection, replenishment, sale totals and line-price overrides, audit activity, payment collection, transfers, purchase receipt, customer validation, settings persistence, cashbook corrections/carry-forward and role-permission persistence. The 1.5.0 source assertions add checks for the mobile UX changes described above.

These tests do not represent a live Supabase test. The UI source assertions verify expected markup/handlers/CSS rules; they do not reproduce real finger interaction in a phone browser.

## Browser and device limitation

A headless Chromium launch was attempted against a local HTTP server, but the browser process did not complete its initial load in this environment. Therefore, full interactive testing of touch targets, sticky behavior during real scrolling, viewport overflow, keyboard behavior, and visual appearance on an actual Android phone remains **not tested**. Source-level and CSS parser checks passed, but they are not a substitute for physical-device verification.

## Not tested against production services

- Live Supabase connectivity and SQL execution.
- Production RLS and Owner/Manager/Worker access using the actual shop accounts.
- Live stock adjustments, price changes, audit records, Storage and Realtime.
- Actual Android PWA install/update and physical printer output.
- GitHub Pages deployment from the user's repository.

No live database credentials were available in this build environment. No database migration was executed, because release 1.5.0 adds no migration.

## Suggested staging acceptance pass

On the actual Android phone, use staging accounts to: change the phone grid density; edit a product and archive it from inside Edit; adjust the same stock row repeatedly without losing its visible context; edit a price and open its history only when needed; reset the theme; expand/collapse cashbook records; and confirm the one-day cashbook view shows the transaction time for each entry. Then verify the same actions under Worker and Manager permissions before production deployment.
