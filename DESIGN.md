---
name: Scamfreezer
description: The page is a freezer. Everything froze at load, carries a label with the second it froze, and stays put.
colors:
  navy: "#0c2740"
  navy-2: "#24445f"
  frost: "#bfe0f2"
  frost-2: "#d6ebf7"
  ice: "#f3faff"
  label-white: "#fdfeff"
  steel: "#7d97ac"
  rule: "rgba(12, 39, 64, 0.22)"
  thaw: "#ff5b1f"
  code-ink: "#dbe9f4"
  bank-green: "#17493a"
  bank-in: "#1c7a4c"
typography:
  display:
    fontFamily: "Big Shoulders Display, Archivo, system-ui, sans-serif"
    fontSize: "clamp(3.1rem, 7.4vw, 6rem)"
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: "0"
  headline:
    fontFamily: "Big Shoulders Display, Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 4.6vw, 3.6rem)"
    fontWeight: 900
    lineHeight: 0.95
  title:
    fontFamily: "Big Shoulders Display, Archivo, system-ui, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0.04em"
  body:
    fontFamily: "Archivo, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  lede:
    fontFamily: "Archivo, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.1rem, 1.5vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Archivo, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 700
    letterSpacing: "0.08em"
  marker:
    fontFamily: "Permanent Marker, Marker Felt, Comic Sans MS, cursive"
    fontSize: "clamp(2.4rem, 3.6vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.1
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "0.88rem"
    fontWeight: 400
    lineHeight: 1.7
rounded:
  tag: "3px"
  inline: "4px"
  nav-button: "6px"
  control: "8px"
  panel: "12px"
  tray: "14px"
spacing:
  pad: "clamp(1.1rem, 4vw, 2.5rem)"
  course: "clamp(4.5rem, 10vw, 8rem)"
  wide: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.ice}"
    rounded: "{rounded.control}"
    padding: "0.95rem 1.35rem"
  button-primary-on-navy:
    backgroundColor: "{colors.frost}"
    textColor: "{colors.navy}"
    rounded: "{rounded.control}"
    padding: "0.95rem 1.35rem"
  button-plain:
    backgroundColor: "transparent"
    textColor: "{colors.navy}"
    rounded: "{rounded.control}"
    padding: "0.95rem 1.35rem"
  button-active:
    backgroundColor: "{colors.ice}"
    textColor: "{colors.navy}"
  bar-button:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.ice}"
    rounded: "{rounded.nav-button}"
    padding: "0.5rem 0.9rem"
  install-command:
    backgroundColor: "{colors.ice}"
    textColor: "{colors.navy}"
    rounded: "{rounded.control}"
    typography: "{typography.mono}"
  free-tag:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.ice}"
    rounded: "{rounded.tag}"
    padding: "0.4rem 0.65rem 0.32rem"
  freezer-label:
    backgroundColor: "{colors.label-white}"
    textColor: "{colors.navy}"
    padding: "1.6rem 1.5rem 1.4rem"
  code-panel:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.code-ink}"
    rounded: "{rounded.panel}"
    typography: "{typography.mono}"
  revert-counter:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.frost}"
    rounded: "{rounded.tag}"
  revert-counter-thawing:
    backgroundColor: "{colors.thaw}"
    textColor: "{colors.navy}"
  revert-toast:
    backgroundColor: "{colors.thaw}"
    textColor: "{colors.navy}"
    rounded: "{rounded.control}"
    padding: "0.85rem 1.2rem"
---

# Design System: Scamfreezer

## Overview

**Creative North Star: "Cold Storage"**

The page is a freezer. The whole field is frost blue under a fine crystalline speckle, ink is deep cold navy, and objects sit in it the way things sit in a chest freezer: ice-white panels, a tray holding a fictional bank screen, and clean adhesive freezer labels stuck on at a slight angle with handwritten contents and the exact second the page froze. Nothing moves after load. The one thing allowed to happen is the thaw: when someone edits the page, it flashes orange for a moment and the frozen content snaps back.

Density is measured and roomy. Content runs in stacked "courses", each opened by a heavy solid navy rule and a condensed uppercase headline, with generous vertical rest between them. The end of the page drops onto the freezer floor: navy owns the close and the footer, and the palette inverts to frost type on navy.

The system refuses the cream-paper editorial essay and the dark neon hacker terminal. Brushed-steel rules and tape strips were tried and struck in review; rules are solid navy and labels are clean.

**Key Characteristics:**
- Frost-blue field with navy ink; ice white for objects that sit on the field.
- Condensed industrial grotesk (Big Shoulders Display) for every headline, always uppercase.
- Freezer labels as the signature object: white, rotated 2 to 2.4 degrees, marker handwriting, soft lifted shadow.
- One reserved warm color, thaw orange, that only appears when an edit is reverted.
- A frozen DOM: after load, nothing in a text node ever changes.

## Colors

A cold, nearly monochrome blue palette (navy, frost, ice) with a single hot accent that is kept in reserve.

### Primary
- **Cold Storage Navy** (navy): all primary ink, every rule, primary buttons, code panels, the close section and footer ground. The page's only strong color at rest.

