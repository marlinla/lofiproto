# Media Player Deck — Builder Project

This is the source project used to generate `Media_Player_Application_Redesigned.pptx`.
It's a Node.js script (using `pptxgenjs`) that builds the entire deck programmatically —
every slide, card, icon, and color is defined in code, so you can tweak text, colors,
or layout and regenerate the file instead of hand-editing PowerPoint.

## Files

- `build.js` — the full deck definition (11 slides, colors, layout, speaker notes). This is
  the file you'll edit to change content or design.
- `icons.js` — small helper that renders a react-icons (Font Awesome) icon to a base64 PNG
  so it can be dropped into a slide with `slide.addImage()`.
- `package.json` — dependency list.
- `CHANGELOG.md` — detailed notes on every design change made vs. the original deck, with
  exact coordinates/colors/icon names for reproducing each one by hand if you ever need to.

## Setup

Requires Node.js (v18+ recommended).

```bash
npm install --global pptxgenjs react react-dom react-icons sharp
```

(Or `npm install` from this folder if you'd rather use local `node_modules` — just remove
the `--global` step and make sure `require()` can resolve the packages, e.g. by running
`npm install` in this directory instead.)

## Build

```bash
node build.js
```

This writes `Media_Player_Redesigned.pptx` into the same folder.

**Important:** pptxgenjs writes an uncompressed zip with empty directory stubs, which
bloats the file. After building, recompress it (this script from the PowerPoint skill
does it safely):

```bash
python rezip.py Media_Player_Redesigned.pptx
```

If you don't have `rezip.py` handy, the file will still open fine in PowerPoint — it'll
just be a few hundred KB larger than necessary.

## Making changes

Everything is in `build.js`, organized top-to-bottom in the order slides appear:

- **Palette / fonts**: top of the file (`BG`, `CARD`, `TEAL`, `TEAL_LIGHT`, `MUTED`, `FONT_HEAD`, `FONT_BODY`).
- **Icon list**: the `iconSpecs` object — add a new key + react-icons component here, then
  reference it as `I.yourkey_teal` (or `_white` / `_dark`) anywhere in a slide.
- **Each slide** is a `{ ... }` block with a comment header like
  `// SLIDE 5 — STAKEHOLDERS`. Edit text strings, positions (`x`/`y`/`w`/`h`, in inches),
  or `s.addNotes(...)` (speaker notes) directly.

After editing, just re-run `node build.js` and re-open the `.pptx`.
