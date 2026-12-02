# Implementation Plan: Deadstock

> Built with Kiro using spec-driven development. Each task is small enough
> for one Kiro agent session. Check off tasks as they are completed and
> verified in the browser.

## 1. Project skeleton

- [x] 1.1 Create repo structure: `app/`, `.kiro/specs/deadstock/`,
  `.kiro/steering/`, `.kiro/hooks/`, `.kiro/settings/`, `mcp/`, `docs/`
- [x] 1.2 Write `requirements.md`, `design.md`, `tasks.md`
- [x] 1.3 Write steering docs (`product.md`, `structure.md`, `tech.md`)
- [x] 1.4 Write hook configs and MCP server config
- [x] 1.5 Add `README.md`, MIT `LICENSE`, `.gitignore` (must NOT ignore `.kiro`)

## 2. Data layer (`app/data.js`)

- [x] 2.1 Fabric library: 8 entries (wool, cashmere blend, cotton, linen,
  leather, acetate blend, silk, denim) with display name, feel words,
  story sentence, care line, markup tier
- [x] 2.2 Pricing rules: markup by fabric tier, age discount curve,
  cost × 0.8 floor, round to whole unit
- [x] 2.3 Seed inventory: 8 items (anonymized menswear deadstock:
  hunting jacket, hoodie, cardigan, leather jacket, linen trousers,
  knit polo, wool overshirt, cotton tee) with realistic fabric, cost,
  age, size
- [x] 2.4 Verify with `node --check app/data.js`

## 3. App shell and theme (`app/index.html`, `app/styles.css`)

- [x] 3.1 HTML shell: header + stats strip, tab nav (Dashboard /
  Graveyard / Bundles / About), view containers, resurrect modal,
  add/edit form
- [x] 3.2 Graveyard theme CSS: palette, tombstone cards, fog gradients,
  status stamps, responsive breakpoints (720px, 360px)
- [x] 3.3 Verify: page renders with no console errors, no horizontal
  scroll at 360px

## 4. State and persistence (`app/app.js`)

- [x] 4.1 State load/save to `localStorage` key `deadstock.v1`; seed on
  first run; schema version guard
- [x] 4.2 Render functions: dashboard KPIs + age buckets, graveyard grid
  (filter + sort), bundle list
- [x] 4.3 Add / edit / delete item with validation and inline errors

## 5. Resurrect flow

- [x] 5.1 Listing generator: title + story + suggested price from fabric
  library and pricing rules; unknown fabric falls back to neutral
  template marked "unverified"
- [x] 5.2 Resurrect modal: show generated listing, allow editing copy and
  price, confirm → status LISTED
- [x] 5.3 Mark sold: prompt for actual sale price → status RESURRECTED,
  recovered revenue updates
- [x] 5.4 Unlist: LISTED → DEAD

## 6. Bundle optimizer

- [x] 6.1 Scoring: same size run, top + bottom pairing, shared fabric
  story; return top 3 suggestions
- [x] 6.2 Bundle price = sum of suggested prices × 0.9, displayed per bundle
- [x] 6.3 Accept bundle → bundle recorded, items flagged; empty state
  when fewer than 2 candidates

## 7. Data controls

- [x] 7.1 Export JSON download; import JSON with validation; reset to
  seed data (with confirm)

## 8. Verification checklist (manual, in browser)

- [x] 8.1 Fresh load seeds 8 items; dashboard figures match hand-computed
  totals
- [x] 8.2 Add item → appears as DEAD; invalid cost shows inline error
- [x] 8.3 Resurrect → listing generated, price follows the pricing rule;
  edit copy → saved; mark sold → recovered revenue increases
- [ ] 8.4 Bundles: at least one suggestion appears; accept → dashboard
  reflects it
- [x] 8.5 Reload page → state persists; export → import round-trips
- [ ] 8.6 Mobile 360px: no horizontal scroll, all buttons reachable
- [ ] 8.7 No console errors on any view; no external network requests

## 9. Submission prep

- [ ] 9.1 Deploy to GitHub Pages; confirm the live URL loads for an
  anonymous visitor
- [ ] 9.2 Record demo video (< 3 min, YouTube public) per `docs/DEMO-SCRIPT.md`
- [ ] 9.3 Write Devpost submission text per `docs/SUBMISSION-DRAFT.md`
- [ ] 9.4 Publish Social Blitz post (starts with #KiroweenHackathon26)
  and a blog post (Bonus Blog)
