# Japan Go

A phone-friendly web app for learning enough Japanese to chat with people you meet. No build step and no server: plain HTML, CSS and JavaScript. Progress is saved in the browser.

## What's in it

- **Learn**: 11 units (117 phrases) from first greetings to swapping contacts. Each unit is split into short lessons: see and hear a phrase, then get quizzed on it (meaning, saying it, listening, building the sentence from tiles).
- **Skip ahead**: every unit has a "Test out" quiz; 80% or better completes the unit. The welcome screen and Settings offer a placement test that runs these in order until you miss. Inside a lesson, "I know this" skips the teaching and moves the phrase to a longer review gap if you then answer it right.
- **Review**: spaced repetition. Phrases come back after 10 minutes, 1 day, 3 days, 1 week, 2 weeks, 1 month, 2 months, 4 months; a miss moves a phrase back two steps.
- **Talk**: one practice conversation per unit where you pick your reply.
- **Kana**: a reading track for hiragana and katakana (all basic, marked and blended characters, katakana's foreign sounds, and 20 real words per script). Same lessons, "I know this", per-unit "Test out" and spaced review as the phrases, plus a "Test out of it" run for a whole script and a tap-to-hear chart.
- **Phrases**: searchable phrasebook with audio.
- Audio uses the device's built-in Japanese voice (Web Speech API). Works offline once loaded (service worker) and can be added to the home screen.

## Run it

Any static file server works:

```
python3 -m http.server 8000
```

Then open http://localhost:8000. To host it, serve the repository root as static files (GitHub Pages, Netlify, Cloudflare Pages).

## Layout

```
index.html            page shell and bottom navigation
css/styles.css        all styling (light and dark)
js/curriculum.js      all course content (data only)
js/kana.js            kana track content: hiragana and katakana units, words and charts (data only)
js/app.js             app logic: state, speech, quizzes, review, screens, router
sw.js                 offline cache (bump CACHE when files change)
manifest.webmanifest  home-screen install info
```

## Content format (`js/curriculum.js`)

`window.CURRICULUM = { units: [...], dialogues: [...] }`

### Unit

```js
{
  id: "greet",                 // unique, never change once shipped (progress is keyed on it)
  title: "First words",
  goal: "Say hello, thank people, and say goodbye.",
  items: [ /* phrases */ ]
}
```

Units appear in array order. Each unlocks when the one before it is complete. Lessons are made automatically by splitting `items` into groups of about five.

### Phrase (item)

```js
{
  id: "i5",                              // unique across ALL units, never reuse or change
  jp: "アメリカから来ました",              // as normally written
  kana: "アメリカからきました",            // reading; only needed when jp contains kanji (also used for audio)
  ro: "amerika kara kimashita",          // romaji, long vowels written out (ou, uu, ii)
  en: "I'm from America",                // meaning; must be unique within the unit (it is a quiz answer)
  note: "Swap in your country: ...",     // optional tip shown on the teaching card
  parts: ["アメリカ", "から", "来ました"]   // optional word tiles; joined they must equal jp exactly
}
```

### Dialogue

```js
{
  id: "dl-intro", unit: "intro", title: "Meeting someone at a bar",
  scene: "The person next to you at the counter turns and smiles.",
  lines: [
    { who: "them", jp: "...", ro: "...", en: "...", note: "optional stage direction", fast: true /* optional: spoken quickly */ },
    { who: "you", prompt: "optional instruction", options: [
      { jp: "...", ro: "...", en: "...", ok: true },          // exactly one option has ok: true
      { jp: "...", ro: "...", en: "...", why: "shown when picked" }
    ] }
  ]
}
```

A dialogue unlocks when its unit is complete. Only use phrases from that unit or earlier ones in the correct replies.

## Kana format (`js/kana.js`)

`window.KANA = { scripts: [ { id: "hira" | "kata", title, sample, blurb, units, chart } ] }`

Kana units have the same shape as phrase units and are saved the same way (`lessons`, `testedOut`, `items`), so ids must never change. Units unlock in order within their own script and never block the phrase course. A unit may set `lessonSize` (default 5).

```js
{ id: "h-ka", k: "hira", jp: "か", ro: "ka", note: "optional tip" }             // character
{ id: "kw-biiru", k: "kata", jp: "ビール", ro: "biiru", en: "Beer", note: "..." } // word (has en)
```

Characters are generated from the row tables at the top of the file (ids `h-<key>` / `k-<key>`); words are listed in `HIRA_WORDS` / `KATA_WORDS` (ids `hw-<romaji>` / `kw-<romaji>`). Kana quizzes only use answers from the same script and never offer two choices that sound the same (じ/ぢ, お/を). `chart` is a list of `{ title, cols, cells: [itemId | null] }` grids.

## Saved progress (`localStorage["japango.v1"]`)

```js
{
  v: 1,
  onboarded: true,
  items:     { "g1": { box: 2, due: 1764740000000, right: 3, wrong: 1 } }, // box = review step, due = ms timestamp
  lessons:   { "greet:0": true },      // "<unitId>:<lessonIndex>"
  testedOut: { "greet": true },
  dialogues: { "dl-greet": 100 },      // best first-try score, percent
  xp: 42,
  streak:    { count: 3, last: "2026-12-03" },
  settings:  { romaji: true, rate: 0.85, autoplay: true }
}
```

Settings has copy/paste of a progress code to move progress between devices.
