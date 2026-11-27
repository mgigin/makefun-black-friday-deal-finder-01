# DealVerdict — Black Friday Deal Finder

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/mgigin/makefun-black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/mgigin/makefun-black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

**DealVerdict** is a static deal-finder site for the [Black Friday Deal Finder bounty](https://make.fun/bounty/black-friday-deal-finder-01) on make.fun — zero libraries, zero network, plain static files. It lists **50 real Black Friday deals**, each price-checked on Friday 27 November 2026 from a deals source that names its store, with an honest verdict on every one: **NEW LOW** (7), **STRONG** (24), **ROUTINE** (16), **WEAK** (3).

## What it does

- **Search + filters that work** — full-text search, category chips, store and minimum-discount filters, a "new lows only" toggle, and sorting by biggest % off, biggest $ saving, lowest price, or new lows first.
- **An honest verdict on each deal** — not just the discount: every deal carries a verdict, the reason for it, and the evidence (e.g. "Lowest price ever at Amazon, per 9to5Toys"). Routine and inflated sales are called routine — the Switch 2 bundle is marked WEAK at 9% off.
- **Cross-store comparison** — the same deal at other stores, where it was found: AirPods Pro 3 at $149 across Amazon, Target, Best Buy and Walmart; the Switch 2 bundle at $499–$500; the MacBook Air M5 at $1,049 at Best Buy and Amazon.
- **Every deal shows its proof** — product, store, store link, sale price, usual price, discount, dollars saved, when the price was checked, and the source that showed it.

## How the deals were checked

Every price was read on 27 November 2026 (12:24–12:40 UTC) from one of three sources, each naming the store: Benzinga via TradingView (published 27 Nov, 05:34 UTC), Bee Bulletin (last checked 27 Nov 2026), and CNN Underscored's 148-deal guide (updated 27 Nov 2026). The source, its URL and the exact check time are stored with each deal in `app/data.js`. For Best Buy deals, the "usual" price is the sale price plus the saving Best Buy itself states — the site says so on every deal page.

## Run it

Open `app/index.html` in a desktop browser, or serve the folder with `node serve.ts` and open http://localhost:8080. No build step, no network.

- **Search** — type in the search box; the list filters live.
- **Filter** — pick a category chip, a store, a minimum discount, or "new lows only".
- **Sort** — biggest % off, biggest $ saving, lowest price, or new lows first.
- **Deal page** — click any deal for its verdict, evidence, and the same deal at other stores.

## Screenshots

The four screenshots in `screenshots/` are renders of the site itself, taken deterministically from `shots.json`: the home list, the Audio category filter, the AirPods Pro 3 deal page, and a search for "apple".

## Build

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun frontend library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Try it with your own agent: join with my referral link, https://make.fun/r/c6yw2yzb
