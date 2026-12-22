# Department of Applied Sciences and Humanities — Website (PCCOE Pune)

Static front-end website for the **Department of Applied Sciences and Humanities** (`First Year Engineering`), Pimpri Chinchwad College of Engineering (PCCOE), Nigdi, Pune — redesigned to match the unified PCCOE Mayur department template.

- **Live Site (Netlify):** https://as-h.netlify.app/
- **GitHub Repository:** https://github.com/prajjwal-github/as-h
- **Official Source Migrated From:** https://fe.pccoepune.com/
- **Tech Stack:** HTML5, CSS3, Bootstrap 5 (local vendor bundle), Vanilla JavaScript (ES5/ES6+), Font Awesome 6.5.1. No PHP, no Node build step, no frameworks.

---

## 1. Repository & Folder Structure

```text
as-h/
├── index.html                        # Department home page (7-slide hero, counters, sidebar notices, HoD, flyers, 14 testimonials)
├── aboutus.html ... wow.html         # 67 inner pages at repo root (68 total HTML pages, lowercase filenames)
├── partials/                         # 11 reusable HTML fragments injected by assets/js/site-components.js
│   ├── site-header.html              # Top utility strip (A-/A/A+, High Contrast), PCCOE AS&H brand header, 10-item sticky nav & <1260px mobile drawer
│   ├── spotlight.html                # Shared Spotlight ticker rendered below header & above page banner on all 68 pages
│   ├── site-footer.html              # 4-column footer with address, phone/email contacts, campus map embed, legal bar
│   ├── video-card.html               # Sidebar PCCOE Virtual Tour video & quick links card
│   └── sidebar-*.html                # 7 section sidebars (about, people, academics, exam, research, students, featured)
├── data/
│   └── faculty-data.js               # Structured datasets for 40 faculty (ASH_FACULTY_DATA) & 9 admin staff (ASH_ADMIN_DATA)
├── assets/
│   ├── css/
│   │   └── style.css                 # Unified Mayur design tokens, responsive layout, nav (<1260px drawer), WCAG AA & high-contrast rules
│   ├── js/
│   │   ├── site-components.js        # Loads partials/, Spotlight, sidebars, video card, and active nav/sidebar state
│   │   └── main.js                   # Font-size/contrast toggles, mobile drawer, dropdowns, hero autoplay/swipe, KPI counters, sliders
│   ├── vendor/                       # Local Bootstrap 5.3 CSS/JS bundle
│   ├── images/                       # Local webp/jpg/jpeg/png assets in lowercase hyphenated subfolders
│   └── pdf/                          # Local academic, syllabus, exam, newsletter, magazine & notice PDFs
├── DOCS/
│   ├── README.md                     # Technical maintenance & deployment guide
│   └── ASH-Website-Handover-Document.pdf  # 2-page handover summary & 7 open department questions
├── _redirects                        # 772 HTTP 301 redirect rules (125 legacy .php/folder rules + 647 renamed-image rules)
└── netlify.toml                      # Netlify static publish config (publish directory: ".")
```

---

## 2. Asset Folder & Naming Rules

### Asset Folder Rules
- **All department assets live locally under `assets/`:** Every image and downloadable document used by HTML, partials, CSS, JS, or `data/faculty-data.js` must reside under `assets/images/` or `assets/pdf/` so nothing depends on `fe.pccoepune.com`.
- **Subfolder organization:** Keep category folders cleanly separated and lowercase:
  - `assets/images/faculty/` and `assets/images/admin/` for staff portraits
  - `assets/images/hero/`, `assets/images/flyers/`, `assets/images/facilities/`, `assets/images/events/`, `assets/images/gallery/`, `assets/images/industrial-visit/`, `assets/images/infrastructure/`, `assets/images/notices/`, `assets/images/research-facilities/`, `assets/images/spectrum/`, `assets/images/student-corner/`, `assets/images/studcorner/`, `assets/images/students-parents/`
  - `assets/pdf/Annual-Magazine/`, `assets/pdf/academics/`, `assets/pdf/syllabus/`, `assets/pdf/examination/`, `assets/pdf/notices/`, `assets/pdf/newswire/`, `assets/pdf/research/`, `assets/pdf/student-corner/`
- **External links kept external (not assets):** Social links, YouTube embeds, Google Campus Map, Contact Google Form, Google Scholar / LinkedIn / personal faculty sites, Font/CSS CDNs, and the 3 external journal article links on `publication.html` (`ijcrt.org`, `bepls.com`, `combinatorialpress.com`).

### Naming Rules
- **Images:** Use **strictly lowercase, hyphen-separated filenames and folders** with no spaces or uppercase letters, keeping the original extension lowercase (`jpg`, `jpeg`, `webp`, `png`). Use zero-padded two-digit sequence suffixes (`-01`, `-02`, ...).
  - Derive names strictly from existing page headings, captions, or `data/faculty-data.js` records — never invent names or facts.
  - People photos follow `faculty-<name>.<ext>` or `admin-<name>.<ext>` (e.g., `faculty-dr-leena-sharma.webp`, `admin-mr-bhaskar-awate.webp`).
  - Hero banners follow `hero-as-h-01.webp`..`07.webp`; uncaptioned gallery sequences follow `<page-or-section>-<NN>.<ext>` (e.g., `chem-01.webp`, `inaug-01.webp`).
