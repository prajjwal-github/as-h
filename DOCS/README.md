# Department of Applied Sciences and Humanities — Website (PCCOE Pune)

Static front-end website for the **Department of Applied Sciences and Humanities** (`First Year Engineering`), Pimpri Chinchwad College of Engineering (PCCOE), Nigdi, Pune.

- **Live Site (Netlify):** https://as-h.netlify.app/
- **GitHub Repository:** https://github.com/prajjwal-github/as-h
- **Official Source Migrated From:** https://fe.pccoepune.com/
- **Tech Stack:** HTML5, CSS3, Bootstrap 5 (local vendor bundle), Vanilla JavaScript (ES5/ES6+), Font Awesome 6.5.1. No PHP, no Node build step, no frameworks.

---

## 1. Folder Structure

```text
as-h/
├── index.html                  # Department home page (hero slider, counters, notices, HoD, POs, testimonials)
├── aboutus.html ... contactus.html  # 67 inner pages at repo root (68 total HTML pages, lowercase filenames)
├── partials/                   # Reusable HTML fragments loaded by assets/js/components.js
│   ├── site-header.html        # Top utility strip, PCCOE AS&H brand header, sticky gold-lined navbar & mobile drawer
│   ├── site-footer.html        # 4-column footer with address, phone/email contacts, campus map embed, legal bar
│   ├── video-card.html         # Sidebar PCCOE Virtual Tour & quick-links widget
│   └── sidebar-*.html          # 7 section sidebars (about, people, academics, research, students, exam, featured)
├── data/
│   └── faculty-data.js         # Structured JSON-like datasets for 40 faculty (ASH_FACULTY_DATA) & 9 staff (ASH_ADMIN_DATA)
├── assets/
│   ├── css/
│   │   ├── style.css           # Design tokens (:root CSS variables), header, footer, dropdowns, mobile drawer, utilities
│   │   ├── home.css            # Home hero carousel, notices ticker, flyers, testimonials carousel
│   │   └── pages.css           # Inner-page shell, sidebars, accordions, tables, galleries, faculty cards
│   ├── js/
│   │   ├── components.js       # Fetches partials/, sets active nav & sidebar links via NAV_ROUTE_ALIASES / PAGE_SIDEBARS
│   │   └── main.js             # Sticky header, mobile drawer, dropdowns, hero autoplay/swipe, scroll reveals, counters
│   ├── vendor/                 # Local Bootstrap 5.3 CSS/JS bundle
│   ├── images/                 # All local webp/jpg/png department, faculty, lab, gallery & Spectrum photos
│   └── pdf/                    # All 121 local academic, syllabus, exam, newsletter, magazine & notice PDFs
├── DOCS/
│   ├── README.md               # Project maintenance & deployment documentation
│   └── ASH-Website-Handover-Document.pdf  # Executive handover brief for department heads
├── _redirects                  # 125 HTTP 301 redirect rules mapping legacy .php & old URLs to lowercase clean routes
└── netlify.toml                # Netlify static publish config (publish directory: ".")
```

---

## 2. How to Run Locally

Because `assets/js/components.js` loads shared navigation, sidebars, and footer files via `fetch('partials/...')`, opening `.html` files directly with `file://` in a browser will be blocked by CORS. Always serve the folder over HTTP:

### Option A: Python Built-in HTTP Server
```powershell
cd path\to\as-h
python -m http.server 8080
```
Then open **http://localhost:8080/** in any browser.

### Option B: VS Code Live Server
Open the `as-h` folder in VS Code and click **Go Live** (Live Server extension) to preview at `http://127.0.0.1:5500/`.

---

## 3. How to Add or Update Content / Pages

### Updating Faculty or Admin Staff (`data/faculty-data.js`)
1. Place the portrait image inside `assets/images/faculty/` or `assets/images/admin/`.
2. Edit [data/faculty-data.js](../data/faculty-data.js) and add or update an entry in `ASH_FACULTY_DATA` or `ASH_ADMIN_DATA`. `people.html` and `admin.html` render accordion profiles and live search dynamically from that file.

### Updating Home Page Notices or Flyers (`index.html`)
1. Save new notice PDFs/images in `assets/pdf/notices/` or `assets/images/notices/`.
2. Add a `<li class="notice-item">` entry at the top of `<ul class="notice-list">` in [index.html](../index.html) (or add a flyer card inside `#highlights-flyers`).

### Adding a New Inner Page
1. Create a lowercase `.html` file at the repository root (copying the shell of an existing inner page such as `aboutus.html`), setting `<nav id="side-menu" data-sidebar="<section>">` (`about`, `people`, `academics`, `research`, `students`, `exam`, or `featured`).
2. Add the link to the matching `partials/sidebar-<section>.html` file and desktop/mobile menu in `partials/site-header.html`.
3. Register the route under `PAGE_SIDEBARS` and `NAV_ROUTE_ALIASES` in `assets/js/components.js` so active menu and sidebar states highlight automatically.
4. If replacing an old `fe.pccoepune.com/*.php` URL, add a `301` line in `_redirects`.

---

## 4. How to Deploy (Netlify + GitHub)

This site is configured for zero-build static deployment on Netlify:

1. Push commits to the `main` branch of `https://github.com/prajjwal-github/as-h`.
2. In Netlify (**Site configuration -> Build & deploy**):
   - **Repository:** `prajjwal-github/as-h` (`main`)
   - **Build command:** *(leave empty)*
   - **Publish directory:** `.`
3. Netlify automatically applies `netlify.toml` and all 125 `301` redirect rules in `_redirects` on every push to `main`.

---

## 5. Files Over 10 MB Recommended for Compression

The following 4 PDFs from `fe.pccoepune.com` exceed 10 MB (`0` local videos exist; `0` videos exceed 50 MB). Compressing or externally hosting them will improve Git clone speed and user download times:

| File | Current Size | Exact Bytes | Notes |
|---|---:|---:|---|
| `assets/pdf/newswire/Sem-I-2025-26.pdf` | **69.99 MB** | 73,389,217 | Exceeds GitHub's 50 MB advisory threshold (`GH001`) |
| `assets/pdf/Annual-Magazine/PCCOE-Annual-Magazine-2024-25.pdf` | **41.14 MB** | 43,139,992 | Verified distinct from 2025–26 (different SHA-256) |
| `assets/pdf/Annual-Magazine/PCCOE-Annual-Magazine-2025-26.pdf` | **41.14 MB** | 43,133,938 | Verified distinct from 2024–25 (different SHA-256) |
| `assets/pdf/Annual-Magazine/PCCOE-Annual-Magazine-Navrasa-2023-24.pdf` | **32.13 MB** | 33,689,753 | Annual magazine archive |
