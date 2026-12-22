# Arcadia Design System — Official Visual & UI Standard

**Version:** 1.0 (Official Approved Standard)  
**Brand:** io Tech Learning Center — *Explore · Create · Grow*  
**Universe:** *Legends of Arcadia* · *Knowledge is Magic*  
**Audience:** Children aged 8–12 (with comfortable readability for older students and classroom teachers)  
**Source of Truth:** Approved *Legends of Arcadia* 3D village & Classic JRPG Dialogue UI (`IO-Tech-Adventure-World`) and the approved *io Tech Academy* Fantasy RPG Learning Hub homepage (`io-tech-learning-hub`).

> This document is the official visual design standard for **all** applications connected to *Legends of Arcadia*, including **io Tech Academy**, **Adventurers Guild**, **Merchant's Shop**, **Creative Workshop / Forge**, **Forgotten Dungeon**, **Student Project Gallery (Creator's Hall)**, and all future educational platforms and course modules.

---

## 1. Art Direction & Visual Identity

The Arcadia visual identity combines three harmonious pillars:

- **Storybook Magical Academy (40%):** Deep midnight-navy study halls, burnished gold trim, warm amber lantern glow, leather-bound tomes, and ancient rune accents.
- **Cozy Handcrafted Village (40%):** Warm cream parchment surfaces, oak timber framing, approachable rounded corners, and welcoming mentor portraits.
- **Classic Fantasy RPG Adventure (20%):** Clear quest cards, crisp interactive states, readable HUD elements, and rewarding feedback without overwhelming visual clutter.

### Core Design Principles
1. **Learning First, Fantasy Frame:** Decorative gold borders, navy study backdrops, and parchment cards frame the experience, while questions, answers, instructions, reading passages, and code remain crystal-clear and distraction-free.
2. **One Unified World:** Students moving from *Arcadia Village* into *io Tech Academy*, a course lesson, the *Guild*, or *Forgotten Dungeon* must feel they are stepping inside a new room of the same world—never leaving the game for an unrelated white/light-blue website.
3. **Location Themes Without Fragmentation:** Every connected location shares the exact same typography, spacing, border grammar, button hierarchy, and readability guarantees while shifting its environmental accent tokens (`data-arcadia-theme="academy | guild | shop | workshop | dungeon | gallery"`).
4. **Zero-Dependency Classroom Reliability:** All design tokens, component stylesheets, SVG icons, and artwork are bundled locally with zero external font CDNs or third-party trackers.

---

## 2. Primary & Secondary Color Palettes

All runtime color values are centralized in [`design-system/arcadia-tokens.css`](./design-system/arcadia-tokens.css). Never hardcode raw hex values inside individual lessons or course apps.

### 2.1 Primary Surfaces (Dark Midnight Navy & Warm Parchment)

| Token | Hex / Value | Usage |
| --- | --- | --- |
| `--arc-navy-deep` | `#0e1628` | Outer page canvas gradient top/bottom |
| `--arc-navy-base` | `#15213a` | Primary dark workspace & hero surface |
| `--arc-navy-panel` | `#1c2c4c` | Top navigation bar, dark lesson panels, HUD bars |
| `--arc-navy-elevated` | `#253a63` | Hover/active dark controls, elevated navy containers |
| `--arc-parchment-top` | `#fcf5e1` | Upper gradient stop for quest cards, dialogs, lesson reading cards |
| `--arc-parchment-bot` | `#f0dfb9` | Lower gradient stop for parchment surfaces |
| `--arc-parchment-soft` | `#fff9ea` | Input fields, tables, brand logo pill, high-contrast option surfaces |

### 2.2 Decorative Borders & Trim (Burnished Gold & Oak Timber)