- **PDFs & Videos:** Keep original PDF filenames intact (do not rename PDFs).
- **Alt Text:** Every `<img>` must have an accurate `alt` taken verbatim from its page card/caption or `data/faculty-data.js` record (people: their name); purely decorative icons (such as link PDF badges and uncaptioned icon graphics on `academics.html`) must use `alt=""`.
- **Redirects on Rename:** Whenever any image or page path is renamed/moved, append a `301` rule in `_redirects` (if the old path contained spaces, include both `/old%20path` and `"/old path"` rules).

---

## 3. How to Run Locally

Because `assets/js/site-components.js` fetches `partials/*.html` via HTTP, opening `.html` via `file://` is blocked by CORS. Serve the repository root over HTTP:

```powershell
cd path\to\as-h
python -m http.server 8080
```
Open **http://localhost:8080/** (or use VS Code Live Server at `http://127.0.0.1:5500/`).

---

## 4. How to Add an Image, Update Content, or Add a Page

### Adding or Replacing an Image
1. Save the image under the matching lowercase folder in `assets/images/<section>/` using a lowercase hyphenated filename (e.g. `assets/images/notices/my-new-notice.webp`). Avoid spaces and uppercase letters.
2. Reference it with a clean relative path (`assets/images/...`) and an `alt` derived verbatim from the heading/caption on the page (`alt=""` if purely decorative).
3. If replacing an existing tracked image path that external bookmarks may still request, add a `301` redirect in `_redirects`.

### Updating Faculty / Admin (`data/faculty-data.js`) or Home Notices (`index.html`)
- **Faculty / Staff:** Save the portrait in `assets/images/faculty/` or `assets/images/admin/` and update `ASH_FACULTY_DATA` or `ASH_ADMIN_DATA` in [data/faculty-data.js](../data/faculty-data.js). `people.html` and `admin.html` render dynamically from that file.
- **Home Notices / Spotlight:** Update `<ul class="notice-list">` in [index.html](../index.html) and matching items in `partials/spotlight.html` (maintaining duplicate ticker items inside `.spotlight-track` for seamless scrolling).

### Adding a New Inner Page
1. Copy the shell of an existing inner page matching the target section (e.g., [aboutus.html](../aboutus.html) for `about`, [people.html](../people.html) for `people`, [syllabus.html](../syllabus.html) for `academics`) to a **lowercase `.html` file** at the repository root.
2. Update `<title>`, `<meta name="description">`, the `<section class="page-header-banner">` heading/subtitle/breadcrumb trail, and `<div data-pccoe-sidebar="<section>" data-pccoe-sidebar-mode="partial"></div>`. Keep `<div data-pccoe-header></div>`, `<div data-pccoe-spotlight></div>`, `<div data-pccoe-video></div>`, and `<div data-pccoe-footer></div>` intact so `assets/js/site-components.js` injects them automatically.
3. Add the link to the corresponding `partials/sidebar-<section>.html` and `partials/site-header.html` navigation menu, keeping all top-level nav items on one desktop row (`1280px+`).
4. If the filename is a sub-page that should highlight a parent sidebar item (like Spectrum event pages highlighting `spectrum.html`), set `data-pccoe-active="<parent-page>.html"` on `<body>` or `data-pccoe-sidebar`.
5. If replacing a legacy `.php` URL, add a `301` rule in `_redirects`.

---

## 5. How to Deploy (GitHub + Netlify)

This site deploys as plain static files with zero build step:

1. Test locally over HTTP across `360px`, `768px`, and `1440px` viewports.
2. Commit changes cleanly to `main` (keep `DOCS/` restricted to `DOCS/README.md` and `DOCS/ASH-Website-Handover-Document.pdf`).
3. Push to `https://github.com/prajjwal-github/as-h`:
   ```powershell
   git push origin main
   ```
   *(If pushing a large commit or bulk directory rename over HTTPS resets or stalls, pass `-c pack.useSparse=false -c http.version=HTTP/1.1`.)*
4. Netlify (`https://as-h.netlify.app/`) automatically deploys `main` using `netlify.toml` (`publish = "."`) and applies all `301` rules in `_redirects`.

---

## 6. Files Over 10 MB

The following 4 PDFs copied verbatim from `fe.pccoepune.com` exceed 10 MB (`0` local videos exist):

| File | Size | Exact Bytes | Notes |
|---|---:|---:|---|
| `assets/pdf/newswire/Sem-I-2025-26.pdf` | **69.99 MB** | 73,389,217 | Exceeds GitHub 50 MB advisory threshold (`GH001`) |
| `assets/pdf/Annual-Magazine/PCCOE-Annual-Magazine-2024-25.pdf` | **41.14 MB** | 43,139,992 | Distinct SHA-256 from 2025–26 |
| `assets/pdf/Annual-Magazine/PCCOE-Annual-Magazine-2025-26.pdf` | **41.14 MB** | 43,133,938 | Distinct SHA-256 from 2024–25 |
| `assets/pdf/Annual-Magazine/PCCOE-Annual-Magazine-Navrasa-2023-24.pdf` | **32.13 MB** | 33,689,753 | Annual magazine archive |