### Secondary
- **Thaw Orange** (thaw): the live revert moment and nothing else. The inset page flash, the revert toast, and the counter's lit state while `html.is-thawing` is set.

### Neutral
- **Frost Field** (frost): the page background, and the primary-button fill and headline color on navy.
- **Light Frost** (frost-2): translucent top bar, copy-button well, the bank tray base, scrollbar track.
- **Ice** (ice): inline code chips, the install command field, button text on navy, selection text, active-press fill.
- **Label White** (label-white): freezer labels and the limits hang tag only. Whiter than ice so labels read as stuck-on paper.
- **Deep Frost Ink** (navy-2): secondary text on frost (about 6.6:1): ledes, nav links, notes, label sub-lines.
- **Steel** (steel): the `$` prompt and scrollbar thumb. Decorative only; never body text.
- **Rule Haze** (rule): the hairline under the sticky top bar.
- **Code Ink** (code-ink): default text inside navy code panels. Syntax: keywords `#8fd0ff`, strings `#b9f0cf`, comments `#8aa3b8`.

### Object colors (fictional bank only)
- **Bank Green** (bank-green) and **Credit Green** (bank-in), with gold mark `#d9b56a` and flagged-row cream `#fff7df`: belong to the Meridian Federal object inside the tray. They are the object's own branding, never the site's.

