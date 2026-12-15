HEARTTRACK PWA — SETUP GUIDE

WHAT IT DOES
- Installable Android PWA shell.
- Local-first food, drink, exercise and lab diary.
- Voice dictation where browser supports Web Speech API (Chrome Android recommended).
- Food photo preview while adding an entry; the image itself is not retained or synced.
- Manual nutrition fields; blank values are not invented.
- Today, 7-day and 30-day summaries; CSV and JSON backup.
- Optional append-only Google Sheets sync using included Code.gs.

LIMITATIONS
This is a functional starter tracker, not an AI dietitian or medical device. It does not identify foods from photos or automatically calculate nutrition from free text. Enter descriptions, portions and nutrition values from labels or a reliable nutrition database. Food flags are simple keyword reminders, not a validated inflammation score. Only repeat blood tests show lipid changes.

1. GOOGLE SHEETS SETUP
- Create a new Google Sheet in your own account.
- Extensions > Apps Script. Replace the editor with Code.gs from this package.
- Replace SECRET with a long random string (32+ characters). Keep it private.
- Save; Deploy > New deployment > Web app.
- Execute as: Me. Who has access: Anyone. Authorize and deploy.
- Copy the deployment URL ending /exec.

SECURITY NOTE: This starter connector uses a shared secret embedded in the private PWA and a publicly reachable Apps Script endpoint. Anyone who obtains both URL and secret could submit rows. Do not publish the app bundle with your secret or store highly sensitive medical records. A production version should use Google OAuth and a secure backend.

2. HOST THE PWA OVER HTTPS
A PWA needs HTTPS (or localhost) for service workers and installation. Upload index.html, manifest.webmanifest, sw.js and icon.svg to an HTTPS static host such as GitHub Pages, Netlify or Cloudflare Pages. Do not upload Code.gs or your secret to a public repository.

3. CONNECT
Open the hosted app > Settings > paste Apps Script /exec URL and secret > Save settings > Test connection. Add entries as normal, then tap Sync unsent entries. Browser no-CORS writes cannot be confirmed by the app; open your Google Sheet and verify the rows arrived.

4. INSTALL ON ANDROID
Open the hosted HTTPS URL in Chrome on Android. Use the Install app prompt if shown; otherwise Chrome ⋮ > Install app or Add to Home screen. Confirm. Open HeartTrack from your app drawer. Allow microphone permission for dictation. The browser must support speech recognition.

5. DAILY USE
Add each meal/snack/drink and portion. For more accurate totals, enter nutrition values from product labels or a reliable database. Add Exercise entries for minutes/steps. Enter blood results under Lab results. Generate Today/7-day/30-day reports. Export CSV/JSON backups regularly.

PRIVACY & HEALTH
Local data is stored in this browser profile; clearing browser data may delete it. Food photos are only previewed during entry and are not retained or uploaded. Do not enter passwords or government IDs. Do not change medication based on app summaries. With previously reported triglycerides above 500 mg/dL, maintain prompt clinician follow-up; severe upper abdominal pain, especially with vomiting, needs urgent medical assessment.
