# Redesign Changelog — Media Player Application Walkthrough

Original: `EECS_3461_Walkthrough_Presentation.pptx` (14 slides)
Rebuilt: `Media_Player_Application_Redesigned.pptx` (11 slides)

Built with **pptxgenjs** (Node.js), icons from **react-icons/fa** (Font Awesome), rasterized via `sharp`. Layout: `LAYOUT_16x9` (10" × 5.625").

## Global system (applies to every slide)

| Element | Spec | Why |
|---|---|---|
| Background | `#141414` (near-black charcoal) on every slide | Matches the original deck's dark theme; commits fully to dark for a premium, consistent feel instead of mixing dark/light |
| Card fill | `#1F2223` (rounded rectangles, `rectRadius: 0.08`) | Separates content blocks without using accent-stripe borders |
| Icon circle fill | `#0F3A36` (dark teal) behind every icon | Keeps icons legible on the dark background with brand-consistent contrast |
| Primary accent | `#14B8A6` (teal) | Ties to the deck's existing teal accent (the "active sort tab highlighted in teal" from the original Feedback slide) — extended into a full palette instead of a one-off mention |
| Secondary accent | `#5EEAD4` (light teal) | Subheads, links, kicker labels |
| Body text | `#A9B1B8` muted grey | Readable on dark without competing with headlines |
| Fonts | Calibri (headers bold, body regular) | Safe font — renders identically in PowerPoint and in QA preview, no overflow surprises |
| Recurring motif | 7-bar "waveform" glyph (teal rounded bars of varying height) | One consistent, content-informed visual element (audio) repeated on the title, section-divider, and closing slides — replaces the generic "no motif" look of the original |
| Page tag | Small `01 — Section Name` footer, bottom-left, `#72797F` | Helps pacing/navigation without a footer bar spanning the slide edge |

**To reproduce the waveform motif:** draw 7 `ROUNDED_RECTANGLE` shapes side by side, width 0.05", gap 0.045", heights following a symmetric curve (e.g. `[0.14, 0.26, 0.4, 0.55, 0.4, 0.26, 0.14]` inches), fill `#14B8A6`, no line.

---

## Slide-by-slide changes

### Slide 1 — Title
**Before:** Plain centered title + subtitle + names on dark background, no visual element.
**After:** Left-aligned title block, waveform glyph top-left, "EECS 3461" as a small kicker tag, team names moved to a single muted line at the bottom.
**Reproduce:** Title "Media Player Application" at 40pt bold white (`x:0.5, y:1.9`); subtitle 18pt `#5EEAD4`; waveform at `x:0.55, y:0.6`.

### Slide 2 — Section Divider (new)
**Before:** "Problem Overview" was its own slide but plain black with only centered white text.
**After:** Added a "SECTION 01" kicker and a larger, centered waveform glyph to make it read as a deliberate transition/pacing break rather than an empty slide.
**Reproduce:** Centered text block; waveform at `x:4.55, y:2.15` with taller bar heights (`[0.18, 0.34, 0.52, 0.7, 0.52, 0.34, 0.18]`) for more visual weight on a divider.

### Slide 3 — The Problem
**Before:** One slide, five bullet points of prose (intro paragraph + 3 nested sub-bullets for "too narrow / too complex / too involved").
**After:** One short intro line + a 3-card horizontal comparison, each card = icon + label + one-sentence description + app examples in italics.
**Reproduce:** 3 `ROUNDED_RECTANGLE` cards, each 2.83" wide, 0.2" gap, starting `x:0.5, y:1.85`, height 3.15". Icons: `FaFilter` (Too Narrow), `FaLayerGroup` (Too Complex), `FaSyncAlt` (Too Involved), each in a 0.7" teal-tinted circle centered at the top of its card.
**What moved to speaker notes:** the full explanatory sentences for each category and the complete app-name lists.

### Slide 4 — What Our System Solves
**Before:** Two dense bullet blocks (ownership statement + 8-line feature list) stacked vertically.
**After:** Two-column split — left is a highlighted teal card with the ownership statement as a headline; right is 5 icon + title + one-line-description rows (condensed from ~10 raw feature bullets to 5 grouped features).
**Reproduce:** Left card `x:0.5, y:1.35, w:3.6, h:3.65`, fill `#0F3A36`. Right column rows start `x:4.35, y:1.35`, each row height 0.72". Icons: `FaSortAmountDown`, `FaPlay`, `FaStepForward`, `FaMoon`, `FaBookmark`.
**What moved to speaker notes:** full itemized list (file formats supported, exact sort fields, exact skip durations, all playback modes).

