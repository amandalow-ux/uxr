// Food Profile data — diet types, exclusions, proteins, flavors, cuisines, dish types, cooking styles, goals

var DIET_TYPES = [{
  value: 'flexitarian',
  label: 'Flexitarian',
  description: 'Primarily plant-based with the occasional inclusion of meat.'
}, {
  value: 'mostly-meat',
  label: 'Mostly Meat',
  description: "I go big on protein, and meat's the main event."
}, {
  value: 'vegetarian',
  label: 'Vegetarian',
  description: "I skip the meat and fish but never the flavor."
}, {
  value: 'pescatarian',
  label: 'Pescatarian',
  description: "I'm hooked on seafood and fresh ocean flavors."
}];

// 8 have images; remaining 6 use emoji fallback only
var EXCLUSIONS = [{
  id: 'none',
  label: 'None',
  emoji: null,
  img: null
}, {
  id: 'pork',
  label: 'Pork',
  emoji: '🥩',
  img: './assets/images/food-profile/exclude/pork.png'
}, {
  id: 'tofu',
  label: 'Tofu',
  emoji: '🧈',
  img: './assets/images/food-profile/exclude/tofu.png'
}, {
  id: 'beets',
  label: 'Beets',
  emoji: '🍠',
  img: './assets/images/food-profile/exclude/beets.png'
}, {
  id: 'brussels-sprouts',
  label: 'Brussels sprouts',
  emoji: '🥬',
  img: './assets/images/food-profile/exclude/brussels-sprouts.png'
}, {
  id: 'mushrooms',
  label: 'Mushrooms',
  emoji: '🍄',
  img: './assets/images/food-profile/exclude/mushrooms.png'
}, {
  id: 'cilantro',
  label: 'Cilantro',
  emoji: '🌿',
  img: './assets/images/food-profile/exclude/cilantro.png'
}, {
  id: 'spicy',
  label: 'Spicy',
  emoji: '🌶️',
  img: './assets/images/food-profile/exclude/spicy.png'
}, {
  id: 'gluten',
  label: 'Gluten',
  emoji: '🌾',
  img: './assets/images/food-profile/exclude/gluten.png'
}, {
  id: 'shellfish',
  label: 'Shellfish',
  emoji: '🦐',
  img: null
}, {
  id: 'peanuts',
  label: 'Peanuts',
  emoji: '🥜',
  img: null
}, {
  id: 'tree-nuts',
  label: 'Tree nuts',
  emoji: '🌰',
  img: null
}, {
  id: 'dairy',
  label: 'Dairy',
  emoji: '🥛',
  img: null
}, {
  id: 'eggplant',
  label: 'Eggplant',
  emoji: '🍆',
  img: null
}];

