NEXT3D2 — Independent owner edition

Original application CSS, main HTML and business JavaScript are unchanged.
The old Firebase device authorization was replaced in this separate copy by
local owner password enrollment. No requests are made to the old Firebase.
Local password checking is a casual UI lock, not encryption of ledger records.
Each browser/site has separate credentials and local IndexedDB data.

ANDROID: Host the five application files together on your own HTTPS static
hosting (GitHub Pages / Cloudflare Pages). Open that new URL in Chrome.
Set a password (6+ characters) on first launch, then use Install app / Add to
Home screen if offered. The new site does NOT automatically import old records.
Do not delete browser data for the old site.

COMPUTER: With Python installed, extract this zip, open a terminal in the
extracted directory and run: python -m http.server 8080
Then open http://localhost:8080 in a browser. Keep the terminal running.

Offline: The service worker caches the app after a successful first online
visit. The original image/voucher renderer html2canvas is loaded from its
original CDN; it can work offline only if successfully cached on an online
visit. This CDN library is not bundled. Use HTTPS or localhost.
