# ⛪⚽ Kölsch & Kicker

A small, gamified German trainer for **A1–A2** learners who want to chat with a German (Cologne-area) family: over dinner, about football, golf and tennis, and about work.

It is an installable **Progressive Web App**. It works offline, has no accounts and no backend, and keeps your progress in your own browser.

## Features

| Mode | What it does |
| --- | --- |
| 🃏 **Flashcards** | Spaced repetition (simplified SM-2). Due reviews come first, then up to *N* new words a day. Rate each card Again / Hard / Good / Easy. Choose German→English, English→German, or mixed. |
| ❓ **Quizzes** | 10-question multiple choice. Topic quizzes mix hand-written real-life scenarios ("Your father-in-law asks *Wie steht's?*…") with generated vocab questions. Six grammar quizzes cover articles, present tense, cases, modal verbs, Perfekt and word order. |
| ⚡ **Der/Die/Das Blitz** | 60 seconds to pick the right article for as many nouns as possible. Combos build a score multiplier (up to ×4). Afterwards you get a list of the words you missed and the gender rules of thumb. |
| 📖 **Word lists** | Browse every deck, with plurals, examples, notes and how well you know each word. |
| 🏆 **Progress** | XP and levels (Neuling → Weltmeister), a daily XP goal and streak, a 12-week heatmap, 19 achievements and mastery per topic. |

There are about 400 words across 8 topics: family and the in-laws, food and dinner, small talk, sports, work and tech, daily life, travel, and **Cologne & Kölsch** (the cathedral, Rhine, carnival, food and beer).

Learning content uses **standard German (Standarddeutsch/Hochdeutsch)**, not Kölsch dialect. The Cologne theme is cultural; “Kölsch” in this app refers to the beer. Ordinary informal expressions are included, but dialect vocabulary and sayings are not taught.

🔊 buttons use only on-device **German (Germany), `de-DE`** speech-synthesis voices. “Local” means on-device, not a local dialect. If none is available, the app shows a message instead of using a remote voice or another German locale. Install a German (Germany) voice through your device's speech/accessibility settings and try again.

Voice pronunciation and accent are supplied by the device; a language tag cannot certify accent quality. Austrian and Swiss standard German are not inherently dialect, but those locales are excluded to keep the pronunciation target consistent.

Keyboard shortcuts:
- Flashcards: `Space` reveals the answer, `1`–`4` rate the card.
- Quiz: `1`–`4` answer, `Enter` goes to the next question.
- Blitz: `1`/`2`/`3` for der/die/das.

## Running it locally

Requires Node 22.12+ (CI uses Node 24).

```sh
npm install
npm run dev        # http://localhost:5173
npm test           # unit tests (Vitest)
npm run lint       # oxlint
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build (service worker + CSP active)
```

## Deploying (GitHub Pages)

`.github/workflows/deploy.yml` lints, tests and builds on every push to `main`, then deploys `dist/` to GitHub Pages. It sets `BASE_PATH=/<repo-name>/` so asset paths work under `https://<user>.github.io/<repo-name>/`.

One-time setup: in the repo, go to **Settings → Pages → Source** and choose **GitHub Actions**.

### Installing it on your phone or computer

Installing puts an app icon on your home screen. The app then opens full-screen without browser bars and works offline. Nothing comes from an app store; it is the same website, saved as an app.

- **iPhone / iPad (Safari):** open the site, tap the **Share** button (square with an up arrow), scroll down, tap **Add to Home Screen**, then **Add**.
- **Android (Chrome):** open the site, tap the **⋮** menu (top right), then **Install app** (or **Add to Home screen**), and confirm.
- **Mac / Windows (Chrome or Edge):** click the install icon (a monitor with a down arrow) at the right of the address bar, then **Install**.
- **Mac (Safari 17+):** **File → Add to Dock**.

Open the app once while online so it can cache itself. After that it works without a connection. Progress is stored on that device only, so use **Settings → Export backup** and **Import backup** to move it between devices.

## Adding or editing content

Vocabulary lives in `src/data/vocab-<topic>.ts` and uses a small helper:

```ts
const { noun, verb, adj, phrase } = deck('sports');

noun('Mannschaft', 'f', 'Mannschaften', 'team', { ex: ['Unsere Mannschaft hat gewonnen.', 'Our team won.'] }),
verb('gewinnen', 'to win', { level: 'A2', note: 'Perfekt: hat gewonnen' }),
phrase('Wie steht es?', "What's the score?"),
```

- Write nouns **without** their article. Gender is `'m' | 'f' | 'n' | 'pl'`, and the plural is the full form or `''`.
- Keep German teaching text and examples in standard German. Use single-gender nouns for article drills: this deck uses `das Notebook` rather than `Laptop`, for which [Duden accepts both der and das](https://www.duden.de/rechtschreibung/Laptop).
- IDs come from the German text (`sports-mannschaft`, `sports-verb-gewinnen`). Changing the German text resets that card's progress.
- The standard-German replacements for former dialect cards, and the Notebook replacement, have new IDs and start as new cards. Existing XP, settings and unrelated card reviews are retained.
- Grammar quizzes and topic scenarios live in `src/data/questions.ts`. Every `answer` must be one of the `options`.
- Avoid marking grammatical variants wrong: state when a question specifically asks for neutral word order, a particular case or a particular verb. Gender suffix rules are not rules for every word ending in the same letters.
- `src/data/content.test.ts` checks the content (unique IDs, nouns have genders, answers appear among options, and so on), so run `npm test` after editing.

## Privacy & security

- **No backend, no accounts, no analytics, no third-party requests.** Progress is stored in `localStorage` on your device. Use **Settings → Export** to back it up or move it to another device.
- New profiles start with no name; adding one in Settings is optional. Existing saved names are preserved.
- Imported backups are size-limited and rebuilt field by field. Unknown keys and values are dropped.
- Malformed URL encoding shows an error with a link home rather than crashing the app; saved progress is unaffected.
- Production builds ship a strict Content-Security-Policy (`default-src 'self'`, no inline scripts).
- `npm audit` reports moderate advisories in `workbox-build`'s transitive dependencies (`glob`/`minimatch`). They are only used at **build time** to generate the service worker, and none of that code ships to the browser.
- As of 2026-12-14, the latest `vite-plugin-pwa` and `workbox-build` releases have no patched versions within their declared dependency ranges. `npm audit fix --force` proposes a major PWA-plugin downgrade, so the existing toolchain is retained pending a compatible upstream fix. `npm audit --omit=dev` reports no runtime advisories.

## Ideas for later

Fill-in-the-blank sentences, role-play dialogues (meeting the parents, at the Brauhaus), a listening mode, speaking practice, lives/hearts, a football-league theme (promotion and relegation by weekly XP), and an optional AI conversation partner.

## Tech

React 19 + TypeScript + Vite, `vite-plugin-pwa` (Workbox), Vitest, oxlint. There is no runtime dependency beyond React.
