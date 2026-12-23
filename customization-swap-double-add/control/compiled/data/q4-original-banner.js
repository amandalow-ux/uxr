// ══════════════════════════════════════════════════════════════════
// upselling-q4 copy: "Round out dinner" data, for the banner and the
// nested page.
//
// Ten products, confirmed with Amanda 2026-12-04: 6 desserts, then 4 sides.
// The first two are the banner's own and are not in market.js; the rest are
// copied from marketProducts so name, price and image stay one source.
//
// Ids are namespaced `mkt-rod-` for two reasons:
//  - ProductDetailsDrawer takes the add-on layout when the id starts `mkt-`
//    (product-details-drawer.js ~110), which is what these need.
//  - The PDP reads quantity from cart[id], and the order is seeded with
//    market items. Shared ids would show a stepper instead of Add on open.
//
// `cardImg` is the 160px carousel tile; `img` is the large surface (nested
// page card, PDP hero). The same file for source items.
//
// PLACEHOLDERS, flag before showing outside the squad:
//  - Lava Cakes and NY Cheesecake photos are crops of the 750px banner
//    export. Amanda is sending originals; swap `img` and `cardImg`.
//  - Their subtitles, and "15 min • 770 Cal" on both, are the design's
//    placeholder copy or written here. Not real product data.
//  - The meal's photo is the 144px thumb from the export, so the meal PDP
//    hero is very soft. Its time and kcal are placeholders.
// ══════════════════════════════════════════════════════════════════
(function () {
  function fromMarket(id, extra) {
    var src = marketProducts.find(function (p) { return p.id === id; });
    if (!src) throw new Error('round-out-dinner: missing ' + id);
    return Object.assign({}, src, {
      id: 'mkt-rod-' + id.replace('mkt-', ''),
      cardImg: src.img
    }, extra || {});
  }

  var IMG = './assets/images/upselling-q4/';

  var roundOutDinnerProducts = [{
    id: 'mkt-rod-lava',
    name: 'Chocolate Caramel Lava Cakes',
    subtitle: '2 pack | Molten caramel center',
    img: IMG + 'lava-cakes-wide.jpg',
    cardImg: IMG + 'lava-cakes-card.jpg',
    price: 12.99,
    time: '15 min',
    kcal: '770 Cal',
    tags: ['Vegetarian']
  }, {
    id: 'mkt-rod-cheesecake',
    name: 'New York Cheesecake',
    subtitle: '2 pack | Graham cracker crust',
    img: IMG + 'ny-cheesecake-wide.jpg',
    cardImg: IMG + 'ny-cheesecake-card.jpg',
    // The crop's baked-in `+` sits 6pt higher than the lava cakes'; the live
    // `+` moves up to cover it. Drop this when the original photo arrives.
    plusBottom: 14,
    price: 7.99,
    time: '15 min',
    kcal: '770 Cal',
    tags: ['Vegetarian']
  },
  fromMarket('mkt-15'), // Chocolate Peanut Butter Bars
  fromMarket('mkt-14'), // Apricot Pistachio Muffins
  fromMarket('mkt-9'),  // Chocolate Chip Cookie Skillet
  fromMarket('mkt-10'), // Cinnamon Rolls
  fromMarket('mkt-2'),  // Black Truffle Spinach Artichoke Dip
  fromMarket('mkt-11'), // Creamy Mashed Potatoes
  fromMarket('mkt-5'),  // Honey Butter Cornbread
  fromMarket('mkt-3')   // Cajun-Style Chicken Wings
  ];

  // The meal in the box. Not `mkt-`, so the PDP takes the meal layout.
  // `inBox` makes app.js pass quantity 1, so the PDP footer reads
  // "1 in your box" rather than offering Add on a meal already chosen.
  var roundOutDinnerMeal = {
    id: 'rod-meal-salmon-bulgur',
    name: 'Garlic-Ginger Salmon & Bulgur Bowls',
    subtitle: '',
    img: IMG + 'salmon-bulgur-bowls.jpg',
    time: '30 min',
    kcal: '640 Cal',
    tags: ['Seafood'],
    inBox: true
  };

  Object.assign(window, { q4DinnerProducts: roundOutDinnerProducts, q4DinnerMeal: roundOutDinnerMeal });
})();
