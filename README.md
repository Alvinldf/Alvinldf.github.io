# alvinldf.github.io — Personal Portfolio & Bio Hub

Modern, zero-dependency bilingual (`EN` / `ES`) portfolio and mobile `/links/` hub for **Alvin Sulca Vega (`@alvinldf`)**, synchronized with [github.com/Alvinldf](https://github.com/Alvinldf).

## Key Features
- **Bilingual (`EN` / `ES`) + Dark/Light Theme:** Instant client-side switching backed by pre-rendered semantic HTML for SEO.
- **Mobile Social Bio Hub (`/links/`):** Dedicated fast-loading quick-links view for Instagram (`?utm_source=ig&utm_content=link_in_bio`) and YouTube visitors, plus smart `fbclid` URL cleanup.
- **Single Source of Truth (`data/profile.json`):** Drives website content and auto-generates `../Alvinldf/README.md` via `scripts/sync_brand.py`.
- **Analytics Ready:** Paste either an **Umami** `umamiWebsiteId` or **Google Analytics 4** `ga4MeasurementId` inside `data/profile.json` to start recording Instagram, GitHub, and outbound click metrics.

## Local Preview & Sync

```powershell
# Preview locally at http://localhost:8000
C:\Users\Alvinldf\AppData\Local\Python\bin\python.exe -m http.server 8000

# Sync ../Alvinldf/README.md after editing data/profile.json
C:\Users\Alvinldf\AppData\Local\Python\bin\python.exe scripts/sync_brand.py
```
