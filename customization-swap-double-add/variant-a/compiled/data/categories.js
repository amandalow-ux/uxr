// Filter sections with full schema used by filters.js
var FILTER_SECTIONS = [{
  key: 'sortBy',
  title: 'Sort by',
  shortTitle: 'Sort',
  options: ['Recommended', 'Total time: low to high', 'Prep time: low to high', 'Calories: low to high', 'Protein content: high to low', 'Carbs: low to high']
}, {
  key: 'dishType',
  title: 'Dish type',
  shortTitle: 'Food Type',
  options: ['Bowls', 'Handhelds', 'Pasta & Noodles', 'Classic Plates', 'Soups & Salads', 'Family Style']
}, {
  key: 'cuisine',
  title: 'Cuisine',
  shortTitle: 'Food Type',
  options: ['American', 'Asian', 'Mediterranean', 'Mexican', 'Italian', 'Indian', 'Middle Eastern', 'European']
}, {
  key: 'mainProtein',
  title: 'Main protein',
  shortTitle: 'Protein',
  options: ['Beef', 'Poultry', 'Pork', 'Seafood', 'Veggie']
}, {
  key: 'dietary',
  title: 'Dietary preference',
  shortTitle: 'Diet',
  options: ['Vegetarian', 'Under 650 Calories', 'High Protein', 'Carb Conscious', 'Fiber Powered', 'Gluten-Free Friendly', 'Sodium Smart', 'Organic Protein', 'Veggie Packed', 'GLP-1 Friendly', 'Dietitian Approved']
}, {
  key: 'avoid',
  title: 'Ingredients to avoid',
  shortTitle: 'Avoid',
  options: ['Milk', 'Wheat', 'Nuts', 'Spicy', 'Pork']
}, {
  key: 'cookingTime',
  title: 'Total cooking time',
  shortTitle: 'Time',
  options: ['Under 15 Minutes', 'Under 20 Minutes', 'Under 30 Minutes']
}];
var CATEGORY_OPTIONS = ['Family Friendly', 'Veggie', 'High Protein', 'Carb Smart', 'Keto', 'Low Calorie', 'Gluten Free', 'Seafood', 'Spicy', 'New'];
var FOOD_TYPE_OPTIONS = ['Chicken', 'Beef', 'Pork', 'Seafood', 'Veggie', 'Pasta', 'Salads', 'Soups'];
var SORT_OPTIONS = [{
  value: 'recommended',
  label: 'Recommended'
}, {
  value: 'rating',
  label: 'Highest Rated'
}, {
  value: 'time',
  label: 'Quickest'
}, {
  value: 'calories',
  label: 'Lowest Calories'
}, {
  value: 'protein',
  label: 'Highest Protein'
}];
Object.assign(window, {
  FILTER_SECTIONS,
  CATEGORY_OPTIONS,
  FOOD_TYPE_OPTIONS,
  SORT_OPTIONS
});