# Purāṇic Encyclopaedia — Early-Internet Static HTML Archive

A complete, self-contained static HTML/CSS/JS edition of Vettam Mani's *Purāṇic Encyclopaedia* (Delhi, 1975), compiled from the Cologne Digital Sanskrit Lexicon (CDSL) / GRETIL XDXF source (`pese.dict.xdxf`).

## Contents

- **8,832 complete entries** across **23 alphabetical HTML volumes** (`letters/a.html` … `letters/y.html`, plus `letters/sh.html` for Ś)
- `19,749` paragraphs, `3,407` italicized subsections/citations, `199` footnote elements, and `28` explicit cross-reference tags
- `index.html` — Portal, corpus statistics table, top 15 longest articles, client-side search, and alphabetical index
- `transliteration.html` — Harvard-Kyoto to Unicode diacritic reference table & glossary
- `colophon.html` — Verbatim XDXF metadata, XML-to-HTML conversion mapping, and build log
- `style.css` — Hand-written early-internet stylesheet adapted for desktop and mobile (320px–1024px+)
- `site.js` & `assets/search-index.js` — Minimal vanilla JS progressive enhancements (search, per-volume filter, random entry)
- `assets/favicon.svg` — Minimal SVG archive icon
- `LICENSE.txt` — Licensing & source attribution (CC BY-NC-SA 3.0 for source text, MIT for HTML/CSS/JS wrapper)

## Design Philosophy

This site honors the conventions of 1990s scholarly e-text projects (Perseus Project, GRETIL, Online Medieval & Classical Library):
- **Typography:** Self-hosted **Castoro** (Tiro Typeworks, weights 400–700, regular & italic, WOFF2/WOFF) bundled in `assets/fonts/` and used exclusively throughout all elements (body, headings, tables, code, preformatted logs, navigation, and form controls).
- Classic browser link colors (`#0000EE` unvisited, `#551A8B` visited, `#FF0000` active)
- `<hr>` section dividers, `<dl>`/`<dt>`/`<dd>` definition lists, bordered reference `<table>`s, `<blockquote>` citations, `<pre>` logs, and `<address>` footer
- Mobile-flexible without abandoning the aesthetic: viewport meta tag, fluid `max-width: 820px` column, media queries at `1024px`, `768px`, `414px`, `375px`, and `320px`, horizontally scrollable table/pre containers, `16px` mobile body floor, and `>= 44x44px` touch targets on navigation controls

## Progressive Enhancement

Zero frameworks, zero build steps, zero CDNs, zero remote font requests (Castoro is self-hosted locally in `assets/fonts/`). If JavaScript is disabled in the browser, all 8,832 entries, tables, cross-references, glossaries, and volume navigation links continue to work natively.

## Usage & Deployment

Unzip the archive and open `index.html` directly in any web browser, or upload the `puranic-encyclopaedia/` directory to any static web host (GitHub Pages, Apache, Nginx, etc.).
