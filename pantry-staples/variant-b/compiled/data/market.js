// ============================================================================
// MARKET / ADD-ON DATA — HelloFresh Prototype Kit
// ============================================================================
// All items on the Market page. These are fully-priced add-on products
// (not included in the meal plan). Categories: snacks, sides, desserts, protein.
//
// FILTER CONFIG — INDEPENDENT from menu filters (data/categories.js).
// Source: HelloFresh US production addon groupTypes (2024).
//
// DATA SHAPE:
//   { id, name, subtitle?, img, price, originalPrice?, discount?,
//     category, label?, time?, tags? }
//
// IMAGE FOLDERS:
//   /assets/images/market/    — legacy add-on images
//   /assets/images/add-ons/   — new add-on images (kebab-case)
//
// ADDING NEW ADD-ONS:
//   1. Place optimized image (600px wide, <400KB) in /assets/images/add-ons/
//   2. Use kebab-case filename (e.g., garlic-breadsticks.jpg)
//   3. Add entry to marketProducts array with unique id (prefix: mkt-)
//   4. Assign to one of the MARKET_CATEGORIES below
// ============================================================================

var MARKET_CATEGORIES = ['Top Hits', 'Deals of the Week', 'Ready Made Meals', 'Sides & Complements', 'Breakfast', 'Desserts & Treats', 'Proteins', 'Bakery', 'Snacks', 'Beyond the Box'];
var MARKET_SORT_OPTIONS = ['Recommended', 'Price: Low to High', 'Price: High to Low', 'Newest'];
var MARKET_TAG_OPTIONS = ['Vegetarian', 'High Protein', 'Spicy', 'Ready to Heat'];
var marketReorderItems = [{
  id: 'mkt-r1',
  name: 'Pork Lumpia',
  img: './assets/images/market/market-wing-sampler.jpg',
  price: 4.19,
  category: 'Sides & Complements'
}, {
  id: 'mkt-r2',
  name: 'Chocolate Chip Cookie Skillet',
  img: './assets/images/market/market-chocolate-chip-cookie-skillet.jpg',
  price: 3.99,
  category: 'Desserts & Treats'
}, {
  id: 'mkt-r3',
  name: 'Cinnamon Rolls',
  img: './assets/images/market/market-cinnamon-roll.jpg',
  price: 4.49,
  category: 'Bakery'
}, {
  id: 'mkt-r4',
  name: 'Creamy Mashed Potatoes',
  img: './assets/images/market/market-mashed-potatoes.jpg',
  price: 3.49,
  category: 'Sides & Complements'
}, {
  id: 'mkt-r5',
  name: 'Caesar Salad',
  img: 'https://images.unsplash.com/photo-1512852939750-1305098529bf?w=400&h=400&fit=crop',
  price: 3.99,
  originalPrice: 4.99,
  discount: '- 20%',
  category: 'Deals of the Week'
}, {
  id: 'mkt-r6',
  name: 'Hot Honey Garlic Chicken Sandwiches',
  img: 'https://images.unsplash.com/photo-1553909489-cd47e0907980?w=400&h=400&fit=crop',
  price: 14.99,
  category: 'Proteins'
}];
var marketProducts = [{
  id: 'mkt-1',
  name: 'Garlic Bread',
  subtitle: 'Ready in a flash! | 2-4 Servings',
  img: './assets/images/market/market-garlic-bread.jpg',
  price: 3.99,
  time: '15 min',
  category: 'Top Hits',
  label: 'YOUR TOP RATED',
  tags: ['Ready to Heat']
}, {
  id: 'mkt-2',
  name: 'Black Truffle Spinach Artichoke Dip',
  subtitle: '10 oz | Serves 2-4',
  img: './assets/images/market/market-truffle-spinach-dip.jpg',
  price: 7.99,
  category: 'Deals of the Week',
  label: 'Fresh Value',
  tags: ['Vegetarian']
}, {
  id: 'mkt-3',
  name: 'Cajun-Style Chicken Wings',
  subtitle: '10 oz | Ready in 20 min',
  img: './assets/images/market/market-buffalo-chicken-wings.jpg',
  price: 8.99,
  time: '20 min',
  category: 'Proteins',
  label: 'Bestseller',
  tags: ['High Protein', 'Spicy']
}, {
  id: 'mkt-4',
  name: 'White Cheddar Mac & Cheese',
  subtitle: 'Serves 2 | Ready in 10 min',
  img: './assets/images/market/market-mac-and-cheese.jpg',
  price: 6.99,
  time: '10 min',
  category: 'Sides & Complements',
  tags: ['Vegetarian']
}, {
  id: 'mkt-5',
  name: 'Honey Butter Cornbread',
  subtitle: '4 pieces | Ready to bake',
  img: './assets/images/market/market-honey-butter-cornbread.jpg',
  price: 4.99,
  category: 'Bakery',
  tags: ['Vegetarian']
}, {
  id: 'mkt-6',
  name: 'BBQ Pulled Pork',
  subtitle: '12 oz | High protein',
  img: './assets/images/market/market-bbq-pulled-pork.jpg',
  price: 9.99,
  time: '15 min',
  category: 'Proteins',
  tags: ['High Protein']
}, {
  id: 'mkt-7',
  name: 'Mini Cheesecakes',
  subtitle: '4 pack | No bake',
  img: './assets/images/market/market-mini-cheesecake.jpg',
  price: 5.49,
  category: 'Desserts & Treats',
  label: 'New',
  tags: ['Vegetarian']
}, {
  id: 'mkt-8',
  name: 'Wing Sampler',
  subtitle: '16 oz | Assorted flavors',
  img: './assets/images/market/market-wing-sampler.jpg',
  price: 10.99,
  time: '25 min',
  category: 'Proteins',
  tags: ['High Protein']
}, {
  id: 'mkt-9',
  name: 'Chocolate Chip Cookie Skillet',
  subtitle: 'Serves 4 | Ready in 15 min',
  img: './assets/images/market/market-chocolate-chip-cookie-skillet.jpg',
  price: 3.99,
  originalPrice: 5.49,
  discount: '- 27%',
  time: '15 min',
  category: 'Deals of the Week',
  label: 'Fresh Value',
  tags: ['Vegetarian']
}, {
  id: 'mkt-10',
  name: 'Cinnamon Rolls',
  subtitle: '4 pack | Ready to bake',
  img: './assets/images/market/market-cinnamon-roll.jpg',
  price: 4.49,
  time: '20 min',
  category: 'Bakery',
  label: 'New & Bestseller',
  tags: []
}, {
  id: 'mkt-11',
  name: 'Creamy Mashed Potatoes',
  subtitle: 'Serves 2 | Ready in 5 min',
  img: './assets/images/market/market-mashed-potatoes.jpg',
  price: 3.49,
  originalPrice: 4.49,
  discount: '- 22%',
  time: '5 min',
  category: 'Deals of the Week',
  tags: ['Vegetarian']
}, {
  id: 'mkt-12',
  name: 'Pork Lumpia',
  subtitle: '8 pieces | Ready in 10 min',
  img: './assets/images/market/market-wing-sampler.jpg',
  price: 4.19,
  time: '10 min',
  category: 'Sides & Complements',
  tags: []
}];

