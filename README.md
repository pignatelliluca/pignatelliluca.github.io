# Luca Pignatelli — Academic Portfolio

Personal academic website. Built with plain HTML, CSS, and vanilla JavaScript — no frameworks, no build step. Apple-inspired design: white background, Helvetica typography, bento grid homepage, phase-field scroll background.

Live at: **[pignatelliluca.github.io](https://pignatelliluca.github.io)**

---

## Table of Contents

1. [File Structure](#file-structure)
2. [Getting Started](#getting-started)
3. [Adding Your Photo](#adding-your-photo)
4. [Fonts](#fonts)
5. [Page-by-Page Guide](#page-by-page-guide)
   - [Homepage](#homepage-indexhtml)
   - [About](#about-abouthtml)
   - [Publications](#publications-publicationshtml)
   - [Talks](#talks-talkshtml)
   - [Teaching](#teaching-teachinghtml)
   - [Curriculum Vitae](#curriculum-vitae-cvhtml)
   - [Other Mathematics](#other-mathematics-otherhtml)
   - [Files](#files-fileshtml)
6. [Adding Downloadable Files](#adding-downloadable-files)
7. [Navigation & Shared Components](#navigation--shared-components)
8. [Design System](#design-system)
9. [Phase-Field Background](#phase-field-background)
10. [Math Rendering](#math-rendering)
11. [Deploying to GitHub Pages](#deploying-to-github-pages)
12. [Common Tasks — Quick Reference](#common-tasks--quick-reference)

---

## File Structure

```
your-repo/
│
├── index.html            ← Homepage / bento grid
├── about.html            ← About me & research interests
├── publications.html     ← Papers and preprints
├── talks.html            ← Seminars, conference talks, posters
├── teaching.html         ← TA roles and community service
├── cv.html               ← Full curriculum vitae timeline
├── other.html            ← Theses and master's projects
├── files.html            ← Central file repository (PDFs)
├── 404.html              ← Custom "page not found" (served by GitHub Pages)
│
├── styles.css            ← All styling (Apple design system, white only)
├── nav.js                ← Sidebar, mobile header, phase background, PDF preview
│
├── assets/
│   ├── photo.png         ← Profile photo, original (fallback + social preview image)
│   ├── photo.webp        ← 480×480 WebP version actually shown on the site (~24KB)
│   └── favicon.svg       ← Tab icon
│
├── fonts/                ← Free web-font subsets (~20KB each) + licence, see fonts/README.md
│   ├── TeXGyreHeros-{Regular,Bold}.woff2   ← Helvetica clone, for devices without Helvetica
│   └── LMRoman10-{Regular,Italic}.woff2    ← Latin Modern Roman, serif text
│
└── files/
    ├── cv_pignatelli.pdf
    ├── notes_aachen_mar2025.pdf
    ├── plateau_problem.pdf
    ├── poster_como_jun2025.pdf
    ├── poster_wurzburg_apr2024.pdf
    ├── project_CFD_master.pdf
    ├── project_flocking_master.pdf
    ├── project_porousmedia_master.pdf
    ├── slides_*.pdf
    ├── thesis_*.pdf
    └── ...
```

---

## Getting Started

Plain HTML — no install step. To preview locally use a local server (opening `index.html` directly via `file://` blocks font and script loading):

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Or with Node.js: `npx serve .`

---

## Adding Your Photo

Save your photo as `assets/photo.png`. PNG with a transparent background works well — the sidebar and mobile header will show it against the white background cleanly. Square crop recommended, minimum 400×400px.

The site displays a small WebP copy (`assets/photo.webp`) and falls back to the PNG. After replacing the photo, regenerate it:

```bash
cwebp -q 82 -resize 480 480 -alpha_q 90 assets/photo.png -o assets/photo.webp
```

The photo appears in three places automatically: the homepage hero (160px circle), the sidebar full-width editorial crop (square with rounded corners), and the mobile header (30px rounded square).

---

## Fonts

| Role | Font stack | Downloaded? |
|---|---|---|
| All text and headings | `"Helvetica Neue", Helvetica, "TeX Gyre Heros", Arial, sans-serif` | Only where the device has no Helvetica (Windows, Android, Linux) |
| Theorem box, sidebar watermark | `"Latin Modern Roman"`, then Georgia | Yes, ~23KB (matches MathJax's LaTeX look) |
| Code | `ui-monospace, Menlo, Consolas, monospace` | No |

The stacks live in `styles.css` as `--font-sans`, `--font-serif`, `--font-mono`. Helvetica itself is commercial and is never shipped: Apple devices use their own copy, everyone else gets TeX Gyre Heros, a free clone. Both free fonts come from TeX Live and are distributed under the GUST Font License. `fonts/README.md` has the commands to regenerate the subsets.

Available weights in the fallback font are 400 and 700 (500 renders as 400, 600 and 800 as 700).

---

## Page-by-Page Guide

### Homepage (`index.html`)

Floating top nav bar + large hero (photo, name, affiliation, social links) + 6-column bento grid of section cards.

**To update name, title, affiliation:** Edit the `.home-hero` block.

**To update social links:** Find the `.home-social` div.

**Bento grid layout:** 3 rows, always filling all 6 columns:
- Row 1: About (span 4) + latest publication (span 2)
- Row 2: Talks (span 2) + Teaching (span 2) + CV stat (span 2)
- Row 3: Other Mathematics (span 3) + Files (span 3)

When you add a paper or a talk, also update the featured-publication card and the talk count in `index.html`.

**Directional hover glow:** Cards have a radial gradient that tracks the cursor position via CSS custom properties `--mx` and `--my`, set by `nav.js`.

---

### About (`about.html`)

Bio, central research problem, research interests list, theorem box, affiliations.

**To update bio:** Edit `<div class="about-bio">`. Supports inline LaTeX.

**To update research interests:** Edit `<ul class="interest-list">`.

**To update the theorem box:** Find `<div class="theorem-box">`.

---

### Publications (`publications.html`)

Reverse-chronological list of papers.

**To add a paper:** Copy an `<li class="pub-item">` block. Fill `.pub-year`, `.pub-badge`, `.pub-title`, `.pub-authors`, `.pub-venue`, `.pub-abstract`, `.pub-links`.

**Badge classes:** `arxiv` (gold), `ongoing` (blue), `review` (green).

---

### Talks (`talks.html`)

Past talks and presentations, then upcoming events.

**To add a talk:** Copy a `.talk-item` block. Add a `.pub-links` block for slides/poster/notes when available.

**To unlock a commented-out file button:** Find `<!-- Uncomment when ... -->` and remove comment markers.

**To add an upcoming event:** Copy an `.upcoming-item` block.

---

### Teaching (`teaching.html`)

Course cards and a service/community list.

**To add a course:** Copy a `.course-card` block. Fill `.course-term`, `.course-level`, `.course-name`, `.course-inst`, `.course-desc`.

---

### Curriculum Vitae (`cv.html`)

Timelines for positions, education, research visits, conferences. Skills and referees at the bottom.

**To add a timeline entry:** Copy a `.tl-item` block inside the right `.timeline-track`.

**To update the CV PDF:** Change the `href` in `.cv-download-wrap`.

---

### Other Mathematics (`other.html`)

Theses and MSc course projects from Politecnico di Torino.

**To add an entry:** Copy a `.pub-item` block. Thesis entries have two button pairs (thesis + slides); project entries have one or two.

---

### Files (`files.html`)

Table-based PDF repository: Papers, Talk Slides, Posters, Notes, Theses, Master's Projects, CV.

**To add a file:**
1. Drop the PDF into `files/`
2. Copy a `<tr>` row in the right section
3. Update the name, context, badge class, date, and file path

**Badge classes:** `badge-paper` (gold), `badge-slides` (blue), `badge-poster` (purple), `badge-notes` (green).

**Gamma Mia notes placeholder:** When `files/notes_nijmegen_oct2024.pdf` is ready, uncomment the placeholder rows in `files.html` (Notes section) and `talks.html` (Gamma Mia entry).

---

## Adding Downloadable Files

All PDFs live in `files/`. Naming convention:

```
files/
├── slides_[venue]_[monthyear].pdf      e.g. slides_tuwien_may2025.pdf
├── poster_[venue]_[monthyear].pdf      e.g. poster_como_jun2025.pdf
├── notes_[venue]_[monthyear].pdf       e.g. notes_aachen_mar2025.pdf
├── thesis_[degree]_[monthyear].pdf     e.g. thesis_master_jul2023.pdf
└── project_[topic]_master.pdf          e.g. project_CFD_master.pdf
```

Standard button pattern:

```html
<button class="btn btn-outline"
  data-pdf-preview="files/your-file.pdf"
  data-pdf-title="Descriptive title">
  Preview
</button>
<a href="files/your-file.pdf" class="btn btn-pdf" download>
  Download
</a>
```

Clicking Preview opens the PDF in a new tab. The `download` attribute triggers a save dialog.

---

## Navigation & Shared Components

All pages share the sidebar and mobile header, both injected by `nav.js`.

**To add a new page:** Edit the `NAV` array in `nav.js`:

```javascript
var NAV = [
  { href: 'index.html',        label: 'Home'             },
  { href: 'about.html',        label: 'About'            },
  { href: 'publications.html', label: 'Publications'     },
  { href: 'talks.html',        label: 'Talks'            },
  { href: 'teaching.html',     label: 'Teaching'         },
  { href: 'cv.html',           label: 'Curriculum Vitae'  },
  { href: 'other.html',        label: 'Other Mathematics' },
  { href: 'files.html',        label: 'Files'             },
];
```

**Every sub-page needs** in `<body>`:
```html
<header class="mobile-header" id="mobile-header"></header>
<aside  class="sidebar"       id="sidebar"></aside>
```
And before `</body>`:
```html
<script src="nav.js"></script>
```

**The homepage** is different — it has no sidebar. Instead it has a floating top nav bar injected into `<nav class="home-nav" id="home-nav"></nav>` by `nav.js`.

---

## Design System

The site uses an Apple-inspired design language throughout. No dark mode — white only.

### Colours

| Variable | Value | Used for |
|---|---|---|
| `--bg` | `#ffffff` | Page background |
| `--bg-2` | `#f5f5f7` | Secondary surfaces, inputs |
| `--bg-3` | `#e8e8ed` | Borders and dividers |
| `--ink` | `#1d1d1f` | Primary text |
| `--ink-mid` | `#424245` | Secondary text |
| `--ink-lt` | `#6e6e73` | Tertiary text, metadata |
| `--rule` | `#d2d2d7` | Borders |
| `--rule-lt` | `#e8e8ed` | Light borders |
| `--accent` | `#0071e3` | Links, buttons, active states |
| `--accent-bg` | `rgba(0,113,227,.07)` | Accent tint backgrounds |

To change the accent colour, update `--accent` and `--accent-bg` / `--accent-bgh` in `:root`.

### Typography

- **Body text:** Helvetica 400, 17px base
- **Headings:** Helvetica Bold, tight letter-spacing
- **Large display text** (homepage name): `clamp(3.2rem, 9vw, 6rem)` weight 800
- **Page titles:** `clamp(2.4rem, 5vw, 3.8rem)` weight 800
- **Labels/badges:** Helvetica Bold, `0.06em` letter-spacing, uppercase
- **Theorem boxes:** Latin Modern Roman (serif), weight 400
- **Code:** system monospace

### Cards (bento grid)

Cards use `border-radius: var(--r-xl)` (28px), `background: rgba(255,255,255,.96)`, a thin `1px solid var(--rule-lt)` border, and a subtle `box-shadow`. On hover: `box-shadow: var(--shad-md)`, `transform: translateY(-1px)`, plus a directional radial glow at the cursor position.

### Buttons

Pill-shaped: `border-radius: 22px`. Two styles:
- `.btn-pdf` — solid accent blue, white text
- `.btn-outline` — transparent background, `1.5px` accent border on hover

---

## Phase-Field Background

The site has a subtle phase-separation pattern as a background, with a gentle scroll parallax (4% of scroll offset). It is generated procedurally in `nav.js` using:

1. A seeded deterministic PRNG (xorshift32) to place 28 Voronoi seed points
2. Each pixel assigned to the nearest seed (standard Voronoi)
3. Even-indexed cells coloured warm cream (`rgb(242,239,232)`), odd cells cool blue-white (`rgb(237,239,246)`)
4. The 120×120 canvas is blurred once on a second canvas (`ctx.filter = 'blur(2px)'`), which smooths the Voronoi boundaries into something like Allen-Cahn equilibrium phase domains
5. The result is converted to a data URL and applied as a CSS `background-image` on a fixed `#phase-bg` div. Browsers without canvas filters get a CSS `filter: blur(22px)` instead (class `.css-blur`)
6. Scroll parallax: `translateY(scrollY * 0.04)` via a passive RAF-throttled scroll listener

The pattern is computed once at page load (~1ms), produces no ongoing CPU usage, and is fully deterministic — the same pattern appears on every page.

**To adjust the pattern:** Edit the `initPhaseBg` function in `nav.js`. Key parameters: number of seeds (28), canvas size (120×120), blur amount (2px on the canvas, 22px in the CSS fallback), parallax factor (0.04), and the two phase colours.

---

## Math Rendering

LaTeX rendered by [MathJax 3](https://www.mathjax.org) via jsDelivr CDN. It is only loaded on pages that contain math (About, Publications, Talks), since it is by far the heaviest asset. Add to any page that needs it:

```html
<script>
  window.MathJax = {
    tex: { inlineMath: [['\\(','\\)']], displayMath: [['\\[','\\]']] },
    options: { skipHtmlTags: ['script','noscript','style','textarea','pre'] }
  };
</script>
<script src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-chtml.js" async></script>
```

Inline: `\( \varepsilon \to 0 \)` — Display: `\[ \mathcal{F}_\varepsilon[u] = \ldots \]`

The sidebar watermark `Γ-lim F_ε` is plain HTML, so pages without math do not need MathJax.

---

## Deploying to GitHub Pages

1. Create a repository (e.g. `pignatelliluca.github.io`)
2. Push all files to `main`
3. Repository → **Settings** → **Pages** → Source: `main` / `root` → **Save**
4. Live at `https://yourusername.github.io/` within a minute

---

## Common Tasks — Quick Reference

| Task | File to edit |
|---|---|
| Change name / title / affiliation | `index.html` hero section |
| Update sidebar name/title | `nav.js` → `buildSidebar()` |
| Add a new paper | `publications.html` |
| Add a past talk or poster | `talks.html` |
| Unlock a commented-out file button | Find `<!-- Uncomment when ... -->` in `talks.html` or `files.html` |
| Add an upcoming event | `talks.html` — `.upcoming-item` block |
| Add a new course | `teaching.html` |
| Add a timeline entry (CV) | `cv.html` |
| Add a thesis or MSc project | `other.html` |
| Upload a PDF and link it | Drop in `files/`, add row to `files.html`, add buttons on relevant page |
| Add a page to the nav | `nav.js` → `NAV` array |
| Change the accent colour | `styles.css` → `--accent` and `--accent-bg` in `:root` |
| Add a new page | Copy any sub-page HTML, add to `NAV` array in `nav.js` |
| Add LaTeX to a page | Add MathJax `<script>` tags to `<head>` |
| Update profile photo | Replace `assets/photo.png` |
| Regenerate web fonts | See `fonts/README.md` |
| Adjust phase background | Edit `initPhaseBg()` in `nav.js` |

---

*Last updated: December 2026*