### Named Rules
**The Thaw Reserve Rule.** Thaw orange (#ff5b1f) is reserved for the live revert moment. It never appears at rest: no orange buttons, links, highlights, icons or decoration. If a screen shows orange without someone having just edited it, something is wrong.

**The Cold Ink Rule.** At rest the page is navy on frost/ice and frost/ice on navy. Any other hue on the site belongs to an object (the fictional bank, syntax highlighting), not to the site's own chrome.

## Typography

**Display Font:** Big Shoulders Display (with Archivo, system-ui)
**Body Font:** Archivo (with system-ui, -apple-system, Segoe UI)
**Label Font:** Permanent Marker (with Marker Felt), freezer labels only
**Mono Font:** JetBrains Mono (with ui-monospace, SF Mono, Menlo), code only

**Character:** A tall, heavy, condensed industrial grotesk stenciled across the top of every section, over a plain workhorse sans that does all the reading. Marker handwriting is what a person scrawls on a freezer label.

### Hierarchy
- **Display** (900, clamp(3.1rem, 7.4vw, 6rem), 0.9, uppercase, balanced): the hero headline only. The close headline (clamp(2.6rem, 6.4vw, 5.2rem), 0.92, max 14ch) is its sibling on navy.
- **Headline** (900, clamp(2.2rem, 4.6vw, 3.6rem), 0.95, uppercase): course titles.
- **Title** (900, 1.45rem, 0.04em, uppercase): the wordmark (0.06em) and hang-tag titles.
- **Lede** (400, clamp(1.1rem, 1.5vw, 1.25rem), 1.55, navy-2, max 40em): hero and course ledes (course ledes at 1.1rem).
- **Body** (400, 1.0625rem, 1.6): running text; long passages capped near 38em.
- **Label** (700, 0.82rem, 0.08em, uppercase): data captions inside objects, such as the "Edits reverted" row on the freezer label.
- **Marker** (400, clamp(2.4rem, 3.6vw, 3rem), 1.1, tabular numerals): the handwritten freeze time; contents lines at 1.05rem.
- **Mono** (400, 0.88rem, 1.7): code panels; inline `code` at 0.9em.

### Named Rules
**The Marker Stays On The Label Rule.** Permanent Marker appears only on freezer labels. Never in headlines, buttons, or body copy.

**The Uppercase Display Rule.** Big Shoulders Display is always weight 800 to 900 and, in headlines, always uppercase with tight leading (0.9 to 0.95).

## Layout

Single column of courses inside a 1200px container (`wide`) with fluid side padding (`pad`). Each course ends with `course` bottom spacing. A course head is a two-column grid (title left, lede right, gap 1rem by 3rem) under a 3px solid navy top rule with 1.2rem above the title. The hero is a two-column grid: copy left, freezer label in a 16 to 21rem column right.

The top bar is sticky, translucent light frost with a 10px backdrop blur and a hairline rule. Scroll padding is 5rem so anchors clear it.

Breakpoints: at 900px every two-column grid collapses to one and the label shrinks to max 24rem at 1.4 degrees. At 640px the bar nav hides (the GitHub button stays), hero actions stack full-width, the bank nav hides and ledger rows re-flow into two lines, and code panels wrap.

**The Freezer Floor Rule.** The page ends on navy. The close section and footer are full-bleed navy; everything above sits on frost.

## Elevation & Depth

Hybrid. The field is flat, and depth belongs to objects sitting in the freezer: labels, the bank tray and code panels lift off the frost with soft, navy-tinted, negatively spread shadows. Nothing uses hard offset shadows. The page background adds a faint ice glow from the top (radial gradient) and a fixed fractal-noise frost speckle blended with `screen`.

### Shadow Vocabulary
- **Stuck label** (`box-shadow: 0 1px 1px rgba(12,39,64,0.12), 0 18px 30px -16px rgba(12,39,64,0.45)`): freezer labels and the hang tag.
- **Code panel** (`box-shadow: 0 24px 50px -30px rgba(12,39,64,0.8)`): navy snippet and figure panels.
- **Tray** (inset top highlight, inset bottom shade, `0 30px 60px -36px rgba(12,39,64,0.55)`): the frosted tray holding the fictional bank.
- **Primary lift** (`box-shadow: 0 10px 24px -12px rgba(12,39,64,0.7)`): navy primary button; deepens on hover.
- **Lit counter** (inset 1px frost ring plus `0 0 14px rgba(143,208,255,0.45)` glow, frost text-shadow): the revert counter at rest; it turns thaw orange during the revert moment.

### Named Rules
**The Objects Float, The Field Doesn't Rule.** Only things placed in the freezer (labels, tray, code panels, primary buttons) cast shadows. Sections, rules and text never do.

## Shapes

Restrained rectangles with small radii, rising with object size: 3px tags and the counter, 4px inline code and kbd, 6px top-bar button, 8px buttons and the install field, 12px code panels, 14px bank tray. Freezer labels and the hang tag are square-cornered paper. Rotation is a shape trait: labels tilt 2 to 2.4 degrees (the closing label -2 degrees), the hang tag -0.6 degrees, and nothing else rotates. Rules are solid navy: 3px over course heads, 2px around the label's count row and on button and field borders. The hang tag carries a punched round hole showing frost through it.

## Components

### Buttons
Solid, chunky and plainly clickable.
- **Shape:** gently rounded (8px) with a 2px navy border.
- **Primary:** navy fill, ice text, 700 weight at 1.02rem, padding 0.95rem by 1.35rem, GitHub mark leading, soft navy lift shadow.
- **Hover / Focus:** primary rises 1px and its shadow deepens; plain gets a 6% navy wash. Focus is a 3px navy outline at 3px offset (frost on navy sections).
- **Active:** every button presses flat to ice fill with navy text.
- **Plain:** transparent with navy border and text. On navy the primary inverts to frost fill and the plain button uses an ice border at 55%.

### Install command
An ice field with a 2px navy border and 8px radius holding a mono command with a steel `$` prompt, joined to a square copy well in light frost. Copy success is shown by setting `data-copied` on `<html>` (attributes inside the frozen body get reverted): the well turns navy and the icon swaps to a check. No text changes.

### Freezer label (signature)
Label-white paper, square corners, rotated about 2.4 degrees, stuck-label shadow, and a 700ms "stick" entrance that settles it from a slight lift. Contents: a widely tracked display head ("FROZEN", 0.32em), the freeze time in marker, a marker contents line, a count row between 2px navy rules, and a short instruction with keycap-style kbd (1px border, 3px bottom). The counter number is rendered by CSS `counter()` from `--reverts` on `<html>`.

### Revert moment (signature)
When an edit is reverted, `html.is-thawing` is set for 2.4s: the page gets a 1100ms inset thaw-orange flash (10px ring plus 120px inner glow fading out), a thaw-orange toast rises from the bottom center with "Edit reverted. This page is still frozen." (generated from `html::after`), and the counter turns thaw orange instantly.

### Code panel
Navy, 12px radius, code-ink mono text, a frost header strip or caption divided by a 16% frost hairline, and the code-panel shadow.

### Hang tag
A label-white card rotated -0.6 degrees with a navy title strip in uppercase display type and a punched hole. Used for the honest limits statement.

### Navigation
Sticky top bar: display wordmark left; Archivo 500 links in navy-2 that turn navy with a 2px underline at 5px offset on hover; a compact navy GitHub button (6px radius) on the right. Footer links are ice underlined text on navy.

## Do's and Don'ts

### Do:
- **Do** keep thaw orange (#ff5b1f) for the live revert moment only, triggered by `html.is-thawing`.
- **Do** keep all post-load state on `<html>` (classes, CSS custom properties rendered with `counter()` or generated content) including attribute flags like `data-copied`. The body is frozen at load, attributes included.
- **Do** finish all DOM setup before `freeze()` runs.
- **Do** open every section with a 3px solid navy rule and an uppercase condensed headline.
- **Do** put handwriting only on freezer labels, rotated a couple of degrees with the stuck-label shadow.
- **Do** use navy-2 (#24445f) for secondary text on frost; it holds about 6.6:1.
- **Do** end the page on navy.

### Don't:
- **Don't** write to a text node or add or remove children after load. The freeze will revert it, and the revert will fire the thaw flash.
- **Don't** show thaw orange at rest: no orange buttons, links, accents or decoration.
- **Don't** use brushed-steel or gradient rules, or tape strips on labels. Rules are solid navy; labels are clean adhesive paper.
- **Don't** use steel (#7d97ac) for readable text.
- **Don't** use a real bank's name, colors or logo for the demo object; the green-and-gold Meridian Federal palette stays inside the bank tray.
- **Don't** drift toward cream-paper editorial or dark neon terminal styling.
