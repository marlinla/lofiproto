const fs = require("fs");
const path = require("path");
const pptxgen = require("pptxgenjs");
const { iconToBase64Png } = require("./icons.js");
const fa = require("react-icons/fa");

// ---------- PALETTE ----------
const BG = "141414";        // near-black charcoal background (matches original dark deck)
const CARD = "1F2223";      // slightly lighter charcoal for cards
const CARD2 = "23272A";     // alt card tone
const TEAL = "14B8A6";      // primary accent
const TEAL_LIGHT = "5EEAD4";// secondary accent / subheads
const WHITE = "FFFFFF";
const MUTED = "A9B1B8";     // body text on dark bg
const MUTED_DARK = "72797F";// captions / small labels

const FONT_HEAD = "Calibri";
const FONT_BODY = "Calibri";

async function main() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9"; // 10 x 5.625 in
  pres.author = "Team Anything";
  pres.title = "Media Player Application - Low-Fidelity Prototype Walkthrough";

  // ---------- PRE-RENDER ICONS ----------
  const I = {};
  const iconSpecs = {
    music: fa.FaMusic,
    headphones: fa.FaHeadphones,
    mic: fa.FaMicrophone,
    users: fa.FaUsers,
    code: fa.FaCode,
    bullhorn: fa.FaBullhorn,
    access: fa.FaUniversalAccess,
    mobile: fa.FaMobileAlt,
    filter: fa.FaFilter,
    layers: fa.FaLayerGroup,
    sync: fa.FaSyncAlt,
    sort: fa.FaSortAmountDown,
    play: fa.FaPlay,
    step: fa.FaStepForward,
    moon: fa.FaMoon,
    bookmark: fa.FaBookmark,
    folderPlus: fa.FaFolderPlus,
    list: fa.FaListUl,
    playCircle: fa.FaPlayCircle,
    disc: fa.FaCompactDisc,
    folder: fa.FaFolder,
    clock: fa.FaClock,
    scale: fa.FaBalanceScale,
    external: fa.FaExternalLinkAlt,
    comment: fa.FaCommentDots,
    lock: fa.FaLock,
    figma: fa.FaFigma,
    clipboard: fa.FaClipboardList,
    arrowRight: fa.FaArrowRight,
    stream: fa.FaStream,
  };
  for (const [key, comp] of Object.entries(iconSpecs)) {
    I[key + "_teal"] = await iconToBase64Png(comp, "#14B8A6", 256);
    I[key + "_white"] = await iconToBase64Png(comp, "#FFFFFF", 256);
    I[key + "_dark"] = await iconToBase64Png(comp, "#141414", 256);
  }

  // ---------- HELPERS ----------

  // Small audio-waveform glyph used as the recurring visual motif across the deck.
  function addWaveform(slide, x, y, opts = {}) {
    const heights = opts.heights || [0.14, 0.26, 0.4, 0.55, 0.4, 0.26, 0.14];
    const barW = opts.barW || 0.05;
    const gap = opts.gap || 0.045;
    const color = opts.color || TEAL;
    const maxH = Math.max(...heights);
    heights.forEach((h, i) => {
      slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
        x: x + i * (barW + gap),
        y: y + (maxH - h) / 2,
        w: barW,
        h: h,
        rectRadius: barW / 2,
        fill: { color },
        line: { type: "none" },
      });
    });
  }

  function pageTag(slide, num, label) {
    slide.addText(`${String(num).padStart(2, "0")}  \u2014  ${label}`, {
      x: 0.5, y: 5.32, w: 9, h: 0.25, fontFace: FONT_BODY, fontSize: 9,
      color: MUTED_DARK, align: "left", margin: 0,
    });
  }

  function slideTitle(slide, kicker, title) {
    if (kicker) {
      slide.addText(kicker.toUpperCase(), {
        x: 0.5, y: 0.35, w: 8, h: 0.3, fontFace: FONT_BODY, fontSize: 12,
        color: TEAL, bold: true, charSpacing: 2, margin: 0,
      });
    }
    slide.addText(title, {
      x: 0.5, y: kicker ? 0.62 : 0.4, w: 9, h: 0.6, fontFace: FONT_HEAD,
      fontSize: 30, bold: true, color: WHITE, margin: 0,
    });
  }

  function baseSlide() {
    const s = pres.addSlide();
    s.background = { color: BG };
    return s;
  }

  // ============================================================
  // SLIDE 1 — TITLE
  // ============================================================
  {
    const s = baseSlide();
    addWaveform(s, 0.55, 0.6, { color: TEAL });
    s.addText("EECS 3461", {
      x: 0.5, y: 1.55, w: 4, h: 0.3, fontFace: FONT_BODY, fontSize: 12,
      color: MUTED_DARK, bold: true, charSpacing: 2, margin: 0,
    });
    s.addText("Media Player Application", {
      x: 0.5, y: 1.9, w: 9, h: 1.1, fontFace: FONT_HEAD, fontSize: 40,
      bold: true, color: WHITE, margin: 0,
    });
    s.addText("Low-Fidelity Prototype Walkthrough", {
      x: 0.5, y: 2.85, w: 9, h: 0.5, fontFace: FONT_BODY, fontSize: 18,
      color: TEAL_LIGHT, margin: 0,
    });
    s.addText("Team Anything", {
      x: 0.5, y: 4.55, w: 6, h: 0.3, fontFace: FONT_BODY, fontSize: 13,
      bold: true, color: WHITE, margin: 0,
    });
    s.addText("Navneet Hunjan   \u00b7   Sanjana Bhaskar   \u00b7   Alexa Adams   \u00b7   Marlin Lachance", {
      x: 0.5, y: 4.85, w: 8.5, h: 0.3, fontFace: FONT_BODY, fontSize: 11,
      color: MUTED, margin: 0,
    });
    s.addNotes(
      "Title slide. Introduce the team and frame the walkthrough as a low-fidelity prototype " +
      "review for a unified music / podcast / audiobook player."
    );
  }

  // ============================================================
  // SLIDE 2 — SECTION DIVIDER: PROBLEM OVERVIEW
  // ============================================================
  {
    const s = baseSlide();
    addWaveform(s, 4.55, 2.15, { color: TEAL, heights: [0.18, 0.34, 0.52, 0.7, 0.52, 0.34, 0.18] });
    s.addText("SECTION 01", {
      x: 0, y: 3.0, w: 10, h: 0.3, fontFace: FONT_BODY, fontSize: 12,
      color: TEAL, bold: true, charSpacing: 3, align: "center", margin: 0,
    });
    s.addText("Problem Overview", {
      x: 0, y: 3.35, w: 10, h: 0.7, fontFace: FONT_HEAD, fontSize: 32,
      bold: true, color: WHITE, align: "center", margin: 0,
    });
    pageTag(s, 2, "Problem Overview");
    s.addNotes("Section divider. Transition from intro into the problem statement and stakeholder analysis.");
  }

  // ============================================================
  // SLIDE 3 — THE PROBLEM (3-column comparison)
  // ============================================================
  {
    const s = baseSlide();
    slideTitle(s, "The Problem", "One player, three formats, no ownership");
    s.addText(
      "Music, podcasts, and audiobooks each live in a different app \u2014 and none of them let " +
      "users truly own and control their content.",
      { x: 0.5, y: 1.15, w: 9, h: 0.5, fontFace: FONT_BODY, fontSize: 13, color: MUTED, margin: 0 }
    );

    const cards = [
      { icon: "filter", label: "Too Narrow", desc: "Single-format only \u2014 music or audiobooks, never both.", apps: "Apple Music \u00b7 Audible" },
      { icon: "layers", label: "Too Complex", desc: "Over-featured, cluttered interfaces.", apps: "SoundCloud \u00b7 Spotify" },
      { icon: "sync", label: "Too Involved", desc: "Subscription-based access, algorithmic content pushed on you.", apps: "Audible \u00b7 Apple Music" },
    ];
    const cardW = 2.83, gap = 0.2, startX = 0.5, cardY = 1.85, cardH = 3.15;
    cards.forEach((c, i) => {
      const x = startX + i * (cardW + gap);
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
        x, y: cardY, w: cardW, h: cardH, rectRadius: 0.08,
        fill: { color: CARD }, line: { type: "none" },
        shadow: { type: "outer", color: "000000", blur: 8, offset: 3, angle: 90, opacity: 0.3 },
      });
      s.addShape(pres.shapes.OVAL, {
        x: x + cardW / 2 - 0.35, y: cardY + 0.35, w: 0.7, h: 0.7,
        fill: { color: "0F3A36" }, line: { type: "none" },
      });
      s.addImage({ data: I[c.icon + "_teal"], x: x + cardW / 2 - 0.19, y: cardY + 0.51, w: 0.38, h: 0.38 });
      s.addText(c.label, {
        x: x + 0.15, y: cardY + 1.25, w: cardW - 0.3, h: 0.4, fontFace: FONT_HEAD,
        fontSize: 16, bold: true, color: WHITE, align: "center", margin: 0,
      });
      s.addText(c.desc, {
        x: x + 0.25, y: cardY + 1.7, w: cardW - 0.5, h: 1.0, fontFace: FONT_BODY,
        fontSize: 11, color: MUTED, align: "center", margin: 0, valign: "top",
      });
      s.addText(c.apps, {
        x: x + 0.15, y: cardY + cardH - 0.55, w: cardW - 0.3, h: 0.35, fontFace: FONT_BODY,
        fontSize: 10, italic: true, color: TEAL_LIGHT, align: "center", margin: 0,
      });
    });
    pageTag(s, 3, "The Problem");
    s.addNotes(
      "Our app helps users create, organize, and manage audio collections across songs, podcasts, " +
      "and audiobooks. This responds to the rising trend of low-tech, offline listening (MP3/CD/cassette/vinyl), " +
      "with an emphasis on ownership and control. Existing apps fall into three traps: too narrow " +
      "(single format, e.g. Apple Music or Audible), too complex (over-featured, cluttered, e.g. SoundCloud or Spotify), " +
      "or too involved (subscription-based temporary ownership and pushed/unwanted content, e.g. Audible, Apple Music, Spotify)."
    );
  }

  // ============================================================
  // SLIDE 4 — WHAT OUR SYSTEM SOLVES
  // ============================================================
  {
    const s = baseSlide();
    slideTitle(s, "The Solution", "What Our System Solves");

    // Left column - ownership statement
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: 0.5, y: 1.35, w: 3.6, h: 3.65, rectRadius: 0.08,
      fill: { color: "0F3A36" }, line: { type: "none" },
    });
    s.addImage({ data: I.headphones_teal, x: 0.85, y: 1.65, w: 0.5, h: 0.5 });
    s.addText("Users own everything they listen to.", {
      x: 0.85, y: 2.3, w: 2.9, h: 0.9, fontFace: FONT_HEAD, fontSize: 18,
      bold: true, color: WHITE, margin: 0,
    });
    s.addText(
      "Acquisition is independent of the interface \u2014 add or remove any audio file, and " +
      "classify it as an audiobook or track.",
      { x: 0.85, y: 3.25, w: 2.9, h: 1.5, fontFace: FONT_BODY, fontSize: 12, color: MUTED, margin: 0 }
    );

    // Right column - QoL icon rows
    const feats = [
      { icon: "sort", title: "Sort & Organize", desc: "By track, artist, album, date added or played" },
      { icon: "play", title: "Full Playback Control", desc: "Play, pause, skip, rewind, shuffle, loop" },
      { icon: "step", title: "Precise Skip", desc: "\u00b110s / 15s / 30s for podcasts & audiobooks" },
      { icon: "moon", title: "Sleep Timer", desc: "Preset or custom, ends on track/chapter" },
      { icon: "bookmark", title: "Bookmarks & Speed", desc: "Save timestamps, 0.5x\u20132x playback speed" },
    ];
    const rowY = 1.35, rowH = 0.72;
    feats.forEach((f, i) => {
      const y = rowY + i * rowH;
      s.addShape(pres.shapes.OVAL, {
        x: 4.35, y: y + 0.06, w: 0.5, h: 0.5, fill: { color: CARD }, line: { type: "none" },
      });
      s.addImage({ data: I[f.icon + "_teal"], x: 4.48, y: y + 0.19, w: 0.24, h: 0.24 });
      s.addText(f.title, {
        x: 5.0, y: y - 0.02, w: 4.4, h: 0.32, fontFace: FONT_HEAD, fontSize: 13,
        bold: true, color: WHITE, margin: 0,
      });
      s.addText(f.desc, {
        x: 5.0, y: y + 0.28, w: 4.4, h: 0.35, fontFace: FONT_BODY, fontSize: 10.5,
        color: MUTED, margin: 0,
      });
    });
    pageTag(s, 4, "What Our System Solves");
    s.addNotes(
      "Full feature list: add & remove audio files (MP3, AAC, etc.), identify files as audiobooks or tracks, " +
      "access podcasts via RSS feed URL with no recommendations or in-app browsing. Quality-of-life features: " +
      "sort by track/artist/album/release/date added/date played; playback play/pause/skip/rewind/shuffle/loop; " +
      "skip/rewind by 10/15/30s; sleep timer (custom or end-of-track/episode/chapter); bookmarks for audiobooks; " +
      "variable playback speed; queue & search bar."
    );
  }

  // ============================================================
  // SLIDE 5 — STAKEHOLDERS (single tiered diagram)
  // ============================================================
  {
    const s = baseSlide();
    slideTitle(s, "Who We Design For", "Stakeholders & User Groups");

    const tiers = [
      {
        label: "PRIMARY", y: 1.35, items: [
          { icon: "headphones", name: "Consumers" },
          { icon: "mic", name: "Creators" }]
      },
      {
        label: "SECONDARY", y: 2.55, items: [
          { icon: "users", name: "General Public" },
          { icon: "code", name: "Developers" }]
      },
      {
        label: "TERTIARY", y: 3.75, items: [
          { icon: "bullhorn", name: "Advertisers" },
          { icon: "access", name: "Accessibility Advocates" },
          { icon: "mobile", name: "Device / OS Makers" }]
      },
    ];

    tiers.forEach((tier) => {
      s.addText(tier.label, {
        x: 0.5, y: tier.y + 0.18, w: 1.5, h: 0.5, fontFace: FONT_BODY, fontSize: 12,
        bold: true, color: TEAL, charSpacing: 1.5, margin: 0, valign: "middle",
      });
      const chipW = 2.35, chipH = 0.85, gap = 0.2, startX = 2.15;
      tier.items.forEach((item, i) => {
        const x = startX + i * (chipW + gap);
        s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
          x, y: tier.y, w: chipW, h: chipH, rectRadius: 0.1,
          fill: { color: CARD }, line: { type: "none" },
        });
        s.addShape(pres.shapes.OVAL, {
          x: x + 0.18, y: tier.y + 0.18, w: 0.5, h: 0.5, fill: { color: "0F3A36" }, line: { type: "none" },
        });
        s.addImage({ data: I[item.icon + "_teal"], x: x + 0.31, y: tier.y + 0.31, w: 0.24, h: 0.24 });
        s.addText(item.name, {
          x: x + 0.78, y: tier.y, w: chipW - 0.9, h: chipH, fontFace: FONT_BODY, fontSize: 11.5,
          bold: true, color: WHITE, valign: "middle", margin: 0,
        });
      });
    });
    pageTag(s, 5, "Stakeholders & User Groups");
    s.addNotes(
      "Primary: Consumers stream all three media types and demand structured, user-friendly organization; " +
      "Creators (artists/musicians/authors/producers) publish content and help maintain the app's ecosystem. " +
      "Secondary: General public occasionally uses/reviews the app, shaping outside perception; Developers " +
      "maintain the app, so a clean design eases bug fixes and new features. Tertiary: Advertisers/sponsors " +
      "benefit from a large engaged base with no direct interaction; accessibility advocates/users with " +
      "disabilities rely on sleep timers, large text, and playback speed but aren't the primary target; " +
      "device/OS manufacturers host the app and require compliance but have no active development role."
    );
  }

  // ============================================================
  // SLIDE 6 — CORE TASKS (horizontal flow, 4 steps)
  // ============================================================
  {
    const s = baseSlide();
    slideTitle(s, "Walkthrough", "Core Tasks");

    const tasks = [
      { tag: "T1", icon: "folderPlus", title: "Add & Organize", steps: ["Tap \u201c+\u201d in Library", "Pick audio files", "Auto-sorted to Recently Added"] },
      { tag: "T2", icon: "play", title: "Control Playback", steps: ["Tap track to play", "Now Playing opens", "Play / skip / shuffle / loop"] },
      { tag: "T3", icon: "step", title: "Precise Navigation", steps: ["Open podcast / audiobook", "\u00b115s / 30s skip, chapters", "Add & jump to bookmarks"] },
      { tag: "T4", icon: "moon", title: "Sleep Timer", steps: ["Tap timer icon", "Pick preset or custom", "Auto-stops at zero"] },
    ];
    const colW = 2.15, gap = 0.18, startX = 0.5, topY = 1.35;
    tasks.forEach((t, i) => {
      const x = startX + i * (colW + gap);
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
        x, y: topY, w: colW, h: 3.6, rectRadius: 0.08,
        fill: { color: CARD }, line: { type: "none" },
      });
      s.addText(t.tag, {
        x: x + 0.15, y: topY + 0.12, w: 1, h: 0.3, fontFace: FONT_BODY, fontSize: 11,
        bold: true, color: TEAL, charSpacing: 1, margin: 0,
      });
      s.addShape(pres.shapes.OVAL, {
        x: x + colW / 2 - 0.32, y: topY + 0.45, w: 0.64, h: 0.64,
        fill: { color: "0F3A36" }, line: { type: "none" },
      });
      s.addImage({ data: I[t.icon + "_teal"], x: x + colW / 2 - 0.16, y: topY + 0.61, w: 0.32, h: 0.32 });
      s.addText(t.title, {
        x: x + 0.15, y: topY + 1.25, w: colW - 0.3, h: 0.55, fontFace: FONT_HEAD, fontSize: 14,
        bold: true, color: WHITE, align: "center", margin: 0,
      });
      const stepsText = t.steps.map((st, idx) => ({
        text: st, options: { bullet: true, breakLine: idx < t.steps.length - 1, color: MUTED, fontSize: 10 },
      }));
      s.addText(stepsText, {
        x: x + 0.2, y: topY + 1.85, w: colW - 0.4, h: 1.6, fontFace: FONT_BODY, valign: "top", margin: 0,
        lineSpacingMultiple: 1.25,
      });
      if (i < tasks.length - 1) {
        s.addImage({ data: I.arrowRight_teal, x: x + colW + 0.03, y: topY + 1.65, w: 0.14, h: 0.14 });
      }
    });
    pageTag(s, 6, "Core Tasks");
    s.addNotes(
      "T1 Add & Organize Audio Files: tap + in Library, file picker filtered to audio types " +
      "(.mp3/.aac/.wav/.flac/.m4a), select and confirm, files appear in Recently Added, optionally add to a playlist. " +
      "T2 Control Playback: tap any track, Now Playing opens automatically, play/pause, skip/rewind, " +
      "shuffle/loop toggle. T3 Precise Navigation: open podcast/audiobook, use \u00b115s/30s skip buttons without " +
      "scrubbing, navigate by chapter with progress, add/jump to bookmarks, cycle playback speed " +
      "(0.5x\u20132x). T4 Sleep Timer: tap timer icon during playback, choose 15/30/60 min, custom, or end of " +
      "track, countdown badge shown, playback auto-stops at zero."
    );
  }

  // ============================================================
  // SLIDE 7 — CONCEPTUAL MODEL & METAPHORS
  // ============================================================
  {
    const s = baseSlide();
    slideTitle(s, "How It's Structured", "Conceptual Model & Metaphors");

    // Flow diagram: Library -> Playlist -> Queue -> Now Playing, Bookmarks branching below
    const boxY = 1.55, boxH = 0.85, boxW = 1.25, gapX = 0.35, startX = 0.5;
    const nodes = [
      { key: "folder", label: "Library" },
      { key: "list", label: "Playlist" },
      { key: "stream", label: "Queue" },
      { key: "playCircle", label: "Now Playing" },
    ];
    nodes.forEach((n, i) => {
      const x = startX + i * (boxW + gapX);
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
        x, y: boxY, w: boxW, h: boxH, rectRadius: 0.08,
        fill: { color: CARD }, line: { type: "none" },
      });
      s.addImage({ data: I[n.key + "_teal"], x: x + boxW / 2 - 0.16, y: boxY + 0.12, w: 0.32, h: 0.32 });
      s.addText(n.label, {
        x: x, y: boxY + 0.5, w: boxW, h: 0.3, fontFace: FONT_BODY, fontSize: 10.5,
        bold: true, color: WHITE, align: "center", margin: 0,
      });
      if (i < nodes.length - 1) {
        s.addImage({ data: I.arrowRight_teal, x: x + boxW + 0.08, y: boxY + boxH / 2 - 0.08, w: 0.18, h: 0.18 });
      }
    });
    s.addImage({ data: I.bookmark_teal, x: startX + 0.55, y: boxY + boxH + 0.35, w: 0.22, h: 0.22 });
    s.addText("Bookmarks are stored within individual tracks", {
      x: startX + 0.9, y: boxY + boxH + 0.3, w: 3.2, h: 0.4, fontFace: FONT_BODY, fontSize: 10,
      italic: true, color: MUTED, margin: 0, valign: "middle",
    });

    // Metaphors list, right-aligned block below
    s.addText("METAPHORS & ANALOGIES", {
      x: 0.5, y: 3.55, w: 4, h: 0.3, fontFace: FONT_BODY, fontSize: 11,
      bold: true, color: TEAL, charSpacing: 1.5, margin: 0,
    });
    const metaphors = [
      { icon: "disc", text: "Now Playing bar mimics a physical CD/record player deck" },
      { icon: "folder", text: "Library = file cabinet; Playlists = labeled folders" },
      { icon: "bookmark", text: "Bookmarks work like physical bookmarks: place, return, remove" },
      { icon: "clock", text: "Sleep timer mirrors a familiar alarm-clock interaction" },
    ];
    const mY = 3.95, mRowH = 0.42;
    metaphors.forEach((m, i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const x = 0.5 + col * 4.6;
      const y = mY + row * mRowH;
      s.addImage({ data: I[m.icon + "_teal"], x, y: y + 0.03, w: 0.2, h: 0.2 });
      s.addText(m.text, {
        x: x + 0.32, y: y - 0.05, w: 4.15, h: 0.4, fontFace: FONT_BODY, fontSize: 9.5,
        color: MUTED, margin: 0, valign: "middle",
      });
    });
    pageTag(s, 7, "Conceptual Model & Metaphors");
    s.addNotes(
      "Core entities: Library (master collection of imported audio), Playlist (curated ordered subset), " +
      "Queue (live reorderable upcoming list), Now Playing (persistent active-track panel). Relationships: " +
      "Library contains playlists and loose tracks; a Playlist generates the Queue when played; the Queue " +
      "feeds Now Playing; Bookmarks are stored within individual tracks. Metaphors: physical CD/record " +
      "player for the Now Playing bar and fixed transport controls; file cabinet for Library/Playlists; " +
      "physical bookmark behavior for Bookmarks; alarm clock for the Sleep Timer interaction."
    );
  }

  // ============================================================
  // SLIDE 8 — DESIGN PRINCIPLES (2x2 grid)
  // ============================================================
  {
    const s = baseSlide();
    slideTitle(s, "Why It Works", "Design Principles");

    const principles = [
      { icon: "scale", title: "Internal Consistency", desc: "Same transport controls, icons, and sort layout across Music, Podcast, and Audiobook views." },
      { icon: "external", title: "External Consistency", desc: "Familiar conventions \u2014 centered Play/Pause, native file picker, standard \u00b115s/30s skip buttons." },
      { icon: "comment", title: "Feedback to Users", desc: "Row highlights, toast confirmations, live countdown badges, and a highlighted active sort tab." },
      { icon: "lock", title: "Constraints", desc: "Filtered file picker, disabled sleep timer when idle, confirm-to-delete, preset playback speeds." },
    ];
    const cardW = 4.35, cardH = 1.75, gapX = 0.2, gapY = 0.2, startX = 0.5, startY = 1.3;
    principles.forEach((p, i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const x = startX + col * (cardW + gapX);
      const y = startY + row * (cardH + gapY);
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
        x, y, w: cardW, h: cardH, rectRadius: 0.08,
        fill: { color: CARD }, line: { type: "none" },
      });
      s.addShape(pres.shapes.OVAL, {
        x: x + 0.25, y: y + 0.25, w: 0.55, h: 0.55, fill: { color: "0F3A36" }, line: { type: "none" },
      });
      s.addImage({ data: I[p.icon + "_teal"], x: x + 0.4, y: y + 0.4, w: 0.26, h: 0.26 });
      s.addText(p.title, {
        x: x + 0.95, y: y + 0.22, w: cardW - 1.15, h: 0.4, fontFace: FONT_HEAD, fontSize: 14,
        bold: true, color: WHITE, margin: 0, valign: "middle",
      });
      s.addText(p.desc, {
        x: x + 0.3, y: y + 0.95, w: cardW - 0.6, h: 0.7, fontFace: FONT_BODY, fontSize: 10.5,
        color: MUTED, margin: 0,
      });
    });
    pageTag(s, 8, "Design Principles");
    s.addNotes(
      "Internal consistency: identical transport control position/size/color across Music, Podcast, and " +
      "Audiobook views; sort options presented the same way in Library and inside Playlists. External " +
      "consistency: Play/Pause centered bottom like Spotify/Apple Music/Pocket Casts; native OS file picker; " +
      "\u00b115s/30s skip matches Pocket Casts/Overcast conventions. Feedback: row highlight on tap, Now Playing " +
      "bar appears instantly, bookmark icon fills with timestamp shown, toast on add-to-playlist, live sleep " +
      "timer countdown, active sort tab highlighted in teal. Constraints: file picker only shows audio types; " +
      "sleep timer disabled when nothing is playing; shuffle/loop combined into one control to avoid " +
      "contradictions; delete requires confirmation; playback speed limited to six presets rather than a " +
      "free slider."
    );
  }

  // ============================================================
  // SLIDE 9 — LOW FIDELITY PROTOTYPE
  // ============================================================
  {
    const s = baseSlide();
    addWaveform(s, 0.5, 0.5, { color: TEAL });
    slideTitle(s, "See It In Action", "Low-Fidelity Prototype");
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: 0.5, y: 1.7, w: 9, h: 2.9, rectRadius: 0.08,
      fill: { color: CARD }, line: { type: "none" },
    });
    s.addShape(pres.shapes.OVAL, {
      x: 4.55, y: 2.0, w: 0.9, h: 0.9, fill: { color: "0F3A36" }, line: { type: "none" },
    });
    s.addImage({ data: I.figma_teal, x: 4.78, y: 2.23, w: 0.44, h: 0.44 });
    s.addText("View the interactive prototype on Figma", {
      x: 0.5, y: 3.05, w: 9, h: 0.4, fontFace: FONT_HEAD, fontSize: 16,
      bold: true, color: WHITE, align: "center", margin: 0,
    });
    s.addText("Figma Link", {
      x: 0.5, y: 3.5, w: 9, h: 0.4, fontFace: FONT_BODY, fontSize: 13,
      color: TEAL_LIGHT, align: "center", margin: 0, hyperlink: { url: "https://figma.com" },
    });
    pageTag(s, 9, "Low-Fidelity Prototype");
    s.addNotes("Hand off to the Figma walkthrough; click through the core task flows shown on the previous slide.");
  }

  // ============================================================
  // SLIDE 10 — QUESTIONNAIRE
  // ============================================================
  {
    const s = baseSlide();
    addWaveform(s, 0.5, 0.5, { color: TEAL });
    slideTitle(s, "Tell Us What You Think", "Questionnaire");
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: 0.5, y: 1.7, w: 9, h: 2.9, rectRadius: 0.08,
      fill: { color: CARD }, line: { type: "none" },
    });
    s.addShape(pres.shapes.OVAL, {
      x: 4.55, y: 2.0, w: 0.9, h: 0.9, fill: { color: "0F3A36" }, line: { type: "none" },
    });
    s.addImage({ data: I.clipboard_teal, x: 4.78, y: 2.23, w: 0.44, h: 0.44 });
    s.addText("Share feedback on the prototype", {
      x: 0.5, y: 3.05, w: 9, h: 0.4, fontFace: FONT_HEAD, fontSize: 16,
      bold: true, color: WHITE, align: "center", margin: 0,
    });
    s.addText("Google Forms Link", {
      x: 0.5, y: 3.5, w: 9, h: 0.4, fontFace: FONT_BODY, fontSize: 13,
      color: TEAL_LIGHT, align: "center", margin: 0, hyperlink: { url: "https://forms.google.com" },
    });
    pageTag(s, 10, "Questionnaire");
    s.addNotes("Ask the audience to complete the questionnaire after viewing the prototype.");
  }

  // ============================================================
  // SLIDE 11 — CLOSING
  // ============================================================
  {
    const s = baseSlide();
    addWaveform(s, 4.55, 1.7, { color: TEAL, heights: [0.18, 0.34, 0.52, 0.7, 0.52, 0.34, 0.18] });
    s.addText("Thank You", {
      x: 0, y: 2.55, w: 10, h: 0.7, fontFace: FONT_HEAD, fontSize: 32,
      bold: true, color: WHITE, align: "center", margin: 0,
    });
    s.addText("Team Anything  \u2014  EECS 3461", {
      x: 0, y: 3.2, w: 10, h: 0.4, fontFace: FONT_BODY, fontSize: 13,
      color: MUTED, align: "center", margin: 0,
    });
    s.addNotes("Closing slide. Invite questions.");
  }

  const outDir = path.join(__dirname, "build");
  const outFile = path.join(outDir, "Media_Player_Redesigned.pptx");
  fs.mkdirSync(outDir, { recursive: true });
  await pres.writeFile({ fileName: outFile });
  console.log("done");
}

main().catch((e) => { console.error(e); process.exit(1); });
