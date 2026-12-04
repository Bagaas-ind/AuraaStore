# Nationwide outlet data

JasDor is intended to support outlets across Indonesia, not only Tangerang. Outlet data must be loaded from an authorized, maintainable source rather than copied from a handful of local demo records.

## Official brand sources reviewed

- Kopi Kenangan: https://kenanganglobal.com/id/outlets — its public locator states 1,400+ stores and exposes city, outlet name/address, map link, and opening hours. The public page does not publish a documented third-party API contract.
- Fore Coffee: https://fore.cafe/id/lokasi-store/ — official store locator. Fore's 2025 annual/sustainability reporting describes a nationwide footprint across 22 provinces and 47 cities. The public locator does not publish a documented third-party API contract.
- TOMORO Coffee: https://www.tomoro-coffee.com/ — official brand site. A public, documented nationwide outlet API was not found during this review.

## Integration policy

1. Do not invent an API endpoint, scrape private mobile-app endpoints, bypass access controls, or treat undocumented website internals as a stable API.
2. Request written partner/API access from each brand. Ask for endpoint documentation, authentication, permitted caching/redistribution, outlet IDs, coordinates, operating hours, status, pagination, rate limits, and change notifications.
3. Until authorized feeds are available, label bundled records as demo/curated data and provide official locator links so customers can verify the latest outlet information.
4. Normalize authorized feed records to a common shape: brand, external outlet ID, province, city/regency, outlet name, address, latitude, longitude, opening hours, operational status, source URL, and last-synced timestamp.
5. Keep API credentials on a backend. Never put private keys or partner tokens in Vite/client-side environment variables.

## Current implementation status

- The existing bundled `src/data/outlets.ts` is a limited curated sample, not a nationwide directory.
- Nationwide automatic sync is **not implemented** because no official public API contract or partner credentials have been provided.
- The customer UI must not claim that the current sample represents every Indonesian outlet.
- Once official access is granted, implement a backend sync job with pagination, deduplication, caching, stale-data handling, and an admin-visible sync status.

## Cup imagery

Menu cards use cup/glass drink photography from Unsplash as visual placeholders. These are illustrative images, not official brand product photography. Replace them with licensed brand assets when permission is available.
