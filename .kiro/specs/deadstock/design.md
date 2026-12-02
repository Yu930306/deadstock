# Design: Deadstock

## Overview

Deadstock is a static single-page web application. One HTML file, one
stylesheet, two JavaScript modules (data + app logic). No build step, no
backend, no runtime network calls. State lives in `localStorage` under the
key `deadstock.v1`. The app is deployed on GitHub Pages from the repository.

## Architecture

```
app/
  index.html   — app shell, all views, templates
  styles.css   — graveyard theme, responsive layout
  data.js      — fabric library, pricing rules, seed inventory
  app.js       — state, rendering, resurrect flow, bundles, persistence
```

- **State shape**: `{ items: Item[], bundles: Bundle[], seq: number }`.
  An `Item` is `{ id, name, fabric, composition, weight, cost, currency,
  ageDays, size, status, listing: {title, story, price} | null,
  soldPrice: number | null, createdAt }`.
  A `Bundle` is `{ id, itemIds, name, price, status }`.
- **Status machine**: `DEAD → LISTED → RESURRECTED`. A listed item can go
  back to DEAD (unlist). A resurrected item is terminal.
- **Pricing rule** (`data.js`): suggested price = cost × fabric-tier markup
  (wool/cashmere 2.2×, cotton/linen 1.9×, leather 2.4×, other 1.8×), then an
  age discount (90–180d: 0%, 181–365d: 10%, 365+d: 20%), floored at
  cost × 0.8 and rounded to the nearest whole unit. Bundle price = sum of
  suggested prices × 0.9.
- **Listing copy engine** (`app.js`): template-based, driven by the fabric
  library in `data.js`. Each fabric entry carries: display name, feel words,
  a story sentence, and a care line. Copy never invents composition or
  weight; unknown fabrics fall back to a neutral template marked
  "unverified".
- **Bundle optimizer** (`app.js`): scores pairs/triples by (a) same size run,
  (b) top + bottom pairing, (c) shared fabric story; returns the top 3
  suggestions with the highest combined score.

## UI Structure

- **Header**: wordmark "DEADSTOCK", tagline "Dead stock, back to life.",
  stats strip (dead units, dead value, resurrected, recovered).
- **Views** (tab navigation, no router):
  1. **Dashboard**: KPI cards + age-bucket bars + recent resurrections.
  2. **The Graveyard**: filter (All / Dead / Listed / Resurrected), sort
     (age, value), tombstone card grid, add-item form.
  3. **Bundles**: suggested bundles + accepted bundles.
  4. **About**: what the app does, how Kiro was used, data controls
     (export/import/reset).
- **Tombstone card**: name, fabric + composition, cost, age in days, status
  ribbon, actions (Resurrect / Mark sold / Unlist / Edit / Delete).
- **Resurrect modal**: shows generated title, story, suggested price; the
  user can edit copy and price before confirming.

## Visual Design

- Palette: background `#0b0a08` (near-black), surface `#16130f`,
  bone `#e8e2d5`, muted `#9a917f`, ember `#e07830`, moss `#7a8b6f`.
- Type: display serif (Georgia, "Times New Roman", serif) for headings and
  the wordmark; system sans for body and numbers.
- Motifs: fog gradients (radial, low opacity), tombstone cards with rounded
  tops, thin ember rules, "R.I.P." / "RISEN" status stamps, subtle grain via
  layered gradients. No external images or fonts (self-contained).
- Responsive: single column under 720px; tombstone grid collapses to one
  column; no horizontal scrolling at 360px.

## Kiro Integration

- **Specs**: this design, `requirements.md`, `tasks.md` under
  `.kiro/specs/deadstock/`.
- **Steering**: `.kiro/steering/product.md` (what the product is and is not),
  `structure.md` (file layout and conventions),
  `tech.md` (vanilla JS, no build, no runtime network).
- **Agent hooks** (`.kiro/hooks/`): `listing-generator.json` runs the
  listing generator whenever an item is added; `validate-listing.json`
  checks a listing for invented fabric claims before it can be marked
  LISTED.
- **MCP** (`.kiro/settings/mcp.json` + `mcp/fabric-server.js`): a local
  fabric-library MCP server (stdio JSON-RPC) that serves fabric entries to
  Kiro sessions, so copy generation always grounds in the same library the
  app uses.

## Testing

- Manual test checklist in `tasks.md` (load, seed, add, resurrect, sell,
  bundle, export/import, mobile 360px, empty states).
- No test framework: the app is dependency-free by design; verification is
  a scripted click-through plus a `node --check` on JS files.
