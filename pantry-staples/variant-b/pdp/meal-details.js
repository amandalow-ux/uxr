/* Fictional test content. Not verified nutrition, allergen, or recipe information. */
(function () {
  var details = {
    original: { protein: 'Chicken Breast Strips', quantity: '12 oz', grain: 'Couscous', calories: 620, fat: 22, saturated: 5, carbs: 65, sugar: 8, fiber: 6, proteinGrams: 38, sodium: 720, allergens: 'Milk, Wheat' },
    double: { protein: 'Chicken Breast Strips', quantity: '24 oz', grain: 'Couscous', calories: 760, fat: 25, saturated: 6, carbs: 65, sugar: 8, fiber: 6, proteinGrams: 64, sodium: 790, allergens: 'Milk, Wheat' },
    steak: { protein: 'Sirloin Steak', quantity: '12 oz', grain: 'Couscous', calories: 650, fat: 26, saturated: 8, carbs: 65, sugar: 8, fiber: 6, proteinGrams: 37, sodium: 720, allergens: 'Milk, Wheat' },
    tofu: { protein: 'Tofu', quantity: '8 oz', grain: 'Couscous', calories: 590, fat: 24, saturated: 5, carbs: 68, sugar: 8, fiber: 7, proteinGrams: 25, sodium: 710, allergens: 'Milk, Wheat, Soy' },
    rice: { protein: 'Chicken Breast Strips', quantity: '12 oz', grain: 'Jasmine Rice', calories: 630, fat: 22, saturated: 5, carbs: 68, sugar: 8, fiber: 4, proteinGrams: 36, sodium: 720, allergens: 'Milk' },
    feta: { protein: 'Chicken Breast Strips', quantity: '12 oz', grain: 'Couscous', calories: 690, fat: 28, saturated: 9, carbs: 66, sugar: 8, fiber: 6, proteinGrams: 42, sodium: 970, allergens: 'Milk, Wheat' }
  };
  function ingredient(name, quantity, image) {
    var thumbnail = image ? '<img class="pdpc-ing__thumb" src="images/ingredients/' + image + '" alt="">' : '<span class="pdpc-ing__thumb pdpc-ing__thumb--placeholder" aria-hidden="true"></span>';
    return '<div class="pdpc-ing">' + thumbnail + '<div><div class="pdpc-ing__name">' + name + '</div>' + (quantity ? '<div class="pdpc-ing__qty">' + quantity + '</div>' : '') + '</div></div>';
  }
  window.MealDetails = {
    update: function (choice) {
      var meal = details[choice] || details.original;
      var proteinImages = { 'Chicken Breast Strips': 'chicken-breast.png', 'Sirloin Steak': 'steak.png', 'Tofu': 'tofu-reference.png' };
      var description = document.querySelector('[data-pdpc-section="description"] .pdpc-acc__body');
      description.innerHTML = '<p class="pdpc-details__description">A Mediterranean-style bowl with ' + meal.protein.toLowerCase() + ', ' + meal.grain.toLowerCase() + ', tomato, cucumber and lemon yogurt.' + (choice === 'feta' ? ' Finished with feta cheese.' : '') + '</p>' +
        '<p class="pdpc-details__allergens"><span class="pdpc-details__allergens-label">Example allergens</span>' + meal.allergens + '</p><p class="pdpc-details__allergens-note">Illustrative prototype only. Allergen information is not verified and must not be used for dietary decisions.</p>';
      var ingredients = document.querySelector('[data-pdpc-section="ingredients"] .pdpc-acc__body');
      ingredients.innerHTML = '<p class="pdpc-acc__servings">For 2 servings</p>' +
        ingredient(meal.protein, meal.quantity, proteinImages[meal.protein]) + ingredient(meal.grain, '6 oz', meal.grain === 'Jasmine Rice' ? 'jasmine-rice.webp' : '') +
        ingredient('Tomato', '') + ingredient('Cucumber', '') + ingredient('Lemon', '') + ingredient('Yogurt', '') + ingredient('Garlic', '', 'garlic.webp') + ingredient('Mediterranean spice blend', '') +
        (choice === 'feta' ? ingredient('Feta Cheese', '2 oz') : '') +
        '<p class="pdpc-nut__note">Illustrative ingredients and quantities for this prototype.</p>';
      var nutrition = document.querySelector('[data-pdpc-section="nutrition"] .pdpc-acc__body');
      var rows = [['Calories', meal.calories + ' kcal'], ['Fat', meal.fat + ' g'], ['Saturated Fat', meal.saturated + ' g'], ['Carbohydrate', meal.carbs + ' g'], ['Sugar', meal.sugar + ' g'], ['Dietary Fiber', meal.fiber + ' g'], ['Protein', meal.proteinGrams + ' g'], ['Sodium', meal.sodium + ' mg']];
      nutrition.innerHTML = '<p class="pdpc-nut__note">Example values per serving. These numbers are fictional, not calculated nutrition information.</p>' + rows.map(function (row) { return '<div class="pdpc-nut__row"><span class="pdpc-nut__label">' + row[0] + '</span><span class="pdpc-nut__value">' + row[1] + '</span></div>'; }).join('');
      var quickInfo = document.querySelectorAll('.pdpc-qi-cell');
      quickInfo[1].querySelector('.pdpc-qi-row > span:last-child').textContent = meal.calories + ' Cal';
      quickInfo[2].querySelector('.pdpc-qi-row > span:last-child').textContent = meal.proteinGrams + 'g';
    }
  };
})();