// ========== NEW ADD-ON ITEMS (imported Jun 2026) ==========
var newMarketProducts = [{
  id: 'mkt-13',
  name: 'Pepperoni French Bread Pizza',
  subtitle: '4 pieces | Ready in 12 min',
  img: './assets/images/add-ons/pepperoni-french-bread-pizza.jpg',
  price: 8.99,
  time: '12 min',
  category: 'Sides & Complements',
  label: 'New',
  tags: ['Ready to Heat']
}, {
  id: 'mkt-14',
  name: 'Apricot Pistachio Muffins',
  subtitle: '6 pack | Glazed with pistachio & almond',
  img: './assets/images/add-ons/apricot-pistachio-muffins.jpg',
  price: 7.49,
  category: 'Desserts & Treats',
  label: 'New',
  tags: ['Vegetarian']
}, {
  id: 'mkt-15',
  name: 'Chocolate Peanut Butter Bars',
  subtitle: '8 pieces | No-bake treat',
  img: './assets/images/add-ons/chocolate-peanut-butter-bars.jpg',
  price: 6.99,
  category: 'Desserts & Treats',
  label: 'Bestseller',
  tags: ['Vegetarian']
}, {
  id: 'mkt-16',
  name: 'Granola Yogurt Parfait',
  subtitle: '2 servings | Layered with coconut',
  img: './assets/images/add-ons/granola-yogurt-parfait.jpg',
  price: 9.49,
  category: 'Top Hits',
  label: 'New',
  tags: ['Vegetarian']
}];

// Merge new items into the main array
marketProducts = marketProducts.concat(newMarketProducts);
Object.assign(window, {
  MARKET_CATEGORIES,
  MARKET_SORT_OPTIONS,
  MARKET_TAG_OPTIONS,
  marketReorderItems,
  marketProducts,
  newMarketProducts
});