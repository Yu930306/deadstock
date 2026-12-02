# Requirements: Deadstock — Dead Inventory Revival Studio

## Introduction

Small fashion brands sit on dead inventory: garments that never sold, ageing in
warehouses while their value decays. Deadstock is a deadstock revival studio
that turns dead inventory into sellable listings. It gives every dead garment
a second life: a generated listing (title, story, price), bundle suggestions
that pair slow movers together, and a graveyard dashboard that tracks what was
resurrected and how much revenue was recovered.

The app is a static single-page web application. All data lives in the
browser (localStorage). It must work offline after first load, with no backend
and no external API calls at runtime.

## Glossary

- **Dead item**: an inventory item that has not sold for 90 days or more.
- **Resurrect**: the flow that turns a dead item into a live listing.
- **Listing**: a generated sales listing: title, story copy, suggested price.
- **Bundle**: a suggested group of 2–3 dead items sold together at a bundle price.
- **Resurrected**: a listed item that has actually sold; its sale price counts
  as recovered revenue.
- **Graveyard**: the inventory view, where dead items are shown as tombstones.

## Requirements

### Requirement 1: Graveyard dashboard

**User Story:** As a brand owner, I want a dashboard that shows how much dead
stock I have and how much revenue I have recovered, so I know whether the
revival is working.

#### Acceptance Criteria

1. WHEN the app loads, THE SYSTEM SHALL display total dead units, total dead
   value (sum of cost), resurrected count, and recovered revenue.
2. WHEN items change status, THE SYSTEM SHALL update all dashboard figures
   immediately without a page reload.
3. WHEN the user views the dashboard, THE SYSTEM SHALL show items grouped by
   age bucket (90–180 days, 181–365 days, 365+ days).
4. WHEN there are no dead items, THE SYSTEM SHALL show an empty-graveyard
   state ("All quiet. Nothing buried here.") instead of zeroes without context.

### Requirement 2: Inventory (the Graveyard)

**User Story:** As a brand owner, I want to see every dead item as a tombstone
card with its fabric, cost and age, so I can decide what to resurrect first.

#### Acceptance Criteria

1. WHEN the app loads, THE SYSTEM SHALL render one tombstone card per item,
   showing name, fabric, cost, age in days, and status (DEAD, LISTED,
   RESURRECTED).
2. WHEN the user adds an item, THE SYSTEM SHALL validate that name, fabric
   and cost are present and cost is a positive number, and persist the item.
3. WHEN the user edits or deletes an item, THE SYSTEM SHALL update the
   graveyard and dashboard immediately.
4. WHEN the user filters by status or sorts by age or value, THE SYSTEM SHALL
   re-render the list accordingly.

### Requirement 3: Resurrect flow (listing generation)

**User Story:** As a brand owner, I want to click "Resurrect" on a dead item
and get a ready-to-publish listing, so I don't stare at a blank page.

#### Acceptance Criteria

1. WHEN the user clicks Resurrect on a dead item, THE SYSTEM SHALL generate
   a listing title, a story paragraph, and a suggested price.
2. WHEN generating a price, THE SYSTEM SHALL apply the pricing rule: base on
   cost and fabric tier, then apply an age discount curve (older stock gets a
   deeper discount, never below cost × 0.8).
3. WHEN a listing is generated, THE SYSTEM SHALL mark the item LISTED and
   store the listing with the item.
4. WHEN the user marks a listed item as sold, THE SYSTEM SHALL record the
   actual sale price, mark the item RESURRECTED, and add the sale price to
   recovered revenue.

### Requirement 4: Bundle the Dead (bundle optimizer)

**User Story:** As a brand owner, I want the app to suggest bundles of slow
items that sell better together, so single dead pieces move faster.

#### Acceptance Criteria

1. WHEN the user opens the bundle view, THE SYSTEM SHALL suggest bundles of
   2–3 dead or listed items that complement each other (same size run, or
   top + bottom, or same fabric story).
2. WHEN a bundle is suggested, THE SYSTEM SHALL show a bundle price equal to
   the sum of suggested prices minus a bundle discount (10%).
3. WHEN the user accepts a bundle, THE SYSTEM SHALL mark all its items as one
   bundle and show it in the dashboard.
4. WHEN fewer than 2 dead or listed items exist, THE SYSTEM SHALL explain
   that bundles need at least 2 items instead of showing an empty list.

### Requirement 5: Listing copy engine

**User Story:** As a brand owner, I want listing copy that sounds like my
brand (quiet luxury, fabric-first), not generic sales text.

#### Acceptance Criteria

1. WHEN generating copy, THE SYSTEM SHALL use the item's fabric, weight,
   composition and age to pick copy from the fabric library.
2. WHEN the fabric is unknown to the library, THE SYSTEM SHALL fall back to
   a neutral template and label the fabric as "unverified".
3. WHEN generating copy, THE SYSTEM SHALL never invent a fabric composition,
   weight, or certification that is not in the item's data.
4. WHEN the user edits generated copy, THE SYSTEM SHALL save the edited
   version as the listing copy.

### Requirement 6: Data persistence and portability

**User Story:** As a brand owner, I want my graveyard to survive a browser
restart and to be exportable, so my work is never lost.

#### Acceptance Criteria

1. WHEN any item changes, THE SYSTEM SHALL persist the full state to
   localStorage immediately.
2. WHEN the app loads, THE SYSTEM SHALL restore state from localStorage, or
   seed sample data on first run.
3. WHEN the user exports, THE SYSTEM SHALL download the full state as JSON.
4. WHEN the user imports a JSON file, THE SYSTEM SHALL validate it and
   replace the current state only if it is valid.

### Requirement 7: Haunted, polished UI (Costume Contest)

**User Story:** As a user, I want the app to feel like a haunted graveyard
that is still a pleasure to use, so the theme enhances the work instead of
getting in the way.

#### Acceptance Criteria

1. WHEN the app renders, THE SYSTEM SHALL use a dark graveyard visual theme
   (near-black background, bone-white text, ember-orange accents, fog
   gradients) consistently across all views.
2. WHEN an item changes status to RESURRECTED, THE SYSTEM SHALL show a clear
   visual transformation (tombstone → risen) without blocking the workflow.
3. WHEN the app is viewed on a mobile viewport (360px wide), THE SYSTEM
   SHALL remain fully usable with no horizontal scrolling.
4. WHEN any action fails validation, THE SYSTEM SHALL show a plain-language
   error near the field, not a bare browser alert.