// Proteins are filtered by diet type — use PROTEINS_BY_DIET[dietType]
var PROTEINS_ALL = [{
  id: 'beef',
  label: 'Beef',
  img: './assets/images/food-profile/proteins/steak.png'
}, {
  id: 'pork',
  label: 'Pork',
  img: 'assets/images/food-profile/exclude/pork.png'
}, {
  id: 'poultry',
  label: 'Poultry',
  img: './assets/images/food-profile/proteins/turkey.png'
}, {
  id: 'fish',
  label: 'Fish',
  img: './assets/images/food-profile/proteins/salmon.png'
}, {
  id: 'shellfish',
  label: 'Shellfish',
  img: './assets/images/food-profile/proteins/shellfish.png'
}, {
  id: 'plant-based',
  label: 'Plant-based',
  img: 'assets/images/food-profile/exclude/tofu.png'
}, {
  id: 'tofu',
  label: 'Tofu',
  img: 'assets/images/food-profile/exclude/tofu.png'
}, {
  id: 'legumes',
  label: 'Legumes',
  img: null
}, {
  id: 'halloumi',
  label: 'Halloumi',
  img: null
}, {
  id: 'mushroom-proteins',
  label: 'Mushroom',
  img: null
}];
var PROTEINS_BY_DIET = {
  'flexitarian': ['beef', 'pork', 'poultry', 'fish', 'shellfish', 'plant-based'],
  'mostly-meat': ['beef', 'pork', 'poultry', 'fish', 'shellfish', 'plant-based'],
  'vegetarian': ['tofu', 'legumes', 'halloumi', 'mushroom-proteins'],
  'pescatarian': ['fish', 'shellfish', 'plant-based'],
  'default': ['beef', 'pork', 'poultry', 'fish', 'shellfish', 'plant-based']
};
var FLAVORS = [{
  id: 'herbs',
  label: 'Herbs',
  emoji: '🌿'
}, {
  id: 'cheesy',
  label: 'Cheesy',
  emoji: '🧀'
}, {
  id: 'sweet',
  label: 'Sweet',
  emoji: '🍯'
}, {
  id: 'tangy',
  label: 'Tangy',
  emoji: '🫙'
}, {
  id: 'spicy',
  label: 'Spicy',
  emoji: '🌶️'
}, {
  id: 'umami',
  label: 'Umami',
  emoji: '🥜'
}];
var CUISINES = [{
  id: 'chinese',
  label: 'Chinese',
  img: './assets/images/food-profile/cuisines/chinese.jpg'
}, {
  id: 'indian',
  label: 'Indian',
  img: './assets/images/food-profile/cuisines/indian.jpg'
}, {
  id: 'french',
  label: 'French',
  img: './assets/images/food-profile/cuisines/french.jpg'
}, {
  id: 'mexican',
  label: 'Mexican',
  img: './assets/images/food-profile/cuisines/mexican.jpg'
}, {
  id: 'caribbean',
  label: 'Caribbean',
  img: 'assets/images/premium/hoisin-pork-tenderloin.jpg'
}, {
  id: 'thai',
  label: 'Thai',
  img: './assets/images/food-profile/cuisines/thai.jpg'
}, {
  id: 'mediterranean',
  label: 'Mediterranean',
  img: './assets/images/food-profile/cuisines/mediterranean.jpg'
}, {
  id: 'fusion',
  label: 'Fusion',
  img: './assets/images/food-profile/cuisines/fusion.jpg'
}, {
  id: 'classic-american',
  label: 'Classic American',
  img: 'assets/images/premium/smoky-bbq-glazed-chicken.jpg'
}, {
  id: 'japanese',
  label: 'Japanese',
  img: './assets/images/food-profile/cuisines/japanese.jpg'
}, {
  id: 'korean',
  label: 'Korean',
  img: 'assets/images/food-profile/cuisines/fusion.jpg'
}, {
  id: 'italian',
  label: 'Italian',
  img: './assets/images/food-profile/cuisines/italian.jpg'
}];
var DISH_TYPES = [{
  id: 'pasta',
  label: 'Pasta',
  img: 'assets/images/food-profile/cuisines/french.jpg'
}, {
  id: 'soups-stews',
  label: 'Soups & stews',
  img: 'assets/images/food-profile/cuisines/thai.jpg'
}, {
  id: 'bakes',
  label: 'Bakes',
  img: './assets/images/food-profile/dish-types/bakes.jpg'
}, {
  id: 'stir-fries',
  label: 'Stir fries',
  img: './assets/images/food-profile/dish-types/stir-fries.jpg'
}, {
  id: 'main-sides',
  label: 'Mains & sides',
  img: 'assets/images/premium/steak-parmesan-potatoes.jpg'
}, {
  id: 'bowls',
  label: 'Bowls',
  img: 'assets/images/food-profile/cuisines/chinese.jpg'
}, {
  id: 'salads',
  label: 'Salads',
  img: './assets/images/food-profile/dish-types/salads.jpg'
}, {
  id: 'pizza',
  label: 'Pizza',
  img: 'assets/images/premium/loaded-beef-taquitos.jpg'
}, {
  id: 'tacos',
  label: 'Tacos',
  img: 'assets/images/food-profile/cuisines/mexican.jpg'
}, {
  id: 'wraps',
  label: 'Wraps',
  img: './assets/images/food-profile/dish-types/wraps.jpg'
}, {
  id: 'burgers',
  label: 'Burgers',
  img: './assets/images/food-profile/dish-types/burgers.jpg'
}, {
  id: 'sandwiches',
  label: 'Sandwiches',
  img: 'assets/images/food-profile/dish-types/burgers.jpg'
}];
var COOKING_STYLES = [{
  id: 'quick',
  label: 'Quick recipes',
  description: 'Under 20 minutes, minimal prep',
  img: 'assets/images/food-profile/cuisines/italian.jpg'
}, {
  id: 'batch',
  label: 'Batch recipes',
  description: 'Prep in advance and save time throughout the week',
  img: 'assets/images/food-profile/cuisines/fusion.jpg'
}, {
  id: 'chef',
  label: 'Chef style recipes',
  description: '20–40 minute bakes, roasts, and more',
  img: 'assets/images/food-profile/dish-types/bakes.jpg'
}, {
  id: 'family',
  label: 'Family style recipes',
  description: 'Kid and adult friendly recipes',
  img: 'assets/images/premium/crispy-parmesan-chicken.jpg'
}];
var PERSONAL_GOALS = [{
  id: 'lose-weight',
  label: 'Lose weight'
}, {
  id: 'gain-muscle',
  label: 'Gain muscle'
}, {
  id: 'eat-healthy',
  label: 'Eat healthy'
}, {
  id: 'save-time',
  label: 'Save time'
}, {
  id: 'try-new',
  label: 'Try new recipes'
}, {
  id: 'reduce-waste',
  label: 'Reduce food waste'
}];
var NUTRITION_GOALS = [{
  id: 'high-protein',
  label: 'High protein'
}, {
  id: 'low-carb',
  label: 'Low carb'
}, {
  id: 'low-calorie',
  label: 'Low calorie'
}, {
  id: 'low-sodium',
  label: 'Low sodium'
}, {
  id: 'plant-based',
  label: 'Plant based'
}, {
  id: 'low-sugar',
  label: 'Low sugar'
}, {
  id: 'glp-1',
  label: 'GLP-1'
}];
var FOOD_PROFILE_DEFAULTS = {
  dietType: null,
  household: {
    adults: 0,
    kids: 0
  },
  exclusions: [],
  proteins: {},
  flavors: {},
  cuisines: {},
  dishTypes: {},
  cookingStyles: [],
  personalGoals: [],
  nutritionGoals: []
};
Object.assign(window, {
  DIET_TYPES,
  EXCLUSIONS,
  PROTEINS_ALL,
  PROTEINS_BY_DIET,
  FLAVORS,
  CUISINES,
  DISH_TYPES,
  COOKING_STYLES,
  PERSONAL_GOALS,
  NUTRITION_GOALS,
  FOOD_PROFILE_DEFAULTS
});