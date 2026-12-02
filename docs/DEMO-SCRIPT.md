# Deadstock — demo video script (< 3 min)

**Format:** screen recording of the live app (GitHub Pages or local), voiceover in English, no facecam needed. Target length: ~2:30. Record after the Kiro implementation session so the app on screen is the Kiro-built one.

## 0:00–0:15 — The problem
- (Voiceover, over the Graveyard view) "Every fashion brand has a graveyard. Garments that never sold, sitting in a warehouse, losing value every day. Deadstock is a revival studio for small brands — it turns dead inventory back into money."

## 0:15–0:45 — The Graveyard
- Pan across the tombstones. Point at one: "Hunting Jacket. Wool-acetate blend. Dead 412 days. Cost ¥420."
- Show the stats strip: "8 dead units, ¥1,940 of sunk cost. That's the problem, in one number."

## 0:45–1:20 — Resurrect
- Click **Resurrect** on the Hunting Jacket.
- The modal opens with a generated title, story, and price: "The engine writes the listing from the fabric library — title, story, suggested price. ¥739: wool markup, 20% age discount, floored at cost × 0.8."
- Edit the price slightly to show it's editable, then click **List it**.
- "The stamp flips to Listing live. Nothing invented — if the fabric isn't in the library, the engine says so."

## 1:20–1:50 — Bundle the Dead
- Switch to the **Bundles** tab. "Slow movers sell better together. The engine pairs by size run, outfit, and fabric story — 10% off the pair."
- Click **Accept bundle** on the first suggestion.

## 1:50–2:15 — It sold
- Back in the Graveyard, click **Mark sold** on the listed jacket, enter the sale price, confirm.
- Dashboard: "Resurrected: 1. Recovered: ¥739. The tombstone rises."

## 2:15–2:30 — How it was built
- Quick flash of the repo: `.kiro/specs/deadstock/` (requirements, design, tasks), `.kiro/steering/`, the hooks, and `mcp/fabric-server.js`.
- Voiceover: "Built with Kiro — spec-driven development, steering rules, agent hooks, and a fabric-library MCP server that grounds every listing in verified data. Dead stock, back to life."
- End card: repo URL + "Deadstock — Kiroween 2026".

## Recording checklist
- [ ] App running from the final public repo (GitHub Pages) — not a local draft
- [ ] Seed data reset before recording (About → Reset to seed data)
- [ ] 1080p, browser zoom 100%, no other tabs visible
- [ ] Captions on (YouTube auto-captions, then fix)
- [ ] Video set to Public (not Unlisted) before submitting to Devpost
- [ ] Length verified < 3:00