| Token | Hex / Value | Usage |
| --- | --- | --- |
| `--arc-gold` | `#e6b95c` | Primary border trim on navy panels, hero frame, buttons |
| `--arc-gold-bright` | `#ffe388` | Headings on navy, focus rings, icon highlights, golden accents |
| `--arc-gold-deep` | `#b88424` | Pressed borders, recessed metallic edges |
| `--arc-gold-line` | `rgba(230, 185, 92, 0.45)` | Subtle section dividers on dark navy |
| `--arc-oak-border` | `#6d4623` | Primary outer frame for parchment cards & dialogs |
| `--arc-oak-mid` | `#8b5c30` | Inner trim, subtle parchment dividers, secondary borders |

### 2.3 Text & Ink Hierarchy (WCAG AA / AAA Verified)

| Token | Hex | Intended Surface | Contrast Ratio |
| --- | --- | --- | --- |
| `--arc-ink-dark` | `#251b12` | Body text, questions, answers on Parchment (`#f0dfb9`–`#fcf5e1`) | `12.6:1` (AAA) |
| `--arc-ink-navy` | `#1d3154` | Card titles, headings, labels on Parchment | `10.1:1` (AAA) |
| `--arc-ink-muted` | `#5b452d` | Helper captions, secondary labels on Parchment | `6.4:1` (AA+) |
| `--arc-ink-light` | `#fdf6e3` | Body text & instructions on Dark Navy (`#15213a`–`#1c2c4c`) | `13.8:1` (AAA) |
| `--arc-ink-sky` | `#cfe6ff` | Secondary descriptions & subtitles on Dark Navy | `10.9:1` (AAA) |

### 2.4 Semantic & Discipline Accents

| Token | Hex | Background Tint | Role |
| --- | --- | --- | --- |
| `--arc-arcane-cyan` | `#68d8ff` | `rgba(104, 216, 255, 0.16)` | Selected state on dark, Return to Arcadia, arcane highlights |
| `--arc-arcane-blue` | `#2358a8` | `rgba(35, 88, 168, 0.14)` | Selected answer border on parchment, focus ring, Coding discipline |
| `--arc-emerald` | `#26784f` | `--arc-emerald-bg` (`#def6e8`) | Correct answer, completed lesson, Continue Learning CTA |
| `--arc-amber-ink` | `#7d4908` | `--arc-amber-bg` (`#fff1cf`) | Hints, warnings, attention items |
| `--arc-crimson` | `#b82b2b` | `--arc-crimson-bg` (`#fde7e7`) | Incorrect answer feedback, destructive actions, error banners |

### 2.5 Environmental Location Themes (`[data-arcadia-theme]`)

Set `data-arcadia-theme="..."` on `<html>` or any container to shift environmental ambience while preserving the core Arcadia UI grammar:

| Theme | Primary Surface Tint | Signature Accent | Target Application |
| --- | --- | --- | --- |
| `academy` *(default)* | Midnight Sapphire Navy (`#0e1628`) | Burnished Gold (`#e6b95c`) & Arcane Cyan (`#68d8ff`) | io Tech Academy & Course Modules |
| `guild` | Deep Royal Slate (`#161b2e`) | Heraldic Amber Gold (`#f0bd52`) & Banner Crimson (`#b8423e`) | Adventurers Guild & Quest Board |
| `shop` | Warm Hearth Mahogany (`#221713`) | Merchant Gold (`#ebb94d`) & Emerald Awning (`#35966a`) | Merchant's Market & Clothing Shop |
| `workshop` | Tempered Forge Charcoal (`#1c1816`) | Molten Copper (`#ea8c3e`) & Anvil Steel (`#8fa7c2`) | Creator's Forge & Inventor's Workshop |
| `dungeon` | Ancient Ruin Indigo (`#121324`) | Circuit Cyan (`#56e0ff`) & Rune Violet (`#a97dff`) | Forgotten Dungeon & Circuit Quest |
| `gallery` | Starlight Velvet Navy (`#141b30`) | Creator Gold (`#f2cb66`) & Prism Teal (`#52d4b8`) | Creator's Hall (Student Project Gallery) |

---

## 3. Typography & Font Hierarchy

