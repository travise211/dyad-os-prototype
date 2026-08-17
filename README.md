# DYAD OS — franchisee control layer (prototype)

Two linked screens for a DYAD Beverages territory operator:

| File | What it is |
|---|---|
| `index.html` | **Voice console.** Reactive canvas core, push-to-talk speech in, speech out, transcript. |
| `queue.html` | **Decision queue.** One prioritised daily list of every agent's output, Approve / Edit / Skip. |

## Run it

No build step, no dependencies. Any static server:

```bash
python3 -m http.server 8752
```

Then open <http://localhost:8752/>. Opening `index.html` from the filesystem also works, but Chrome
restricts microphone access on `file://` — use a server if you want voice.

## Structure

```
index.html            voice console markup
queue.html            decision queue markup
css/tokens.css        DYAD palette + shared design tokens (single source of truth)
css/console.css       console-only styles
css/queue.css         queue-only styles
js/data.console.js    intent map for the voice console (mock)
js/console.js         canvas core, speech I/O, state machine
js/data.queue.js      agent roster + decision cards (mock)
js/queue.js           queue behaviour, trust tiers, kill switch
assets/               favicon, app icons, Open Graph card
```

Fonts (Fraunces + Inter) load from Google Fonts. Everything else is self-contained.

## Palette

Tokens are lifted from dyadbeverages.com dark mode and live in `css/tokens.css`:

| Token | Value | Role |
|---|---|---|
| `--bg` | `#070E1A` | page |
| `--surface` | `#0C1524` | cards |
| `--accent` | `#00B4FF` | electric — primary action |
| `--ember` | `#FF6B35` | urgent / risk |
| `--gold` | `#F5C542` | this-week priority, Approve tier |
| `--good` | `#34D399` | on pace, Auto tier |

Change a colour once in `tokens.css` and both screens follow.

## Voice support

Speech **output** (`speechSynthesis`) works in every modern browser. Speech **input**
(`SpeechRecognition`) is Chrome/Edge only and routes audio through Google's servers — fine for a
prototype, replace with a proper realtime voice API for production. Typing works everywhere.

Interaction model:

- **Hold** the mic button or the **spacebar** → push-to-talk, release sends.
- **Tap** the mic → hands-free; it submits when you finish a sentence. Tap again to cancel.
- Grabbing the mic while it's talking **barges in** and cuts it off.

## Data

Everything is mock, and every company name in it is fictional. Wiring it up means replacing two
files — `js/data.queue.js` and `js/data.console.js` — with live feeds:

- **GoHighLevel** → pipeline, contacts, calendar
- **QuickBooks** → invoices, AR ageing, P&L
- **Machine telemetry** → cups/week, consumables burn, component wear
- **Route/inventory** → service schedule, truck loads

No API keys, tokens, or credentials are present in this repository, and none are needed to run it.