### Slide 5 — Stakeholders & User Groups
**Before:** **Three separate slides**, each a full paragraph per stakeholder group (Primary / Secondary / Tertiary), ~350 words total across 3 slides.
**After:** **Consolidated into one slide** — a 3-tier diagram (Primary/Secondary/Tertiary labels down the left) with each stakeholder as an icon + name chip. This is the single biggest slide-count reduction (3 slides → 1).
**Reproduce:** Tier label at `x:0.5`, chips start at `x:2.15`, chip size 2.35" × 0.85", 0.2" gap. Icons: `FaHeadphones` (Consumers), `FaMicrophone` (Creators), `FaUsers` (General Public), `FaCode` (Developers), `FaBullhorn` (Advertisers), `FaUniversalAccess` (Accessibility Advocates), `FaMobileAlt` (Device/OS Makers).
**What moved to speaker notes:** the full rationale sentence for every one of the 7 stakeholder groups (why each group matters, their relationship to the app).

### Slide 6 — Core Tasks
**Before:** One extremely dense slide — 4 tasks (T1–T4), each with 5–7 lines of step-by-step text, effectively a full paragraph per task in a single small font.
**After:** Horizontal 4-step flow, one card per task, icon + title + 3 short condensed action phrases (not full sentences), with a directional arrow between cards to reinforce sequence.
**Reproduce:** 4 cards, 2.15" wide, 0.18" gap, starting `x:0.5, y:1.35`, height 3.6". Icons: `FaFolderPlus` (T1), `FaPlay` (T2), `FaStepForward` (T3), `FaMoon` (T4). Small `FaArrowRight` icon (0.14") placed in the gap between adjacent cards.
**What moved to speaker notes:** the full original step-by-step instructions for all 4 tasks verbatim.

### Slide 7 — Conceptual Model & Metaphors
**Before:** Three stacked bullet lists (Core Entities / Relationships / Metaphors) — a structural/relational model described entirely in prose, no diagram.
**After:** An actual flow diagram — 4 boxes (Library → Playlist → Queue → Now Playing) connected by arrows, with a Bookmarks callout below, plus a condensed 2×2 icon grid for the 4 metaphors underneath.
**Reproduce:** Boxes 1.25" wide, 0.35" gap, `y:1.55`, height 0.85"; connect with `FaArrowRight` (0.18") centered in each gap. Icons: `FaFolder` (Library), `FaListUl` (Playlist), `FaStream` (Queue), `FaPlayCircle` (Now Playing), `FaBookmark` (Bookmarks callout). Metaphor icons below: `FaCompactDisc`, `FaFolder`, `FaBookmark`, `FaClock`, arranged in a 2-column × 2-row grid starting `y:3.95`.
**What moved to speaker notes:** the explicit relationship sentences (e.g. "Library contains Playlists + loose tracks").

### Slide 8 — Design Principles
**Before:** **Two separate slides**, each a bullet list (Internal/External Consistency on one slide; Feedback/Constraints on the next) — same layout repeated twice in a row, which the original critique specifically flagged as a pacing problem.
**After:** **Consolidated into one slide**, a 2×2 grid of principle cards, each with an icon, bold title, and a single condensed sentence.
**Reproduce:** 4 cards, 4.35" × 1.75", 0.2" gaps, grid starting `x:0.5, y:1.3`. Icons: `FaBalanceScale` (Internal Consistency), `FaExternalLinkAlt` (External Consistency), `FaCommentDots` (Feedback), `FaLock` (Constraints).
**What moved to speaker notes:** all of the detailed original bullet examples (e.g. every individual feedback mechanism and every individual constraint).

### Slide 9 — Low-Fidelity Prototype
**Before:** Slide title + a bare "Figma Link" text line, nothing else.
**After:** A dedicated callout card with a centered Figma icon, a short framing sentence, and the link — gives the moment its own visual weight instead of trailing off as plain text.
**Reproduce:** Card `x:0.5, y:1.7, w:9, h:2.9`; icon circle centered at `x:4.55, y:2.0`, `FaFigma` icon.

### Slide 10 — Questionnaire
**Before:** Same bare-link treatment as Slide 9 (Google Forms Link with no visual support).
**After:** Same callout-card treatment as Slide 9 for visual consistency, using `FaClipboardList`.

### Slide 11 — Closing (new)
**Before:** The original deck ended on a completely blank slide (Slide 14 had no content at all).
**After:** Replaced the blank slide with an intentional "Thank You" closer using the waveform motif, so the deck ends on a designed beat instead of trailing into nothing.

---

## Net structural changes

- **14 slides → 11 slides.** Reduction driven entirely by consolidation, not by cutting content:
  - 3 Stakeholder slides → 1 diagram slide
  - 2 Design Principle slides → 1 grid slide
  - 1 blank trailing slide → replaced with a real closing slide
- **Every slide now has a non-text visual element** (icon, diagram, or card layout) — the original had zero diagrams and two fully blank/near-blank slides.
- **All step-by-step detail preserved**, just relocated to speaker notes (`Notes` pane in PowerPoint) rather than deleted — open View → Notes in PowerPoint to see the full original wording for anything condensed on-slide.

## Files

- `Media_Player_Application_Redesigned.pptx` — the rebuilt deck
- This changelog
