# Implementation summary — release 1.5.0

## Delivered

- Product cards now show one primary action, **Edit**. The Archive action is inside the product edit form; the stock shortcut was removed from the catalogue card.
- Product density is a phone-only 1/2/3 button choice. There is no desktop-density control. Phone cards keep a square aspect ratio across the available choices.
- Stock adjustment expands in the selected stock row/card. Stock In/Out, slider/exact quantity, optional reason and save are available in that context. The Save adjustment footer is sticky above the mobile bottom navigation. Successful saves update the current list in place.
- Product and replenishment shortcuts continue passing their exact variant/location into the stock view. Find an item now presents a vertical searchable product list.
- Price editing stays inline in the selected price row/card. Save/Cancel actions use a sticky footer and Price history is available within the expanded editor instead of as a separate prominent action.
- Cashbook Records and Worker Comparison can be collapsed. Printing expands the required records sections first. Single-day cashbook transaction views remain grouped by hour with transaction times.
- Light and Dark appearance settings retain separate page, surface, text, muted text and border palettes. The reset action restores professional defaults and two cards per phone row.
- Fixed the stale undefined `oldVars` reference in the early theme preload so saved colours can be applied before the main app module loads.
- Updated the PWA cache key to `cmw-app-v1.5.0`.

## Preservation

- No existing database table, column, RPC, RLS policy, authentication identity or UUID relationship was changed.
- Existing stock adjustment, price update/history, archive, billing, cashbook and permission paths remain in place.
- No customer, product, variant, stock movement, bill, payment or cashbook records were intentionally deleted or reset.
- No new dependency or server infrastructure was added.

## Database and deployment

No new SQL migration is required for 1.5.0. The previous cashbook/audit permissions and billing price-override migrations remain required when the related features are not already installed. See `DEPLOYMENT.md`.
