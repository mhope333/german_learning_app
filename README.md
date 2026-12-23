# ⛪⚽ Kölsch & Kicker

A small, gamified German trainer for **A1–A2** learners who want to chat with a German (Cologne-area) family: over dinner, about football, golf and tennis, and about work.

It is an installable **Progressive Web App**. It works offline, has no accounts and no backend, and keeps your progress in your own browser.

## Features

| Mode | What it does |
| --- | --- |
| 🃏 **Flashcards** | Spaced repetition (simplified SM-2). Due reviews come first, then up to *N* new words a day. Rate each card Again / Hard / Good / Easy. Choose German→English, English→German, or mixed. |
| ❓ **Quizzes** | 10-question multiple choice. Topic quizzes mix hand-written real-life scenarios ("Your father-in-law asks *Wie steht's?*…") with generated vocab questions. Each grammar topic has its own quiz, and after answering you can tap **📖 See the rule**. |
| 📚 **Grammar** | 14 topics from A1 to A2: gender patterns, plurals, present tense, separable verbs, pronouns and possessives, accusative and dative, modal verbs, Perfekt, word order, two-way prepositions, Präteritum, reflexive verbs, adjective endings, and comparatives. Each topic has a **rule guide** (tables, examples, tips and common traps) and an untimed **practice mode**. In practice, tap **📖 Rule** at any time to see the rule in a popup. Missed questions come back a few questions later, and the summary lists them with their rules. Practice earns no XP, so you can peek freely. **Mixed practice** draws 20 questions from every topic. |
| ✍️ **Fill in the blank** | Type the missing word in a sentence. One set of vocabulary sentences, plus 11 grammar sets that match the grammar topics. Each question has a 💡 hint, `ae`/`oe`/`ue`/`ss` spellings and capitals are accepted, and the vocabulary set gives one free retry for a near-miss typo. After each answer you can tap **📖 See the rule**. Scoring is the same as a quiz (+10 XP per correct answer, +20 for finishing, +50 for a perfect round) and counts toward quiz achievements. |
| 🎭 **Role-play** | Two scenes: **meeting the parents** and **at the Brauhaus**, 7 turns each. Choose what to say; each reply is graded 🌟 Perfekt, 👍 Okay or 😬 Awkward, with a short explanation and a better phrasing. Earns +10 / +5 XP per turn, +20 for finishing and +50 for an all-Perfekt run. English translations are hidden until you switch them on. |
| ⚡ **Der/Die/Das Blitz** | 60 seconds to pick the right article for as many nouns as possible. Combos build a score multiplier (up to ×4). Afterwards you get a list of the words you missed, each with its gender pattern when a reliable one applies (for example -ung, compounds, or an exception to the -e rule), plus a link to the full gender guide. |
| 📖 **Word lists** | Browse every deck, with plurals, examples, notes and how well you know each word. |
| 🏆 **Progress** | XP and levels (Neuling → Weltmeister), a daily XP goal and streak, a 12-week heatmap, 19 achievements and mastery per topic. |

There are about 400 words across 8 topics: family and the in-laws, food and dinner, small talk, sports, work and tech, daily life, travel, and **Cologne & Kölsch** (the cathedral, Rhine, carnival, food and beer).

Learning content uses **standard German (Standarddeutsch/Hochdeutsch)**, not Kölsch dialect. The Cologne theme is cultural; “Kölsch” in this app refers to the beer. Ordinary informal expressions are included, but dialect vocabulary and sayings are not taught.

🔊 buttons use only on-device **German (Germany), `de-DE`** speech-synthesis voices. “Local” means on-device, not a local dialect. If none is available, the app shows a message instead of using a remote voice or another German locale. Install a German (Germany) voice through your device's speech/accessibility settings and try again.

Voice pronunciation and accent are supplied by the device; a language tag cannot certify accent quality. Austrian and Swiss standard German are not inherently dialect, but those locales are excluded to keep the pronunciation target consistent.

