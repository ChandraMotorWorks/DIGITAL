# Implementation summary

## Preserved architecture

- Kept the existing HTML/CSS/Vanilla JavaScript ES-module front end and relative asset paths for GitHub Pages.
- Kept the existing Supabase JS lazy-loading adapter, Auth identities, PostgreSQL schema, Storage bucket, existing `product_images` records, stock/billing/purchase RPCs and existing sales snapshots.
- Kept Demo Mode and the existing local workflow tests. No existing production table, column, RPC identifier or UUID relationship is renamed or dropped.

## UI and mobile changes

- Added a mobile navigation close button, scrim/outside-tap close, Escape/back handling and route history handling.
- Added a persistent light/dark theme toggle with shared design tokens, dark component overrides and reduced-motion support.
- Added consistent product photo thumbnails and placeholders to price, stock, billing selection, stock adjustment, replenishment, transfer and purchase views. The UI reuses the current product image URL sourced from existing product image records.
- Added a real price slider and exact-value input that synchronize to the same submitted price. Existing price RPC validation and `price_history` behavior remain the write path.

## Cashbook

- Added an append-only `worker_cashbook_entries` ledger keyed by the authenticated user's UUID.
- Workers create only their own Credit/Debit entries. Owners can inspect all workers' entries and add linked correction adjustments. Each adjustment records only the difference between the current effective value and the corrected target, so balances do not double-count the original.
- Daily opening, credits, debits and closing are derived from the ledger. A previous day's closing becomes the next day's opening through the balance calculation, without storing or editing mutable daily totals.
- Added day/week/month/custom filters, daily balance view, transaction history, CSV exports and print view.

## Activity audit and permissions

- Tightened `audit_events` reads to `team.manage` (Owner by default), and revoked authenticated direct insert/update/delete privileges.
- Added database triggers for key product/catalogue/customer/stock/configuration/membership/image operations to capture actor, timestamp, entity and before/after row data where available. Existing RPC audit events remain in place.
- Added an owner-controlled role-permission editor for Manager and Worker. The migration removes `price.write`, `team.manage` and `settings.write` from those default role mappings. Worker receives common operational permissions by default; owner may explicitly grant `price.write`, while team/user administration and shop settings remain non-delegable through the new function.

## Database migration

Apply `supabase/migrations/20261213_cashbook_audit_permissions.sql` after the existing schema is installed. It is incremental and does not reset the database. Do not rerun `supabase/setup.sql` against a populated production project.
