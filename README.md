# Deadstock

> **Dead stock, back to life.** A deadstock revival studio for small fashion brands.

Fashion brands sit on billions of dollars of dead stock — garments that never sold and now rot in warehouses. **Deadstock** turns that dead inventory into sellable listings, bundles the slow movers, and tracks recovered revenue.

Built with [Kiro](https://kiro.dev) for **Kiroween 2026** (Costume Contest + Best Startup).

## What it does

- **The Graveyard** — every unsold garment as a tombstone: name, fabric, composition, cost, age, size. Filter by status, sort by age / value / name.
- **Resurrect** — one click generates a listing from the fabric library: title, story, and a suggested price from a transparent pricing rule (fabric-tier markup × age discount, floored at cost × 0.8). Edit anything before it goes live. Unknown fabrics get a neutral template — the engine never invents fabric facts.
- **Bundle the Dead** — the engine pairs slow movers by size run, outfit (top + bottom), and fabric story, at 10% off the pair.
- **Dashboard** — dead units, dead value, resurrected count, recovered revenue, and age buckets.
- **Mark sold** — when a listing sells, the tombstone rises and the revenue counts as recovered.
- **Your data stays yours** — everything lives in localStorage. Export / import JSON, reset to seed data.

## Run it

No build step, no backend, no network calls at runtime. Open `app/index.html` in any browser, or serve the folder:

```bash
npx serve app
# or
python3 -m http.server -d app
```

## How Kiro was used

Deadstock was built with Kiro using spec-driven development:

- **Spec** — requirements, design, and tasks in `.kiro/specs/deadstock/` (`requirements.md`, `design.md`, `tasks.md`).
- **Steering** — product, structure, and tech rules in `.kiro/steering/` (`product.md`, `structure.md`, `tech.md`).
- **Agent hooks** — `listing-generator` and `validate-listing` in `.kiro/hooks/`, which generate and validate listing copy against the fabric library.
- **MCP server** — `mcp/fabric-server.js`, a stdio JSON-RPC server exposing `lookup_fabric` and `list_fabrics`. Kiro calls it so listing copy is grounded in verified fabric data. Test it with `node mcp/fabric-server.js lookup-fabric wool`.

## Project structure

```
deadstock/
├── .kiro/                  # Kiro spec, steering, hooks, MCP settings (required at repo root)
│   ├── specs/deadstock/    # requirements.md, design.md, tasks.md
│   ├── steering/           # product.md, structure.md, tech.md
│   ├── hooks/              # listing-generator.json, validate-listing.json
│   └── settings/mcp.json   # fabric-server wiring
├── app/                    # the app (static, vanilla JS)
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   └── data.js             # fabric library, pricing rules, seed inventory
├── mcp/
│   └── fabric-server.js    # fabric-library MCP server (stdio JSON-RPC)
├── docs/
│   ├── DEMO-SCRIPT.md      # <3-min demo video script
│   └── SUBMISSION-DRAFT.md # Devpost submission write-up draft
└── LICENSE                 # MIT
```

## Pricing rule

| Fabric tier | Markup |
|-------------|--------|
| Wool / cashmere / silk / wool-acetate | × 2.2 |
| Cotton / linen / denim | × 1.9 |
| Leather | × 2.4 |
| Unknown / other | × 1.8 |

Age discount: −10% at 181+ days, −20% at 365+ days. Floor: never below cost × 0.8.

## License

MIT — see [LICENSE](LICENSE).