Keyboard shortcuts:
- Flashcards: `Space` reveals the answer, `1`–`4` rate the card.
- Quiz: `1`–`4` answer, `Enter` goes to the next question.
- Grammar practice: `1`–`4` answer, `R` opens the rule, `Enter` goes to the next question, `Esc` closes the rule.
- Fill in the blank: `Enter` checks your answer and then goes to the next question.
- Role-play: `1`–`3` choose a reply, `Enter` continues. Focused links and buttons keep their normal Enter/Space behavior.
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
- Topic scenarios live in `src/data/questions.ts`. Every `answer` must be one of the `options`.
- Grammar topics live in `src/data/grammar/<topic>.ts`, and `src/data/grammar/index.ts` sets their order. Each topic uses `defineSet` to declare its rules (built from `p`, `table`, `ex`, `tip` and `trap` blocks; `**bold**` is supported) and its questions. Every question names the rule key it practises, and TypeScript rejects unknown keys. Question IDs are numbered in order, so add new questions at the end.
- Fill-in-the-blank grammar sets live in `src/data/fill/grammar.ts`, written with the `f(rule, sentence, hint, answer, explanation?, translation?)` helper. Put `___` where the blank goes, keep the answer out of the sentence, and make sure the hint leaves only one acceptable answer (pass an array for several). The "Words in sentences" set in `src/data/fill/words.ts` is generated from vocabulary examples plus a few handwritten sentences.
- Role-play scenes live in `src/data/roleplay/<scene>.ts`, registered in `src/data/roleplay/index.ts`. Each `turn` has one NPC line and exactly three replies: great, ok and awkward (shuffled when played). `{name}` is replaced by the name from Settings.
- Blitz gender hints come from `src/lib/genderHints.ts`. A hint only appears when the word actually follows the pattern; otherwise it is flagged as an exception or no hint is shown.
- Avoid marking grammatical variants wrong: state when a question specifically asks for neutral word order, a particular case or a particular verb. Gender suffix rules are not rules for every word ending in the same letters.
- `src/data/content.test.ts` checks the content (unique IDs, nouns have genders, answers appear among options, every grammar question links to a rule and every rule is practised, and so on), so run `npm test` after editing.

## Privacy & security

- **No backend, no accounts, no analytics, no third-party requests.** Progress is stored in `localStorage` on your device. Use **Settings → Export** to back it up or move it to another device.
- New profiles start with no name; adding one in Settings is optional. Existing saved names are preserved.
- Imported backups are size-limited and rebuilt field by field. Unknown keys and values are dropped.
- Malformed URL encoding shows an error with a link home rather than crashing the app; saved progress is unaffected.
- Production builds ship a strict Content-Security-Policy (`default-src 'self'`, no inline scripts).
- `npm audit` reports moderate advisories in `workbox-build`'s transitive dependencies (`glob`/`minimatch`). They are only used at **build time** to generate the service worker, and none of that code ships to the browser.
- As of 2026-12-14, the latest `vite-plugin-pwa` and `workbox-build` releases have no patched versions within their declared dependency ranges. `npm audit fix --force` proposes a major PWA-plugin downgrade, so the existing toolchain is retained pending a compatible upstream fix. `npm audit --omit=dev` reports no runtime advisories.

## Ideas for later

More role-play scenes (a Stammtisch, a doctor's visit, a football match), a listening mode, speaking practice, lives/hearts, a football-league theme (promotion and relegation by weekly XP), and an optional AI conversation partner.

Grammar follow-ups:
- **Weak-spots review:** practice mode doesn't remember anything between sessions. Save which rules you miss and offer a "revise my weak spots" session.
- **Rules beyond grammar quizzes:** show the same rule popup in flashcards and Blitz, for example for verb and plural notes.
- **More grammar topics:** genitive, passive, subjunctive (`würde`) phrases and relative clauses (A2→B1).
- **A gentler Grammatik-Guru:** the achievement now needs 100% in all 14 grammar quizzes. Consider lowering it or adding a smaller milestone such as "5 grammar quizzes".

## Tech

React 19 + TypeScript + Vite, `vite-plugin-pwa` (Workbox), Vitest, oxlint. There is no runtime dependency beyond React.