### 3.1 Local System Font Stacks (Zero External CDN Fonts)
```css
--arc-font-display: 'Georgia', 'Palatino Linotype', 'Book Antiqua', serif;
--arc-font-body: 'Trebuchet MS', 'Avenir Next', system-ui, -apple-system, sans-serif;
--arc-font-mono: ui-monospace, 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', monospace;
```

### 3.2 Strict Readability Rule for Children (Ages 8–12)
- **Display Serif (`--arc-font-display`)** is permitted **ONLY** for short fantasy headings: page titles (`h1`), section titles (`h2`), card/dialog headers (`h3`), speaker nameplates, and decorative crests.
- **Readable Sans-Serif (`--arc-font-body`)** is **MANDATORY** for all educational content: lesson introductions, reading passages, multiple-choice questions, answer options, hints, feedback messages, instructions, forms, tables, and buttons.
- **Monospace (`--arc-font-mono`)** is **MANDATORY** for all code snippets, Python/JS editors, terminal commands, outputs, and student IDs.

### 3.3 Type Scale

| Role | Font Family | Size | Line Height | Weight |
| --- | --- | --- | --- | --- |
| Hero Title (`h1`) | `--arc-font-display` | `clamp(32px, 4.2vw, 52px)` | `1.1` | `700` |
| Section Heading (`h2`) | `--arc-font-display` | `clamp(24px, 2.3vw, 31px)` | `1.25` | `700` |
| Card / Dialog Title (`h3`) | `--arc-font-display` | `20px–22px` | `1.25` | `700` |
| Lesson Question Stem | `--arc-font-body` | `18px–20px` | `1.5` | `700` |
| Reading / Body / Answer Option | `--arc-font-body` | `15px–16px` | `1.6` | `500–600` |
| Helper / Hint / Meta | `--arc-font-body` | `13.5px–14px` | `1.55` | `600` |
| Eyebrow / Badge / Tag | `--arc-font-body` | `11.5px–12.5px` | `1.2` | `800` |
| Code / Command Block | `--arc-font-mono` | `14px` | `1.55` | `500` |

---

## 4. Buttons & Interaction States

All interactive buttons share the `.arc-btn` (and legacy-compatible `.hub-btn`) base geometry:
- **Minimum Touch Target:** `min-height: 44px` for primary learning actions (`48px` on quest CTAs and answer buttons); `40px` for compact header controls; `34px` only for dense table row actions.
- **Button Hierarchy:**
  - **Gold Primary CTA (`.arc-btn--gold` / `.hub-btn.gold-cta`):** Warm gold gradient (`#ffe078 → #ebb02e`), deep navy text (`#1a2742`), oak border (`#6d4623`). Used for *Check Answer*, *Begin Learning*, *Sign In*, *Next Lesson*.
  - **Navy Standard Action (`.arc-btn--navy` / `.hub-btn`):** Royal navy gradient (`#2a4270 → #1b2d52`), gold-bright label (`#ffe388`), gold border (`#e6b95c`). Used for secondary navigation and *Read Hint* on dark surfaces.
  - **Arcane Return / Portal Action (`.arc-btn--arcane` / `.return-arcadia-btn`):** Deep cyan-navy gradient, `--arc-arcane-cyan` border (`#68d8ff`). Reserved for *Return to Arcadia* and portal links.
  - **Emerald Progress / Success Action (`.arc-btn--emerald`):** Rich emerald gradient (`#2d7e55 → #1e5c3d`), cream text. Used for *Continue Learning* and confirmed next-step progression.
  - **Quiet / Subtle Action (`.arc-btn--quiet`):** Translucent tint adapting automatically to dark navy vs parchment parents. Used for *Cancel*, *All Lessons*, *About & Help*, *Close*.
  - **Danger Action (`.arc-btn--danger`):** Crimson fill (`#b82b2b`), crisp white text. Used strictly for destructive confirmations (e.g., reset progress).
