# ZenGrid redesign review

I chose [Contour](concepts/README.md) after comparing three layouts at 1440 × 900 and 390 × 844. Its row scale controls the working grid. The welcome text, installation command and grid metrics fit above the first few records at both sizes.

## First sortable header

| Screen | Previous page, from the approved plan | Redesigned page, Chromium |
|---|---:|---:|
| 1440 × 900 | 1,078 px | 544 px |
| 390 × 844 | 1,949 px | 606 px |

On desktop, jumping to row 90,000 showed rows 90,000–90,007 with 19 rendered rows. At the top, 14 rows were rendered. The counts include the buffer, exclude unused pool elements and vary with viewport size.

## Independent visual review

The review covered the homepage, Enterprise, purchase, billing, documentation and playground captures in light and dark themes. A second pass cleared the five requested corrections.

- Tier names stay intact in the feature matrix. Version availability uses Yes and No.
- Copy buttons have a reserved gutter outside scrollable code.
- Documentation callouts share the site palette and use full borders.
- At 390px, three complete customer columns and two complete example columns fit on screen.
- Billing links use the shared icons. The two checkout links retain the action text required by the deployment checks.

The reviewer used browser captures and the Impeccable rubric. The Impeccable command launcher was unavailable, so there is no automated detector result.

## Verification

The production build generated 233 pages. The 42 payment tests, 67 redirect checks and 14 browser tests passed. A separate browser run opened 282 variants across 97 playground instances on 91 pages without runtime errors. Payment tests inspect checkout destinations without placing orders.

## Open core issue

In Chromium at 1440 × 900, start at the top of the page and double-click the first customer. The first mouse down targets row index 0. The keyboard plugin focuses the partly visible grid, scrolling the document 56px. The double-click then targets row index 1. The editor can open on the wrong record. With the entire grid visible at 1440 × 1150 the correct record opens and the edit survives scrolling away and back.

The focus call is in `../zengrid/packages/core/src/plugins/keyboard/keyboard-plugin.ts` in `focusOnCellClick`. A core regression test should assert a stable document position and the same editor target when a grid is partially visible. The site uses the library's native event handling. No library changes or release were made.
