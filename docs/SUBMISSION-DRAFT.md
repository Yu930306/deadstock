# Deadstock — Devpost submission draft

> Fill in the bracketed fields at submission time. Do not submit before the genuine Kiro session has implemented the app — the write-up below must only claim Kiro work Kiro actually did.

## Project name
Deadstock — dead stock, back to life.

## Tagline
A deadstock revival studio for small fashion brands: resurrect dead inventory into sellable listings, bundle the slow movers, and track recovered revenue.

## Category
**Costume Contest** (+ Best Startup bonus — the founder runs a real menswear brand, RECONET, with a live Shopify store).

## Inspiration
Small fashion brands sit on billions of dollars of dead stock — garments that never sold and now rot in warehouses. The founder of a menswear brand (RECONET) lives this: a hunting jacket that never moved, a hoodie that sat for 268 days. The stock is not worthless; it just needs a listing, a price, and a nudge. Deadstock is the shovel.

## What it does
- **The Graveyard:** every unsold garment as a tombstone — name, fabric, composition, cost, age, size.
- **Resurrect:** one click generates a listing (title, story, suggested price) from a fabric library and a transparent pricing rule. Edit anything before it goes live. Unknown fabrics get a neutral template — the engine never invents fabric facts.
- **Bundle the Dead:** the engine pairs slow movers by size run, outfit, and fabric story at 10% off the pair.
- **Dashboard:** dead units, dead value, resurrected count, recovered revenue, age buckets.
- **Mark sold:** a sold listing raises its tombstone and the revenue counts as recovered.
- **Private by design:** all data in localStorage; export/import JSON; no backend, no tracking.

## How we built it
Built with **Kiro** using spec-driven development:
- **Spec** — requirements, design, and tasks in `.kiro/specs/deadstock/`.
- **Steering** — product, structure, and tech rules in `.kiro/steering/`, keeping the build consistent across sessions.
- **Agent hooks** — `listing-generator` and `validate-listing` hooks generate and validate listing copy against the fabric library.
- **MCP server** — `mcp/fabric-server.js`, a stdio JSON-RPC server exposing `lookup_fabric` and `list_fabrics`, so Kiro grounds every listing in verified fabric data.
- The app itself is a static single-page app (vanilla JS, no build step, no runtime network calls), deployed on GitHub Pages.

## Challenges we ran into
- **Honesty in generated copy:** an early listing draft invented fabric feel words for a fabric not in the library. Fix: the generator falls back to a neutral template and flags "fabric unverified" whenever the lookup returns null.
- **Pricing that can lose money:** a naive markup × discount could price below cost. Fix: a hard floor at cost × 0.8, enforced in the engine and in the modal validation.
- **Scope in 3 days:** cut a backend, accounts, and real marketplace publishing; kept the app local-first and honest about it.

## Accomplishments that we're proud of
- A complete, working product in one weekend: graveyard → resurrect → bundle → sold → recovered revenue, with persistence.
- A pricing engine you can audit in one table (README) — no black box.
- The Kiro workflow itself: spec → steering → hooks → MCP is the real build system, and the repo shows it.

## What we learned
- Spec-driven development pays off most when the domain has rules that must not be broken (fabric facts, pricing floors) — the spec is where those rules live, and the hooks enforce them.
- Small scope, deep fit: one founder's real problem beats a generic idea.

## What's next for Deadstock
- Real marketplace export (Shopify / Etsy draft listings).
- Photo upload per item and AI-assisted listing photos.
- Multi-brand workspaces and dead-value reporting over time.

## Links
- GitHub repo: [TO FILL — https://github.com/Yu930306/deadstock]
- Demo video (YouTube, public): [TO FILL]
- Live app (GitHub Pages): [TO FILL]
