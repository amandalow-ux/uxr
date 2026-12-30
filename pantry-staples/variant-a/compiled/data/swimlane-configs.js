var SWIMLANE_CONFIGS = {
  familyFavourites: {
    title: 'Quick and easy',
    data: familyFavouritesMeals
  },
  topRated: {
    title: 'Top 10 meals in the US',
    data: yourTopRatedMeals,
    showRank: true
  },
  doubleProtein: {
    title: 'Double Protein',
    data: doubleProteinMeals
  },
  burgerRecipes: {
    title: 'Burger Recipes',
    data: burgerRecipesMeals
  },
  yourFavourites: {
    title: 'Your favorite recipes',
    subtitle: 'Based on what you liked before',
    data: yourFavMeals
  },
  newMeals: {
    title: 'New',
    data: newMealsMeals
  },
  healthConscious: {
    title: 'Health conscious',
    data: healthConsciousMeals
  },
  specialties: {
    title: 'Specialties',
    data: specialtiesMeals
  },
  kidFriendly: {
    title: 'Suggested for you',
    data: kidFriendlyMeals
  }
};
Object.assign(window, {
  SWIMLANE_CONFIGS
});