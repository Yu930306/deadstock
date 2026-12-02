'use strict';
/* Deadstock data layer: fabric library, pricing rules, seed inventory.
   Mirrors mcp/fabric-server.js. The listing engine must never invent a
   fabric fact: unknown fabrics fall back to the neutral template. */

var DEADSTOCK = (function () {
  var FABRICS = {
    wool: { key: 'wool', display: 'Wool', tier: 'wool', markup: 2.2,
      feel: ['warm', 'structured', 'matte'],
      story: 'Cut from a tightly woven wool that holds its shape and softens with wear.',
      care: 'Dry clean, or hand wash cold and dry flat.' },
    cashmere: { key: 'cashmere', display: 'Cashmere blend', tier: 'wool', markup: 2.2,
      feel: ['soft', 'light', 'warm'],
      story: 'A cashmere touch that reads quiet and expensive, never loud.',
      care: 'Hand wash cold, dry flat, fold — never hang.' },
    cotton: { key: 'cotton', display: 'Cotton', tier: 'cotton', markup: 1.9,
      feel: ['breathable', 'sturdy', 'everyday'],
      story: 'Honest cotton, garment-washed for a lived-in hand from day one.',
      care: 'Machine wash cold, hang dry.' },
    linen: { key: 'linen', display: 'Linen', tier: 'cotton', markup: 1.9,
      feel: ['airy', 'textured', 'cool'],
      story: 'Linen that wrinkles the way good linen should — it is the point, not a flaw.',
      care: 'Machine wash cold, hang dry, embrace the crease.' },
    leather: { key: 'leather', display: 'Leather', tier: 'leather', markup: 2.4,
      feel: ['smooth', 'structured', 'ages well'],
      story: 'Full-grain leather that will look better in five years than it does today.',
      care: 'Keep dry, condition twice a year, let it patina.' },
    acetate: { key: 'acetate', display: 'Wool-acetate blend', tier: 'wool', markup: 2.2,
      feel: ['smooth', 'fluid', 'refined'],
      story: 'Wool cut with acetate for drape — structured shoulders, fluid body.',
      care: 'Dry clean recommended.' },
    silk: { key: 'silk', display: 'Silk', tier: 'wool', markup: 2.2,
      feel: ['fluid', 'lustrous', 'light'],
      story: 'Silk with a dry hand — sheen you notice on second look, not first.',
      care: 'Dry clean only.' },
    denim: { key: 'denim', display: 'Denim', tier: 'cotton', markup: 1.9,
      feel: ['sturdy', 'fades beautifully', 'hard-wearing'],
      story: 'Rigid denim that breaks in to the wearer and only gets better.',
      care: 'Wash rarely, cold, inside out.' }
  };

  var MARKUP = { wool: 2.2, cotton: 1.9, leather: 2.4, other: 1.8 };

  function lookupFabric(name) {
    if (!name) return null;
    var key = String(name).trim().toLowerCase();
    if (FABRICS[key]) return FABRICS[key];
    var found = null;
    Object.keys(FABRICS).forEach(function (k) {
      var f = FABRICS[k];
      if (!found && (f.display.toLowerCase() === key ||
          f.display.toLowerCase().indexOf(key) !== -1 || key.indexOf(f.key) !== -1)) {
        found = f;
      }
    });
    return found;
  }

  // Age discount curve: older stock, deeper discount. Never below cost x 0.8.
  function ageDiscount(ageDays) {
    if (ageDays >= 365) return 0.20;
    if (ageDays >= 181) return 0.10;
    return 0;
  }

  function ageBucket(ageDays) {
    if (ageDays >= 365) return '365+ days';
    if (ageDays >= 181) return '181–365 days';
    return '90–180 days';
  }

  function suggestedPrice(item) {
    var entry = lookupFabric(item.fabric);
    var tier = entry ? entry.tier : 'other';
    var markup = MARKUP[tier] || MARKUP.other;
    var raw = item.cost * markup * (1 - ageDiscount(item.ageDays));
    var floor = item.cost * 0.8;
    var price = Math.max(raw, floor);
    return Math.round(price);
  }

  function bundlePrice(items) {
    var sum = items.reduce(function (acc, it) { return acc + suggestedPrice(it); }, 0);
    return Math.round(sum * 0.9);
  }

  // Seed inventory: anonymized menswear deadstock, realistic fabric + cost.
  // Currency is CNY in the seed data; the app displays the stored symbol.
  function seedItems() {
    var base = [
      { name: 'Hunting Jacket', fabric: 'acetate', composition: 'Wool 56%, Acetate 44%', weight: '320 g/m²', cost: 420, ageDays: 412, size: 'M', currency: '¥' },
      { name: 'Kangseini Hoodie', fabric: 'cashmere', composition: 'Sheep wool 90%, Goat cashmere 10%', weight: '480 g/m²', cost: 310, ageDays: 268, size: 'L', currency: '¥' },
      { name: 'Half-Zip Wool Cardigan', fabric: 'wool', composition: '100% sheep wool', weight: '380 g/m²', cost: 260, ageDays: 341, size: 'M', currency: '¥' },
      { name: 'Leather Rider Jacket', fabric: 'leather', composition: '100% top-grain sheepskin', weight: '—', cost: 380, ageDays: 198, size: 'L', currency: '¥' },
      { name: 'Linen Wide Trousers', fabric: 'linen', composition: '100% linen', weight: '210 g/m²', cost: 150, ageDays: 154, size: 'M', currency: '¥' },
      { name: 'Knit Polo', fabric: 'cotton', composition: '100% cotton', weight: '260 g/m²', cost: 120, ageDays: 129, size: 'S', currency: '¥' },
      { name: 'Wool Overshirt', fabric: 'wool', composition: '100% sheep wool', weight: '340 g/m²', cost: 240, ageDays: 221, size: 'XL', currency: '¥' },
      { name: 'Heavy Cotton Tee', fabric: 'cotton', composition: '100% cotton', weight: '320 g/m²', cost: 60, ageDays: 97, size: 'M', currency: '¥' }
    ];
    return base.map(function (b, i) {
      return {
        id: 'itm_' + (1001 + i),
        name: b.name, fabric: b.fabric, composition: b.composition,
        weight: b.weight, cost: b.cost, ageDays: b.ageDays, size: b.size,
        currency: b.currency, status: 'DEAD', listing: null, soldPrice: null,
        createdAt: 'seed'
      };
    });
  }

  return {
    FABRICS: FABRICS,
    lookupFabric: lookupFabric,
    ageDiscount: ageDiscount,
    ageBucket: ageBucket,
    suggestedPrice: suggestedPrice,
    bundlePrice: bundlePrice,
    seedItems: seedItems
  };
})();