- **Mandatory Interaction States:**
  - `:hover` — Subtle `-1px` to `-2px` vertical lift + warm gold outer glow.
  - `:active` — Pressed `translateY(0)` + darkened top highlight.
  - `:focus-visible` — High-visibility `3px solid #ffe388` outline with `4px` offset.
  - `:disabled` — `opacity: 0.55`, `cursor: not-allowed`, no hover lift or glow.

---

## 5. Panels, Cards & Decorative Borders

### 5.1 Two Complementary Container Surfaces
1. **Navy Arcane Panel (`.arc-panel`):** Dark midnight-navy gradient, `2px–3px solid var(--arc-gold)`, subtle inset top gold gleam, deep ambient shadow (`--arc-shadow-panel`). Ideal for headers, hero banners, quest boards, progress HUDs, and dark code/terminal frames.
2. **Storybook Parchment Card (`.arc-parchment` / `.course-card`):** Warm cream-to-parchment gradient (`#fcf5e1 → #f0dfb9`), `3.5px solid var(--arc-oak-border)` outer border with `inset 0 0 0 2px #d9ae5b` inner gilt line, and subtle `✦` corner ornament. Ideal for quest cards, reading passages, multiple-choice questions, hints, dialogs, and student reports.

### 5.2 Border Radii & Spacing Scale
- **Spacing tokens:** `--arc-space-1` (`4px`), `--arc-space-2` (`8px`), `--arc-space-3` (`12px`), `--arc-space-4` (`16px`), `--arc-space-5` (`22px`), `--arc-space-6` (`32px`), `--arc-space-7` (`48px`).
- **Radii:** `--arc-radius-lg` (`22px` cards/hero/dialogs), `--arc-radius-md` (`16px` lesson sections/dialogue), `--arc-radius-sm` (`11px` inputs/answer options), `--arc-radius-pill` (`999px` buttons/badges).

---

## 6. Navigation Components

- **Top Academy Header (`.site-header` / `.arc-topbar`):** Full-width navy bar anchored cleanly to the top edge (`border-top: 0; border-radius: 0 0 22px 22px`), bordered in gold (`2px solid var(--arc-gold)`).
  - **Left cluster:** Circular Academy Book Crest + official uncropped `io-tech-center-logo.png` inside a warm parchment pill (`height: auto`, never stretched or cropped) + optional vertical gold divider and location title/motto.
  - **Right cluster:** Always keeps *Return to Arcadia* (or *← Academy Hub* inside course apps) clearly visible, followed by course/lesson navigation (*All Lessons*, *About & Help*), account status badge, and *Sign In / Sign Out*.
- **Skip Link:** Every page MUST include a visually hidden `.skip-link` that reveals in high-contrast parchment + gold on keyboard focus.
- **Breadcrumbs & Lesson Stepper:** Use `.arc-breadcrumb` pill links so students always know where they are (*io Tech Academy › Course › Lesson*).

---

## 7. RPG Dialogue Boxes & Character Portraits

Inspired directly by the approved *Legends of Arcadia* Checkpoint 2.1 JRPG Dialogue System:
- **Container (`.arc-dialogue`):** Navy-leather dark frame bordered in `3px solid var(--arc-gold)` with inner oak trim, horizontal flex layout with an illustrated portrait frame on the left (`76px–112px` square, `border: 2.5px solid var(--arc-gold-bright)`, `border-radius: 14px`) and speaker nameplate + readable body text + optional choice buttons on the right.
- **Speaker Nameplate (`.arc-dialogue__speaker`):** Display serif gold title + optional role badge (e.g., *Academy Guide*, *Mentor*, *Guild Master Rowan*).
- **Approved Character Portraits:** Use the official illustrated 2D portraits (never raw low-poly model screenshots!):
  - `assets/academy-guide-portrait.jpg` — Academy Guide (default mentor for *io Tech Academy*, lesson introductions, About & Help, and gentle hints).
  - Additional *Legends of Arcadia* portraits (`guild_master_rowan`, `master_bram`, `farmer_clover`, `tailor_pippa`, `merchant_barnaby`, `scholar_lyra`, `warden_kael`, and the 4 playable adventurers) follow the exact same square framing and warm painterly style.
