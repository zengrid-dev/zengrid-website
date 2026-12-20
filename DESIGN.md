---
name: ZenGrid
description: A virtualized TypeScript grid with a cobalt row scale and live examples.
colors:
  bg: "#ffffff"
  surface: "#ffffff"
  surface-2: "#f5f7fa"
  ink: "#101726"
  muted: "#49556a"
  faint: "#606d82"
  border: "#d3dae5"
  border-soft: "#e5e9f0"
  accent: "#1b4bf6"
  accent-hover: "#1138c5"
  action: "#1b4bf6"
  on-action: "#ffffff"
  selection: "#e9efff"
  plot: "#194cfe"
  success: "#08754d"
  warning: "#955400"
  error: "#b42f39"
typography:
  display:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 4.125rem)"
    fontWeight: 560
    lineHeight: 1.035
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.8rem, 3vw, 2.45rem)"
    fontWeight: 560
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.18rem"
    fontWeight: 560
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 530
    lineHeight: 1.4
  scale:
    fontFamily: "Geist Mono Variable, ui-monospace, monospace"
    fontSize: "12px"
    lineHeight: 1.2
  editor:
    fontFamily: "Geist Mono Variable, ui-monospace, monospace"
    fontSize: "0.82rem"
    lineHeight: 1.7
rounded:
  compact: "4px"
  input: "5px"
  control: "6px"
  playground: "7px"
  grid: "9px"
spacing:
  tabs: "4px"
  actions: "12px"
  group: "1rem"
  heading: "2rem"
  section: "clamp(3.5rem, 7vw, 6rem)"
components:
  action:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    rounded: "{rounded.control}"
    padding: "0.6rem 1.18rem"
  action-hover: { backgroundColor: "{colors.accent-hover}" }
  control:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.6rem 1.18rem"
  control-hover: { textColor: "{colors.accent}" }
  navigation: { textColor: "{colors.ink}" }
  navigation-current: { textColor: "{colors.accent}" }
  row-scale: { textColor: "{colors.plot}", width: "100%" }
  jump-input: { textColor: "{colors.ink}", padding: "0.38rem 0.7rem", width: "5.3rem" }
  grid: { backgroundColor: "{colors.surface}", rounded: "{rounded.grid}" }
  grid-hover: { backgroundColor: "{colors.border-soft}" }
  grid-selected: { backgroundColor: "{colors.selection}" }
  playground: { backgroundColor: "{colors.surface}", rounded: "{rounded.playground}" }
  variant: { textColor: "{colors.muted}", typography: "{typography.label}", padding: "0.65rem 0.85rem" }
  variant-pressed: { textColor: "{colors.accent}" }
  run: { backgroundColor: "{colors.action}", textColor: "{colors.on-action}", rounded: "{rounded.compact}", typography: "{typography.label}", padding: "0.35rem 1rem" }
  badge: { backgroundColor: "{colors.surface-2}", textColor: "{colors.muted}", rounded: "{rounded.compact}", padding: "0.15rem 0.5rem" }
---
# Design System: ZenGrid

## Overview

**Creative North Star · Contour**

Fine cobalt lines sweep over a ruler. Dragging across the curves moves the customer grid, and the marker shows the first visible row. The scale gives a sense of the distance between the first and last records.

The grid sets the rhythm for the rest of the site. Thin rules keep quantities aligned across pricing, documentation and examples. Generous space separates these dense sections.

**Key Characteristics**

- Cobalt contours and a ruled row scale
- Compact controls and aligned figures
- Flat tables with quiet dividers

## Colors

Blue links the controls to the data. The tokens above describe light mode. Use the corresponding CSS variables in `src/styles/tokens.css` to follow the shared site and docs theme.

### Primary

Use accent for the current destination, keyboard focus and rendered count. Use plot for the contours, marker and usage lines.

In dark mode, the accent turns pale blue (#91b1ff). Pair action (#90b0ff) with on-action (#0c1937). The plot stays deeper (#698fff) and selection becomes navy (#233962).

### Neutral

Keep the page and panels white in daylight. In dark mode, step from the page (#0c1019) to panels (#121925) to headers and toolbars (#1b2434). Use ink for values, muted for descriptions and faint for scale labels.

Reserve success, warning and error for feedback. In the customer grid, pair each 7px dot with its status text. Active uses green (#0ab275), Trial uses amber (#e89813) and Paused uses faint.

## Typography

Archivo Variable carries headings, prose and controls. Geist Mono Variable sets code, commands, IDs and scale labels. Use tabular figures throughout.

### Hierarchy

- **Display** fits two lines on the homepage. At 760px and below, use `clamp(1.88rem, 10.1vw, 3.5rem)`.
- **Headline and title** mark sections and subsections. Documentation headings use weight 570, 1.15 line height and −0.028em tracking.
- **Body** opens to 1.65 line height in the docs. The first paragraph uses muted text at 1.1rem.
- **Labels** distinguish controls from values. Grid headers use 14px at weight 550, customer names use 15px at 530 and IDs use 13px mono.

## Layout

Center the page at 92% width with a 1200px cap. Give the introduction 53% for text, 2% for the gap and 45% for the ruler. Stack at 760px. Align section links with heading baselines and leave 2rem below the group.

The docs column reaches 64rem. Keep paragraphs and lists within 75ch and let examples use the full column. The left sidebar carries navigation.

## Elevation & Depth

Use 1px borders around controls and soft rules between cells. Keep the customer header, code frames and pagination flat. The grid theme supplies its own small, medium and large shadows. The editor keeps its dark background (#111928) in both themes.

## Shapes

Clip square cells inside the 9px grid frame. Use 7px corners on the playground, 6px on standard buttons, 5px on the jump field group and 4px on compact controls and badges. Draw action icons with rounded 1.75-unit strokes on a 24-unit canvas.

## Components

**Navigation** shares one baseline with the wordmark. The 78px minimum height drops to 64px at 790px. Opening the mobile menu focuses its first link. Escape closes it and restores focus. The current docs link uses accent on selection.

**Actions** have a 46px minimum height and weight 550. Hover changes the primary fill or the secondary border and text over 160ms. Disabled buttons use 65% opacity and a wait cursor. Copying the install command shows feedback for 2.2 seconds. A failed copy selects the text for manual copying.

**Row scale** pairs 66 curved paths with 101 ticks. Hover or keyboard focus extends a dashed guide above the 15px marker over 200ms with ease-out. The marker follows scrolling. Reduced motion shortens transitions and animations to 0.01ms.

**Customer grid** fits eight 46px rows under a 44px header in 412px. At 785px and below the grid uses 320px and the jump field moves below the counts. Focus selects its contents. Invalid entries prompt for a row from 1 to 100,000. Keep a sample table visible while the grid loads and show reload guidance if it fails.

**Playground** marks the pressed variant with a 2px accent underline and the selected view with a bordered surface. Hover tints tabs with selection. Errors appear in the status line. At a container width of 760px or less, stack the 300px editor above the 375px preview. At 475px the run controls wrap to a new line.

**Plan rows** keep names and amounts prominent. Hover or focus within a pricing row tints its background. At 1030px and below, pair each name and price above the details. On the purchase page highlight the targeted plan with selection.

## Do's and Don'ts

### Do

- **Do** keep a 2px accent focus outline with a 3px offset. Inside the clipped playground, use a −2px offset.
- **Do** right-align currency and keep tabular digits steady as counts change.

### Don't

- **Don't** add shadows to the customer grid header or documentation code frames.
- **Don't** let the copy action scroll away with code. Reserve 3.5rem beside the snippet.
