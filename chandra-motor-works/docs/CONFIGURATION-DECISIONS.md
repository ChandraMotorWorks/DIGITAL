# Configuration decisions — release 1.5.0

- **Phone grid density:** user-selectable 1, 2 or 3 product cards per row; default 2. The wide-screen catalogue remains a fixed four-column layout and has no user-facing density selector.
- **Phone card shape:** square cards are maintained across all three phone densities; content is compacted at three columns.
- **Product card actions:** Edit only. Archive is available from within the edit form; stock adjustment belongs in Stock rather than the product card.
- **Stock edits:** in-context row/card editor, with Stock In/Out, slider/exact quantity, optional reason, sticky save and collapsible movement history.
- **Price edits:** in-context editor with sticky save/cancel; price history is nested in the editor.
- **Cashbook:** Records and Worker Comparison are collapsible to reduce initial page length.
- **Appearance reset:** restores the release's professional Light/Dark palettes and phone density default (2 cards per row).
- **Data preservation:** no schema migration, no destructive category/tag cleanup and no resetting of existing shop data.