- **Usage in Learning Pages:** Use compact mentor dialogue strips (`.arc-dialogue--compact`) for lesson introductions, hints, encouragement, and completion screens—never covering or blocking the active question or code editor.

---

## 8. Icons & Inventory / Quest Interfaces

- **Shared SVG Icon Library (`design-system/arcadia-icons.svg`):** Clean `24×24` stroke-based SVG symbols (`stroke-width: 1.85`, rounded caps/joins) so icons stay sharp at every DPI and scale without extra network requests.
- **Emblem Badges (`.arc-icon-badge` / `.course-icon`):** `48px–52px` rounded square (`border-radius: 14px`), dark discipline-tinted gradient fill, `2px solid var(--arc-gold)` border, light/gold stroke icon.
- **Quest & Inventory Grid:** Responsive CSS Grid (`repeat(3, minmax(0, 1fr))` desktop → `2` tablet → `1` mobile) with equal-height flex cards and bottom-aligned CTA buttons.

---

## 9. Progress Bars & Reward Indicators

- **Progress Bar (`.arc-progress`):** Recessed dark-navy or warm-oak track (`height: 12px–14px`, `border-radius: 999px`, `border: 1.5px solid var(--arc-gold-line)`) filled with a luminous gold-to-amber or emerald gradient bar, accompanied by explicit readable numeric text (e.g., `Question 2 of 5 · 40%`)—never relying on color or width alone.
- **Existing Stars & Rewards (`.arc-stars`):** Preserve each course's existing star counts, badges, and mastery indicators! Render earned stars in glowing burnished gold (`#f4b829` with oak stroke) and unearned stars in muted outline so students immediately see progress without introducing unauthorized currencies or XP systems.

---

## 10. Success, Warning, Error & Interactive Learning States

### 10.1 Multiple-Choice & Interactive Exercise States (`.arc-option`)
Every answer choice MUST be distinguishable by **border, background fill, icon/letter badge, AND text label** (never color alone for color-blind accessibility):

| State | Visual Styling | Indicator |
| --- | --- | --- |
| **Default** | Soft parchment (`#fff9ea`), `2px solid #c6a163`, dark ink (`#251b12`) | Letter badge (`A`, `B`, `C`, `D`) in warm oak tint |
| **Hover** | Bright cream (`#fffdf5`), `2px solid #2358a8`, subtle lift | Subtle blue halo |
| **Selected** | Soft sky-parchment tint (`#e8f1ff`), `2.5px solid #2358a8`, crisp inner ring | Deep navy letter badge + `Selected` aria state |
| **Correct** | Soft emerald fill (`#def6e8`), `2.5px solid #26784f`, dark green ink (`#145435`) | Checkmark `✓` icon + explicit `"Correct!"` feedback banner |
| **Incorrect** | Soft rose-parchment (`#fde7e7`), `2.5px solid #b82b2b`, deep crimson ink (`#8e1b1b`) | Cross `✕` icon + encouraging `"Not quite — try again or read a hint!"` feedback banner |

### 10.2 Feedback Banners & Loading / Error States
- **Success (`.arc-alert--success`):** `#def6e8` surface, `#3c9466` border, `#145435` text, check icon.
- **Hint / Warning (`.arc-alert--hint`):** `#fff1cf` surface, `#d4941a` border, `#7d4908` text, lantern/bulb icon.
- **Error (`.arc-alert--error`):** `#fde7e7` surface, `#d86c6c` border, `#8e1b1b` text, alert icon.
- **Loading (`.arc-loading`):** Lightweight CSS gold rune ring spinner + clear status text (`role="status" aria-live="polite"`).

---

## 11. Animation & Transition Standards

