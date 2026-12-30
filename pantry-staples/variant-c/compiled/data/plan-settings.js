// Plan settings data — people/meals options and HelloFresh-approximate pricing tiers
// More meals = lower price per serving (volume discount model)

var PLAN_PEOPLE_OPTIONS = [{
  value: 1,
  label: '1 person'
}, {
  value: 2,
  label: '2 people'
}, {
  value: 3,
  label: '3 people'
}, {
  value: 4,
  label: '4 people'
}];

// Available meal counts vary by household size (larger households need min 3 meals)
var PLAN_MEALS_BY_PEOPLE = {
  1: [2, 3, 4, 5, 6],
  2: [2, 3, 4, 5, 6],
  3: [3, 4, 5, 6],
  4: [3, 4, 5, 6]
};

// Approximate real HF US pricing: key = "{people}-{meals}" → pricePerServing
var PLAN_PRICING = {
  '1-2': 12.99,
  '1-3': 11.49,
  '1-4': 10.99,
  '1-5': 10.49,
  '1-6': 9.99,
  '2-2': 11.99,
  '2-3': 10.99,
  '2-4': 9.99,
  '2-5': 9.49,
  '2-6': 8.99,
  '3-3': 10.49,
  '3-4': 9.99,
  '3-5': 9.49,
  '3-6': 8.99,
  '4-3': 9.99,
  '4-4': 9.49,
  '4-5': 8.99,
  '4-6': 8.49
};
function getPlanPrice(people, meals) {
  var key = people + '-' + meals;
  return PLAN_PRICING[key] || 9.99;
}
function getMealsOptions(people) {
  var counts = PLAN_MEALS_BY_PEOPLE[people] || [3, 4, 5];
  return counts.map(function (n) {
    return {
      value: n,
      label: n + ' meals'
    };
  });
}

// Returns the full plan summary object
function getPlanSummary(people, meals, shippingFee) {
  var pricePerServing = getPlanPrice(people, meals);
  var servingsPerWeek = people * meals;
  var mealsCost = servingsPerWeek * pricePerServing;
  var shipping = shippingFee || 0;
  var weeklyTotal = mealsCost + shipping;
  return {
    people: people,
    meals: meals,
    pricePerServing: pricePerServing,
    servingsPerWeek: servingsPerWeek,
    mealsCost: mealsCost,
    shipping: shipping,
    weeklyTotal: weeklyTotal
  };
}
Object.assign(window, {
  PLAN_PEOPLE_OPTIONS: PLAN_PEOPLE_OPTIONS,
  PLAN_MEALS_BY_PEOPLE: PLAN_MEALS_BY_PEOPLE,
  PLAN_PRICING: PLAN_PRICING,
  getPlanPrice: getPlanPrice,
  getMealsOptions: getMealsOptions,
  getPlanSummary: getPlanSummary
});