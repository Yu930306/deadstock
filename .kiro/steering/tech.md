# Steering: Tech

- **Stack**: vanilla HTML + CSS + JavaScript. No framework, no bundler,
  no runtime dependencies, no backend.
- **Storage**: `localStorage`, key `deadstock.v1`. JSON export/import.
- **Compatibility**: modern evergreen browsers. No external fonts, images,
  or scripts at runtime (fully self-contained, works offline after load).
- **JavaScript**: plain ES2019, `'use strict'`, no modules (single global
  script order: `data.js` then `app.js`). Keep functions small and pure
  where possible; all DOM writes go through render functions.
- **Styling**: custom CSS, CSS variables for the palette, no frameworks.
  Mobile-first responsive: base 360px, breakpoint at 720px.
- **Verification**: `node --check` on every JS file; manual browser
  click-through per `tasks.md` §8.
- **Forbidden in v1**: network calls at runtime, third-party SDKs, payment
  code, user accounts, analytics.
