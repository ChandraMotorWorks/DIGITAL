# Security and testing checklist

## Before real shop use

- [ ] Run `supabase/setup.sql` only in a new/test Supabase project first.
- [ ] Confirm the owner account is the only account with the Owner role.
- [ ] Confirm every worker uses an individual Supabase Auth identity.
- [ ] Never put the Supabase service-role key in client code.
- [ ] Verify `DEMO_MODE=false` and the project URL/publishable key are correct.
- [ ] Keep RLS enabled on all exposed tables.
- [ ] Check the product image bucket is public-read only because images are intended to be product photos, not customer documents.
- [ ] Use a strong password and enable the Supabase account protections available on the chosen plan.
- [ ] Configure project backups and understand the chosen plan's retention/recovery options.

## Local Demo Mode tests

From the project root, run `npm test` with Node.js 20 or later. This checks the local data adapter and representative shop workflows; it does not execute the Supabase SQL or replace tests against a real Supabase test project.

## Transaction tests

- [ ] Sale succeeds with sufficient stock and deducts exactly the sold quantity.
- [ ] Sale is rejected when stock is insufficient; no bill, payment or stock movement is left behind.
- [ ] Repeating a request with the same idempotency key does not create a second sale.
- [ ] A multi-line sale containing the same variant twice checks the total requested quantity.
- [ ] Two users selling the last units concurrently cannot create negative stock.
- [ ] Price changes preserve prior price history and do not modify historical sale snapshots.
- [ ] Stock adjustment cannot make a balance negative.
- [ ] Dispatch reduces source stock once; a second dispatch is rejected.
- [ ] Receive adds destination stock once; a second receipt is rejected.
- [ ] Purchase receipt adds stock once; a second receipt is rejected.

## Permission tests

- [ ] Worker can read product catalogue and stock, create bills, collect payments against outstanding bills and manage customers.
- [ ] Worker cannot create/edit/archive products, change prices, adjust stock, transfer stock, receive purchases, view reports or manage users under the seeded role mapping.
- [ ] Manager has the seeded operational permissions, but cannot manage workers or change global settings.
- [ ] Disabled membership cannot read shop data or call privileged RPCs.
- [ ] An authenticated user who is not a shop member cannot read shop records.

## Operational tests

- [ ] Create a category, tag and product after app deployment; verify the product is immediately selectable for billing and stock management.
- [ ] Upload a product image and verify it loads on a second phone.
- [ ] Search customer by mobile number and verify duplicate phone numbers are rejected.
- [ ] Complete a bill, print/save as PDF and verify bill snapshots.
- [ ] Check partial payment, later payment collection, paid/partial status and overpayment rejection.
- [ ] Check replenishment with target quantity, Main Shop stock and Godown stock.
- [ ] Verify report period boundaries and CSV export.
- [ ] Check session expiry, sign-out and account disablement.
- [ ] Verify no write operation is queued when offline; reconnect and make a fresh, deliberate transaction.

## Known limitation

The project has been checked for JavaScript syntax and local Demo Mode workflows, but its SQL has not been executed against your Supabase project, it has not been tested with your real shop data, and it has not been independently penetration-tested. Execute the above checklist in a test project before relying on it for cash, stock or tax records.