- **Timing Tokens:** `--arc-ease: cubic-bezier(0.22, 1, 0.36, 1)`, `--arc-dur-fast: 140ms`, `--arc-dur-med: 220ms`, `--arc-dur-slow: 360ms`.
- **Allowed Subtle Feedback:** Gentle button lift (`-1px` to `-2px`), card lift (`-4px`), arrow nudge (`+3px`), smooth progress bar width transition (`280ms`), soft banner fade-in (`220ms`), and lightweight CSS loading spinner.
- **Strictly Prohibited:** Flashing effects, heavy WebGL shaders on 2D learning pages, continuous bouncing elements that distract from reading, or blocking transitions longer than `350ms`.
- **Reduced Motion:** Always include `@media (prefers-reduced-motion: reduce)` resetting durations to `0.01ms` and disabling non-essential motion.

---

## 12. Background & Environmental Art Standards

- **Page Backdrop:** Layered midnight-navy radial + vertical linear gradient so dark surfaces feel deep and atmospheric with zero image download overhead.
- **Hero & Banner Art:** Hand-painted storybook architectural illustrations (e.g., `assets/arcadia-academy-banner.jpg`, compressed JPEG `<= 180 KB` at `1280×582`) paired with a directional dark navy scrim (`.hero-scrim`) ensuring `>= 10:1` text contrast over artwork.
- **Interior Course Pages:** Keep the learning workspace calm—use the clean midnight-navy gradient backdrop with parchment learning cards rather than repeating large hero banners on every lesson page.

---

## 13. Responsive Layout Requirements

Every Arcadia web application MUST pass layout verification with **zero horizontal overflow (`scrollWidth <= innerWidth`)** across three target breakpoints:

| Breakpoint | Width | Layout Rules |
| --- | --- | --- |
| **Desktop** | `>= 951px` (`1280×800`, `1920×1080`) | Centered `max-width: 1248px` shell, 3-column quest grid, side-by-side header & hero crest, generous `36px` side padding. |
| **Tablet** | `641px–950px` (`834×1024`) | 2-column quest grid, compact header (hide secondary motto tag if tight), full-width hero copy, `22px` side padding. |
| **Mobile** | `<= 640px` (`390×844`, `375×812`) | Single-column layout, stacked centered header with wrapped controls, `min-height: 48px` touch buttons, vertical dialogue layout (portrait above or compact beside name), `14px` side padding. |

---

## 14. Accessibility & Readability Requirements

- **WCAG AA Minimum (AAA Target for Reading):** Minimum `4.5:1` contrast for all body text and interactive labels; `3:1` minimum for UI borders and focus rings.
- **Keyboard Navigation:** Full `Tab` / `Shift+Tab` / `Enter` / `Space` / `Escape` support across navigation, quest cards, answer choices, hints, and native `<dialog>` modals, with clearly visible gold focus outlines (`:focus-visible`).
- **Semantic HTML & ARIA:** Proper landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), one `<h1>` per page, `aria-live="polite"` for progress/save/feedback announcements, `role="alert"` for errors, and explicit `alt` text on meaningful graphics (`alt=""` on purely decorative crests).
- **Child-Friendly Copy:** Short, encouraging sentences in plain English for ages 8–12 (no walls of text or harsh error messages).

---

## 15. Performance Requirements

Designed for smooth performance on school Chromebooks, classroom iPads, and modest laptops:
- **Zero External Requests for UI:** `font-src 'none'` compatible; no Google Fonts, no external CSS/JS CDNs.
- **Asset Budgets:**
  - `arcadia-tokens.css` + `arcadia-components.css` combined: `<= 35 KB` uncompressed.
  - Hero illustration banner: `<= 180 KB` JPEG.
  - Character portraits & emblems: `<= 60 KB` JPEG each (`256px–512px` square).
  - SVG icons: single inline/local sprite (`<= 12 KB`).
- **Rendering:** Prefer CSS gradients, `border-radius`, and GPU-friendly `transform` / `opacity` transitions; avoid heavy `filter: blur()` on large scrolling regions.

---

## 16. Asset Licensing & Attribution Requirements

