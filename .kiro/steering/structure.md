# Steering: Structure

```
app/
  index.html   — app shell and all views (no framework, no router)
  styles.css   — all styling, graveyard theme, responsive
  data.js      — fabric library, pricing rules, seed inventory
  app.js       — state, rendering, flows, persistence
.kiro/
  specs/deadstock/   — requirements.md, design.md, tasks.md
  steering/          — product.md, structure.md, tech.md
  hooks/             — listing-generator.json, validate-listing.json
  settings/mcp.json  — MCP server configuration
mcp/
  fabric-server.js   — fabric-library MCP server (stdio JSON-RPC)
docs/
  DEMO-SCRIPT.md     — demo video script and shot list
  SUBMISSION-DRAFT.md — Devpost submission text
README.md
LICENSE (MIT)
.gitignore           — must NOT ignore .kiro
```

## Conventions

- One feature per file where possible; `app.js` is organized by section
  with comment banners (STATE, RENDER, FLOWS, BUNDLES, PERSISTENCE).
- IDs: items `itm_XXXX`, bundles `bnd_XXXX`, generated sequentially.
- Money: integer units, currency label stored per item (default CNY for
  seed data; the app displays the stored currency symbol).
- Dates: age is stored as `ageDays` (integer), not dates, to keep the demo
  deterministic.
- No dependencies at runtime. No build step. `node --check` is the only
  static verification.
