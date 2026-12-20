# OpenFrontier Labs (`openfrontierlabs.tech`)

Static editorial studio website for **OpenFrontier Labs** — an engineering-led AI systems, financial document intelligence, PostgreSQL RLS, and BI studio based in Guwahati, Assam, India.

## Structure
- **Root Pages (10)**: `index.html`, `services.html`, `systems.html`, `process.html`, `research.html`, `about.html`, `privacy.html`, `terms.html`, `security.html`, `404.html`
- **Field Notes (`notes/`, 6)**: `coordinate-pdf-parsing.html`, `anti-wrapper-rag-latency.html`, `postgres-engine-rls.html`, `yolov8-edge-calibration.html`, `arima-chronological-forecasting.html`, `macos-endpoint-persistence.html`
- **Data Catalogs (`assets/js/data/`)**: `services_catalog.js`, `systems_catalog.js`, `process_catalog.js`, `research_catalog.js`, `about_catalog.js`, `projects_data.js`, `experience_data.js`, `skills_data.js`
- **UI & Editorial Runtime (`assets/js/ui/` & `assets/js/core/`)**: `script.js`, `studio_editorial.js`, `editorial_art.js`, `notch_navbar.js`, `logo_pivot.js`, `studio_badges.js`, `reactive_grid.js`, `radar_cursor.js`, and page renderers (`*_page.js`)
- **Editorial Art (`assets/images/editorial/`)**: 32 alpha-preserving WebP plates (16 Cream/Obsidian pairs)
- **Standards & Discovery**: `sitemap.xml`, `robots.txt`, `llms.txt`, `manifest.json`, `.well-known/security.txt`, `CNAME`

## Verification
Run the automated HTML, link, security, SEO, and asset validation suite:

```bash
python3 tests/test_html_syntax.py
```