| Asset | Source / Creator | License / Ownership | Usage Rules |
| --- | --- | --- | --- |
| `io-tech-center-logo.png` | io Tech Learning Center | Proprietary Brand Asset (Owner: io Tech Learning Center) | Display uncropped with original proportions (`height: auto`) on light/parchment pill; do not distort or recolor. |
| `arcadia-academy-banner.jpg` | Original *Legends of Arcadia* production artwork | Original Project IP (io Tech Learning Center) | Approved Academy hero banner; keep local copy inside app `assets/`. |
| `academy-book-emblem.jpg` | Original *Legends of Arcadia* production artwork | Original Project IP (io Tech Learning Center) | Approved Academy crest emblem. |
| `academy-guide-portrait.jpg` | Original *Legends of Arcadia* 2D character portrait | Original Project IP (io Tech Learning Center) | Approved Academy Guide mentor portrait for dialogue & help cards. |
| `arcadia-icons.svg` | Custom inline geometric SVG paths created for io Tech Academy | Original Project Code (MIT / Internal io Tech Standard) | Free to copy across all io Tech Learning Center applications. |
| `arcadia-tokens.css`, `arcadia-components.css`, `arcadia-ui.js` | io Tech Academy Shared Design System | Original Project Code (Internal io Tech Standard) | Copy directly into connected repositories with relative paths (`./design-system/`). |

- Never import unlicensed third-party icons, copyrighted fantasy franchise artwork, or unverified external web fonts.

---

## 17. Dual Visual Mode Standard (Standalone vs. Arcadia)

Every connected io Tech Learning Hub application hosted on `https://steveniotech.github.io` supports **two clean visual modes** from a single codebase:

1. **Standalone Mode (`data-visual-mode="standalone"`, default):** Original io Tech blue-and-white visual identity (`styles.css` / `brand.css`) used automatically when students visit the Learning Hub or a course directly.
2. **Arcadia Mode (`data-visual-mode="arcadia"`, `data-arcadia-theme="academy"`):** Approved *Legends of Arcadia* Fantasy RPG Academy visual identity, activated automatically when entering from `https://io-tech-arcadia.netlify.app/` (`?mode=arcadia&from=arcadia&returnUrl=...`), persisted across navigation and browser refreshes via origin-scoped `sessionStorage['io_tech_visual_mode']`, and equipped with a working **`↩ Return to Arcadia`** button.

### Anti-Regression Protection
Before any future deployment, run both automated guards:
- Learning Hub & 5 first-party courses: `node scripts/check-arcadia-guard.mjs`
- Legends of Arcadia (also wired automatically into `npm run deploy:prod`): `npm run guard` (`scripts/check-arcadia-release-guard.mjs`)

---

## 18. Adoption Guide for Connected & Future Applications

Because each *Legends of Arcadia* course and companion app lives in its own repository (and must stay 100% self-contained with relative paths for GitHub Pages / Netlify static hosting), follow this 4-step adoption workflow:

1. **Copy the Design System Bundle** into the target repo (e.g., `./design-system/`):
   - `design-system/arcadia-tokens.css`
   - `design-system/arcadia-components.css`
   - `design-system/arcadia-icons.svg` *(optional)*
   - `design-system/arcadia-ui.js` *(optional)*
   - `assets/academy-guide-portrait.jpg` & `assets/academy-book-emblem.jpg`
2. **Load Tokens & Components Before App-Specific Overrides** in `index.html`:
   ```html
   <link rel="stylesheet" href="./design-system/arcadia-tokens.css">
   <link rel="stylesheet" href="./design-system/arcadia-components.css">
   <link rel="stylesheet" href="./styles.css">
   ```
3. **Select the Environmental Theme** on `<html>`:
   ```html
   <html lang="en" data-arcadia-theme="academy"> <!-- or guild | shop | workshop | dungeon | gallery -->
   ```
4. **Preserve 100% of Course Logic & Content:** Keep all existing lesson data, grading scripts, storage keys, student accounts, stars, and code/3D/terminal workbenches untouched—apply Arcadia classes/variables strictly to the visual shell, cards, buttons, feedback banners, progress indicators, and dialogs.
