// ══════════════════════════════════════════════════════════════════
// Q1 pantry-staples fixtures on the Q4 banner, without the meal tile.
// Avocado and bagel data were supplied. Other items are based on HelloFresh US
// Market pages; availability is not verified. Prices are illustrative.
// `mkt-rod-` ids retain the reference's add-on PDP behavior.
// ══════════════════════════════════════════════════════════════════
(function () {
  var IMG = './assets/images/upselling-q4/';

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

  var roundOutDinnerProducts = [{
    id: 'mkt-rod-pantry-avocado', name: 'Avocado 140g', subtitle: '',
    img: './assets/images/pantry-q1/avocado-140g.png', kcal: '94 kcal', price: 2.49, tags: [], pantryProduct: true
  }, {
    id: 'mkt-rod-pantry-bagels', name: 'Bagelista Everything Bagels', subtitle: '',
    img: './assets/images/pantry-q1/bagelista-everything-bagels.png', kcal: '300 kcal', price: 6.99, tags: [], pantryProduct: true
  }, {
    // https://www.hellofresh.com/recipes/market/peanut-butter-5ff8a60798ff9010766862bc
    id: 'mkt-rod-pantry-peanut-butter', name: 'Peanut Butter', subtitle: '16 oz',
    img: './assets/images/pantry-q1/peanut-butter.jpg', time: '1 min', kcal: '190 kcal', price: 4.99, nutritionServing: 'Per 2 tbsp', tags: [], pantryProduct: true
  }, {
    // https://www.hellofresh.com/recipes/market/purely-elizabeth-original-ancient-grain-granola-66f5bf438add623f42215b3c
    id: 'mkt-rod-pantry-granola', name: 'Purely Elizabeth Original Ancient Grain Granola', subtitle: '2 bags | 8 servings',
    img: './assets/images/pantry-q1/purely-elizabeth-granola.jpg', kcal: '130 kcal', price: 8.99, nutritionServing: 'Per serving', tags: [], pantryProduct: true
  }, {
    // https://www.hellofresh.com/recipes/market/olive-oil-6034262734618344085b1264
    id: 'mkt-rod-pantry-olive-oil', name: 'Olive Oil', subtitle: '5 oz',
    img: './assets/images/pantry-q1/olive-oil.jpg', time: '1 min', kcal: '120 kcal', price: 5.99, nutritionServing: 'Per 1 tbsp', tags: [], pantryProduct: true
  }, {
    // https://www.hellofresh.com/recipes/market/marinara-sauce-60886bd171ce6035454df7ed
    id: 'mkt-rod-pantry-marinara', name: 'Marinara Sauce', subtitle: '14 oz',
    img: './assets/images/pantry-q1/marinara-sauce.jpg', time: '1 min', kcal: '130 kcal', price: 4.49, nutritionServing: 'Per 7 oz', tags: [], pantryProduct: true
  }];

  // Prices are illustrative. Nutrition is per serving as stated on the listings.
  var pantryThemes = {
    pantry: {
      title: 'Add pantry staples',
      subtitle: 'Add pantry staples to your box before your order closes tomorrow.',
      label: 'Pantry staples',
      products: roundOutDinnerProducts
    },
    breakfast: {
      title: 'Add breakfast',
      subtitle: 'Add breakfast to your box before your order closes tomorrow.',
      label: 'Breakfast items',
      products: [{
        // https://www.hellofresh.com/recipes/market/bagelista-everything-bagels-654bc58c11521e9f5df26b38
        id: 'mkt-breakfast-bagels', name: 'Bagelista Everything Bagels', subtitle: '4 servings',
        img: './assets/images/pantry-q1/bagelista-everything-bagels.png', time: '10 min', kcal: '300 kcal', nutritionServing: 'Per bagel', price: 6.99, tags: [], pantryProduct: true
      }, {
        // https://www.hellofresh.com/recipes/market/cinnamon-crumb-cake-muffins-62169ffc862c3e2a4f492591
        id: 'mkt-breakfast-muffins', name: 'Cinnamon Crumb Cake Muffins', subtitle: '4 servings',
        img: './assets/images/pantry-q1/cinnamon-crumb-muffins.jpg', time: '1 min', kcal: '460 kcal', nutritionServing: 'Per muffin', price: 7.49, tags: [], pantryProduct: true
      }, {
        // https://www.hellofresh.com/recipes/market/mylk-labs-blueberry-oatmeal-61b13024f966ae533649dfb6
        id: 'mkt-breakfast-oatmeal', name: 'Mylk Labs Blueberry Oatmeal', subtitle: '2 servings',
        img: './assets/images/pantry-q1/blueberry-oatmeal.jpg', time: '3 min', kcal: '200 kcal', nutritionServing: 'Per container', price: 5.99, tags: [], pantryProduct: true
      }, {
        // https://www.hellofresh.com/recipes/market/spinach-and-feta-egg-bites-5ffdd23e445c8138021afefb
        id: 'mkt-breakfast-egg-bites', name: 'Spinach & Feta Egg Bites', subtitle: '2 egg bites',
        img: './assets/images/pantry-q1/spinach-feta-egg-bites.jpg', time: '1 min', kcal: '140 kcal', nutritionServing: 'Per egg bite', price: 5.49, tags: [], pantryProduct: true
      }]
    },
    lunch: {
      title: 'Add lunch',
      subtitle: 'Add lunch to your box before your order closes tomorrow.',
      label: 'Lunch',
      products: [{
        // https://www.hellofresh.com/recipes/market/honey-mustard-chicken-salad-wrap-6227e43985c2de2d8e010e5a
        id: 'mkt-lunch-honey-wrap', name: 'Honey Mustard Chicken Salad Wrap', subtitle: '2 servings',
        img: './assets/images/pantry-q1/lunch-honey-mustard-wrap.jpg', time: '10 min', kcal: '650 kcal', price: 9.99, tags: [], pantryProduct: true
      }, {
        // https://www.hellofresh.com/recipes/market/curried-chicken-salad-wraps-62b201f72d3c96889305dce2
        id: 'mkt-lunch-curried-wrap', name: 'Curried Chicken Salad Wraps', subtitle: 'With golden raisins and carrots',
        img: './assets/images/pantry-q1/lunch-curried-chicken-wrap.jpg', time: '10 min', kcal: '580 kcal', price: 9.99, tags: [], pantryProduct: true
      }, {
        // https://www.hellofresh.com/recipes/market/chicken-noodle-soup-and-parker-roll-68fa244caa987413149aa656
        id: 'mkt-lunch-chicken-soup', name: 'Chicken Noodle Soup & Parker Roll', subtitle: '2–3 servings',
        img: './assets/images/pantry-q1/lunch-chicken-noodle-soup.jpeg', time: '5 min', kcal: '820 kcal', price: 8.99, tags: [], pantryProduct: true
      }, {
        // https://www.hellofresh.com/recipes/market/cheddar-grilled-cheese-and-creamy-tomato-soup-621fd31acce5a362ee491c72
        id: 'mkt-lunch-grilled-cheese', name: 'Cheddar Grilled Cheese & Creamy Tomato Soup', subtitle: '4 servings',
        img: './assets/images/pantry-q1/lunch-grilled-cheese-soup.jpg', time: '15 min', kcal: '910 kcal', nutritionServing: 'Per ¼ bundle', price: 12.99, tags: [], pantryProduct: true
      }]
    },
    'quick-bites': {
      title: 'Add quick bites',
      subtitle: 'Add quick bites to your box before your order closes tomorrow.',
      label: 'Quick bites',
      products: [{
        // https://www.hellofresh.com/recipes/market/salted-pretzel-bites-6616e9ca11089628acd34443
        id: 'mkt-quick-pretzels', name: 'Salted Pretzel Bites', subtitle: '2–3 servings',
        img: './assets/images/pantry-q1/quick-pretzel-bites.jpeg', time: '1 min', kcal: '120 kcal', nutritionServing: 'Per 1.5 oz', price: 5.99, tags: [], pantryProduct: true
      }, {
        // https://www.hellofresh.com/recipes/market/mac-and-cheese-bites-678ff8985385be11c7f769a7
        id: 'mkt-quick-mac-cheese', name: 'Mac & Cheese Bites', subtitle: '4–6 servings',
        img: './assets/images/pantry-q1/quick-mac-cheese-bites.jpeg', time: '5 min', kcal: '90 kcal', nutritionServing: 'Per bite', price: 7.99, tags: [], pantryProduct: true
      }, {
        // https://www.hellofresh.com/recipes/market/add-on-vegetable-samosas-1-pick-68d652fcd232ff05cfc46bcc
        id: 'mkt-quick-samosas', name: 'Vegetable Samosas', subtitle: '6 samosas',
        img: './assets/images/pantry-q1/quick-vegetable-samosas.jpeg', time: '5 min', kcal: '140 kcal', price: 6.99, tags: [], pantryProduct: true
      }, {
        // https://www.hellofresh.com/recipes/market/salted-pretzel-bites-with-white-cheddar-sauce-663295e6da389a3273848f41
        id: 'mkt-quick-pretzel-cheddar', name: 'Pretzel Bites with White Cheddar Sauce', subtitle: '2 servings',
        img: './assets/images/pantry-q1/quick-pretzel-cheddar.jpeg', time: '5 min', kcal: '600 kcal', nutritionServing: 'Per ½ bundle', price: 7.49, tags: [], pantryProduct: true
      }]
    },
    spices: {
      title: 'Add HelloFresh spices',
      subtitle: 'Add HelloFresh spices to your box before your order closes tomorrow.',
      label: 'HelloFresh spices',
      products: [{
        // https://www.hellofresh.com/recipes/market/seasoning-combo-pack-5ff8ab0297c2590b8340bce2
        id: 'mkt-spice-combo', name: 'Seasoning Combo Pack', subtitle: '3 (1 tbsp) packs',
        img: './assets/images/pantry-q1/seasoning-combo.jpg', time: '1 min', price: 4.99, tags: [], pantryProduct: true
      }, {
        // https://www.hellofresh.com/recipes/market/southwest-spice-blend-6022f187a72dcd79e6201a81
        id: 'mkt-spice-southwest', name: 'Southwest Spice Blend', subtitle: '3 (1 tbsp) packs',
        img: './assets/images/pantry-q1/southwest-spice.jpg', time: '1 min', kcal: '25 kcal', nutritionServing: 'Per 1 tbsp', price: 3.49, tags: [], pantryProduct: true
      }, {
        // https://www.hellofresh.com/recipes/market/fry-seasoning-5ff8aaf4027495679b67a26b
        id: 'mkt-spice-fry', name: 'Fry Seasoning', subtitle: '3 (1 tbsp) packs',
        img: './assets/images/pantry-q1/fry-seasoning.jpg', time: '1 min', kcal: '20 kcal', nutritionServing: 'Per 1 tbsp', price: 3.49, tags: [], pantryProduct: true
      }, {
        // https://www.hellofresh.com/recipes/market/tuscan-heat-spice-601069e9eb16cb7fd3099102
        id: 'mkt-spice-tuscan', name: 'Tuscan Heat Spice', subtitle: '3 (1 tbsp) packs',
        img: './assets/images/pantry-q1/tuscan-heat.jpg', time: '1 min', kcal: '25 kcal', nutritionServing: 'Per 1 tbsp', price: 3.49, tags: [], pantryProduct: true
      }]
    }
  };

  Object.assign(window, { roundOutDinnerProducts, roundOutDinnerMeal, pantryThemes });
})();
