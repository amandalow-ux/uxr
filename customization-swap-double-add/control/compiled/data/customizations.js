// ══ CUSTOMIZATIONS DATA ════════════════════════════════════════════════════
// Lookup: window.mealCustomizations[mealId] — don't scan this file
// Shape per meal: { swapOptions: [...], addOns: [...] }
//
//   swapOption: { id, title, weight, delta, isDefault?, image,
//                 doubleWeight?, doubleDelta? }
//   addOn:      { id, name, delta, image }
//
// window.defaultAddOns — fallback add-ons for non-customizable meals (PDP only)
//
// Only meals with customizable:true AND a mealCustomizations entry open the
// CustomizationDrawer. All others go straight to cart on first "+".
// ═══════════════════════════════════════════════════════════════════════════
var mealCustomizations = {
  5: {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'beef',
      title: 'Beef sirloin',
      weight: '250g',
      delta: 2.49,
      image: './assets/images/food/beef.png',
      doubleWeight: '500g',
      doubleDelta: 6.99
    }, {
      id: 'surf-turf',
      title: 'Surf & turf',
      subtitle: 'add filet mignon',
      weight: '250g chicken + 150g filet',
      delta: 5.99,
      image: './assets/images/food/beef.png'
    }],
    addOns: [{
      id: 'sourdough',
      name: 'Warm Sourdough',
      delta: 1.49,
      image: './assets/images/food/potatos.png'
    }, {
      id: 'caesar',
      name: 'Caesar Salad',
      delta: 1.79,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'asparagus',
      name: 'Extra Asparagus',
      delta: 0.99,
      image: './assets/images/food/asparagus.png'
    }]
  },
  30: {
    swapOptions: [{
      id: 'feta',
      title: 'Feta & chickpeas',
      weight: '200g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/peppers.png',
      doubleWeight: '400g',
      doubleDelta: 1.99
    }, {
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 2.49,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'falafel',
      title: 'Falafel',
      weight: '200g',
      delta: 0,
      image: './assets/images/food/peppers.png'
    }],
    addOns: [{
      id: 'hummus',
      name: 'Roasted Garlic Hummus',
      delta: 1.99,
      image: './assets/images/food/potatos.png'
    }, {
      id: 'bacon',
      name: 'Crispy Bacon Bits',
      delta: 1.29,
      image: './assets/images/food/bacon.png'
    }, {
      id: 'asparagus',
      name: 'Grilled Asparagus',
      delta: 0.99,
      image: './assets/images/food/asparagus.png'
    }]
  },
  'pm-1': {
    swapOptions: [{
      id: 'pork',
      title: 'Pork tenderloin',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '600g',
      doubleDelta: 5.99
    }, {
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'tofu',
      title: 'Crispy tofu',
      weight: '250g',
      delta: 0,
      image: './assets/images/food/peppers.png'
    }],
    addOns: [{
      id: 'spring-rolls',
      name: 'Spring Rolls',
      delta: 1.99,
      image: './assets/images/food/peppers.png'
    }, {
      id: 'edamame',
      name: 'Edamame',
      delta: 1.49,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'kimchi',
      name: 'House Kimchi',
      delta: 1.29,
      image: './assets/images/food/peppers.png'
    }]
  },
  'pm-2': {
    swapOptions: [{
      id: 'beef',
      title: 'Beef meatballs',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '600g',
      doubleDelta: 5.99
    }, {
      id: 'pork',
      title: 'Pork meatballs',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/beef.png'
    }, {
      id: 'plant',
      title: 'Plant-based meatballs',
      weight: '280g',
      delta: 0,
      image: './assets/images/food/peppers.png'
    }],
    addOns: [{
      id: 'bacon',
      name: 'Crispy Bacon',
      delta: 1.49,
      image: './assets/images/food/bacon.png'
    }, {
      id: 'broccoli',
      name: 'Steamed Broccoli',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'bread',
      name: 'Garlic Bread',
      delta: 1.49,
      image: './assets/images/food/potatos.png'
    }]
  },
  'pm-3': {
    swapOptions: [{
      id: 'steak',
      title: 'Ribeye steak',
      weight: '250g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '500g',
      doubleDelta: 8.99
    }, {
      id: 'sirloin',
      title: 'Sirloin steak',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/beef.png',
      doubleWeight: '600g',
      doubleDelta: 6.99
    }, {
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png'
    }],
    addOns: [{
      id: 'asparagus',
      name: 'Grilled Asparagus',
      delta: 1.49,
      image: './assets/images/food/asparagus.png'
    }, {
      id: 'mushrooms',
      name: 'Sautéed Mushrooms',
      delta: 1.79,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Potatoes',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'pm-4': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'pork',
      title: 'Pork schnitzel',
      weight: '250g',
      delta: 0,
      image: './assets/images/food/beef.png',
      doubleWeight: '500g',
      doubleDelta: 5.99
    }],
    addOns: [{
      id: 'bruschetta',
      name: 'Bruschetta',
      delta: 1.49,
      image: './assets/images/food/potatos.png'
    }, {
      id: 'salad',
      name: 'Side Salad',
      delta: 1.29,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'asparagus',
      name: 'Roasted Asparagus',
      delta: 0.99,
      image: './assets/images/food/asparagus.png'
    }]
  },
  'pm-5': {
    swapOptions: [{
      id: 'beef',
      title: 'Beef strips',
      weight: '250g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '500g',
      doubleDelta: 6.99
    }, {
      id: 'chicken',
      title: 'Chicken thigh',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'shrimp',
      title: 'Shrimp',
      weight: '200g',
      delta: 2.99,
      image: './assets/images/food/peppers.png'
    }],
    addOns: [{
      id: 'gyoza',
      name: 'Pork Gyoza',
      delta: 1.99,
      image: './assets/images/food/beef.png'
    }, {
      id: 'edamame',
      name: 'Edamame',
      delta: 1.49,
      image: './assets/images/food/broccoli.png'
    }]
  },
  'pm-6': {
    swapOptions: [{
      id: 'steak',
      title: 'NY strip steak',
      weight: '250g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '500g',
      doubleDelta: 8.99
    }, {
      id: 'salmon',
      title: 'Atlantic salmon',
      weight: '200g',
      delta: 1.99,
      image: './assets/images/food/peppers.png',
      doubleWeight: '400g',
      doubleDelta: 5.99
    }, {
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png'
    }],
    addOns: [{
      id: 'asparagus',
      name: 'Extra Asparagus',
      delta: 0.99,
      image: './assets/images/food/asparagus.png'
    }, {
      id: 'potatoes',
      name: 'Roasted Potatoes',
      delta: 1.29,
      image: './assets/images/food/potatos.png'
    }, {
      id: 'bacon',
      name: 'Bacon Crumbles',
      delta: 1.49,
      image: './assets/images/food/bacon.png'
    }]
  },
  'pm-8': {
    swapOptions: [{
      id: 'chicken',
      title: 'Stuffed chicken',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'pork',
      title: 'Stuffed pork loin',
      weight: '280g',
      delta: 0,
      image: './assets/images/food/beef.png',
      doubleWeight: '560g',
      doubleDelta: 5.99
    }],
    addOns: [{
      id: 'bruschetta',
      name: 'Sun-dried Tomato Bruschetta',
      delta: 1.79,
      image: './assets/images/food/potatos.png'
    }, {
      id: 'salad',
      name: 'Arugula Salad',
      delta: 1.29,
      image: './assets/images/food/broccoli.png'
    }]
  },
  'pm-9': {
    swapOptions: [{
      id: 'steak',
      title: 'Herb-crusted steak',
      weight: '250g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '500g',
      doubleDelta: 8.99
    }, {
      id: 'chicken',
      title: 'Grilled chicken',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'salmon',
      title: 'Pan-seared salmon',
      weight: '200g',
      delta: 1.99,
      image: './assets/images/food/peppers.png'
    }],
    addOns: [{
      id: 'walnuts',
      name: 'Candied Walnuts',
      delta: 1.49,
      image: './assets/images/food/potatos.png'
    }, {
      id: 'cheese',
      name: 'Blue Cheese Crumbles',
      delta: 1.29,
      image: './assets/images/food/potatos.png'
    }, {
      id: 'bread',
      name: 'Crusty Bread',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'pm-10': {
    swapOptions: [{
      id: 'chicken',
      title: 'Almond-crusted chicken',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'pork',
      title: 'Almond-crusted pork',
      weight: '280g',
      delta: 0,
      image: './assets/images/food/beef.png',
      doubleWeight: '560g',
      doubleDelta: 5.99
    }, {
      id: 'tofu',
      title: 'Almond-crusted tofu',
      weight: '250g',
      delta: 0,
      image: './assets/images/food/peppers.png'
    }],
    addOns: [{
      id: 'carrots',
      name: 'Honey-Glazed Carrots',
      delta: 1.29,
      image: './assets/images/food/peppers.png'
    }, {
      id: 'broccoli',
      name: 'Roasted Broccoli',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Garlic Mashed Potatoes',
      delta: 1.49,
      image: './assets/images/food/potatos.png'
    }]
  },
  // mealsData entries
  2: {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'tofu',
      title: 'Crispy tofu',
      weight: '250g',
      delta: 0,
      image: './assets/images/food/peppers.png'
    }],
    addOns: [{
      id: 'asparagus',
      name: 'Extra Asparagus',
      delta: 0.99,
      image: './assets/images/food/asparagus.png'
    }, {
      id: 'bacon',
      name: 'Crispy Bacon',
      delta: 1.29,
      image: './assets/images/food/bacon.png'
    }]
  },
  4: {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'beef',
      title: 'Beef strips',
      weight: '250g',
      delta: 2.49,
      image: './assets/images/food/beef.png',
      doubleWeight: '500g',
      doubleDelta: 6.99
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Roasted Broccoli',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Potatoes',
      delta: 1.29,
      image: './assets/images/food/potatos.png'
    }]
  },
  1: {
    swapOptions: [{
      id: 'beef',
      title: 'Beef meatballs',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '600g',
      doubleDelta: 5.99
    }, {
      id: 'pork',
      title: 'Pork meatballs',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/beef.png'
    }, {
      id: 'chicken',
      title: 'Chicken meatballs',
      weight: '280g',
      delta: 0,
      image: './assets/images/food/chicken.png'
    }],
    addOns: [{
      id: 'bread',
      name: 'Garlic Bread',
      delta: 1.49,
      image: './assets/images/food/potatos.png'
    }, {
      id: 'broccoli',
      name: 'Steamed Broccoli',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }]
  },
  3: {
    swapOptions: [{
      id: 'steak',
      title: 'Sirloin steak',
      weight: '250g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '500g',
      doubleDelta: 7.99
    }, {
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }],
    addOns: [{
      id: 'asparagus',
      name: 'Grilled Asparagus',
      delta: 1.49,
      image: './assets/images/food/asparagus.png'
    }, {
      id: 'potatoes',
      name: 'Roasted Potatoes',
      delta: 1.29,
      image: './assets/images/food/potatos.png'
    }]
  },
  18: {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'beef',
      title: 'Beef strips',
      weight: '250g',
      delta: 2.49,
      image: './assets/images/food/beef.png'
    }, {
      id: 'tofu',
      title: 'Crispy tofu',
      weight: '250g',
      delta: 0,
      image: './assets/images/food/peppers.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Roasted Broccoli',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Rice',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  19: {
    swapOptions: [{
      id: 'shrimp',
      title: 'Garlic shrimp',
      weight: '200g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/peppers.png',
      doubleWeight: '400g',
      doubleDelta: 5.99
    }, {
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }],
    addOns: [{
      id: 'asparagus',
      name: 'Extra Asparagus',
      delta: 0.99,
      image: './assets/images/food/asparagus.png'
    }, {
      id: 'broccoli',
      name: 'Steamed Broccoli',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }]
  },
  7: {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'pork',
      title: 'Pork schnitzel',
      weight: '280g',
      delta: 0,
      image: './assets/images/food/beef.png',
      doubleWeight: '560g',
      doubleDelta: 5.99
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Coleslaw',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Fries',
      delta: 1.29,
      image: './assets/images/food/potatos.png'
    }]
  },
  8: {
    swapOptions: [{
      id: 'lamb',
      title: 'Lamb chops',
      weight: '280g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '560g',
      doubleDelta: 8.99
    }, {
      id: 'beef',
      title: 'Beef tenderloin',
      weight: '250g',
      delta: 0,
      image: './assets/images/food/beef.png'
    }, {
      id: 'chicken',
      title: 'Chicken thigh',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png'
    }],
    addOns: [{
      id: 'asparagus',
      name: 'Roasted Asparagus',
      delta: 1.49,
      image: './assets/images/food/asparagus.png'
    }, {
      id: 'potatoes',
      name: 'Dauphinoise Potatoes',
      delta: 1.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  9: {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'beef',
      title: 'Beef strips',
      weight: '250g',
      delta: 2.49,
      image: './assets/images/food/beef.png'
    }, {
      id: 'tofu',
      title: 'Crispy tofu',
      weight: '250g',
      delta: 0,
      image: './assets/images/food/peppers.png'
    }],
    addOns: [{
      id: 'bacon',
      name: 'Crispy Bacon',
      delta: 1.29,
      image: './assets/images/food/bacon.png'
    }, {
      id: 'asparagus',
      name: 'Extra Asparagus',
      delta: 0.99,
      image: './assets/images/food/asparagus.png'
    }]
  },
  10: {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'falafel',
      title: 'Falafel',
      weight: '200g',
      delta: 0,
      image: './assets/images/food/peppers.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Roasted Vegetables',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Couscous',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  12: {
    swapOptions: [{
      id: 'steak',
      title: 'Herb butter steak',
      weight: '250g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '500g',
      doubleDelta: 7.99
    }, {
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }],
    addOns: [{
      id: 'asparagus',
      name: 'Grilled Asparagus',
      delta: 1.49,
      image: './assets/images/food/asparagus.png'
    }, {
      id: 'broccoli',
      name: 'Steamed Broccoli',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }]
  },
  14: {
    swapOptions: [{
      id: 'pork',
      title: 'Pulled pork',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '600g',
      doubleDelta: 5.99
    }, {
      id: 'beef',
      title: 'Ground beef',
      weight: '280g',
      delta: 0,
      image: './assets/images/food/beef.png'
    }, {
      id: 'chicken',
      title: 'Chicken strips',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png'
    }],
    addOns: [{
      id: 'bacon',
      name: 'Extra Bacon',
      delta: 1.49,
      image: './assets/images/food/bacon.png'
    }, {
      id: 'potatoes',
      name: 'Extra Cheese Sauce',
      delta: 1.29,
      image: './assets/images/food/potatos.png'
    }]
  },
  15: {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'pork',
      title: 'Pork tenderloin',
      weight: '280g',
      delta: 0,
      image: './assets/images/food/beef.png',
      doubleWeight: '560g',
      doubleDelta: 5.99
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Peas',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Mash',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  20: {
    swapOptions: [{
      id: 'beef',
      title: 'Beef strips',
      weight: '250g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '500g',
      doubleDelta: 6.99
    }, {
      id: 'chicken',
      title: 'Chicken strips',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'tofu',
      title: 'Crispy tofu',
      weight: '250g',
      delta: 0,
      image: './assets/images/food/peppers.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Bok Choy',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Noodles',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  21: {
    swapOptions: [{
      id: 'salmon',
      title: 'Atlantic salmon',
      weight: '200g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/peppers.png',
      doubleWeight: '400g',
      doubleDelta: 5.99
    }, {
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Edamame',
      delta: 1.49,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'asparagus',
      name: 'Extra Asparagus',
      delta: 0.99,
      image: './assets/images/food/asparagus.png'
    }]
  },
  31: {
    swapOptions: [{
      id: 'beef',
      title: 'Korean BBQ beef',
      weight: '250g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '500g',
      doubleDelta: 6.99
    }, {
      id: 'chicken',
      title: 'Chicken thigh',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'tofu',
      title: 'Crispy tofu',
      weight: '250g',
      delta: 0,
      image: './assets/images/food/peppers.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Pickled Vegetables',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Rice',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  // familyFavouritesMeals
  'ff-1': {
    swapOptions: [{
      id: 'beef',
      title: 'Beef mince',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '600g',
      doubleDelta: 5.99
    }, {
      id: 'chicken',
      title: 'Chicken mince',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png'
    }, {
      id: 'pork',
      title: 'Pork mince',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/beef.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Side Salad',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'bread',
      name: 'Garlic Bread',
      delta: 1.49,
      image: './assets/images/food/potatos.png'
    }]
  },
  'ff-2': {
    swapOptions: [{
      id: 'turkey',
      title: 'Turkey meatballs',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'beef',
      title: 'Beef meatballs',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/beef.png',
      doubleWeight: '600g',
      doubleDelta: 5.99
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Steamed Broccoli',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'bread',
      name: 'Garlic Bread',
      delta: 1.49,
      image: './assets/images/food/potatos.png'
    }]
  },
  'ff-5': {
    swapOptions: [{
      id: 'beef',
      title: 'Beef mince',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '600g',
      doubleDelta: 5.99
    }, {
      id: 'pork',
      title: 'Pork mince',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/beef.png'
    }, {
      id: 'chicken',
      title: 'Chicken mince',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Side Salad',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'bread',
      name: 'Garlic Bread',
      delta: 1.49,
      image: './assets/images/food/potatos.png'
    }]
  },
  'ff-6': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'pork',
      title: 'Pork ribs',
      weight: '280g',
      delta: 1.99,
      image: './assets/images/food/beef.png'
    }],
    addOns: [{
      id: 'coleslaw',
      name: 'Coleslaw',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Fries',
      delta: 1.29,
      image: './assets/images/food/potatos.png'
    }]
  },
  // doubleProteinMeals
  'dp-1': {
    swapOptions: [{
      id: 'steak',
      title: 'Ribeye steak',
      weight: '250g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '500g',
      doubleDelta: 8.99
    }, {
      id: 'sirloin',
      title: 'Sirloin steak',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/beef.png',
      doubleWeight: '600g',
      doubleDelta: 6.99
    }],
    addOns: [{
      id: 'asparagus',
      name: 'Grilled Asparagus',
      delta: 1.49,
      image: './assets/images/food/asparagus.png'
    }, {
      id: 'broccoli',
      name: 'Sautéed Mushrooms',
      delta: 1.29,
      image: './assets/images/food/broccoli.png'
    }]
  },
  'dp-2': {
    swapOptions: [{
      id: 'beef',
      title: 'Grass-fed tenderloin',
      weight: '250g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '500g',
      doubleDelta: 9.99
    }, {
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }],
    addOns: [{
      id: 'asparagus',
      name: 'Roasted Asparagus',
      delta: 1.49,
      image: './assets/images/food/asparagus.png'
    }, {
      id: 'potatoes',
      name: 'Roasted Potatoes',
      delta: 1.29,
      image: './assets/images/food/potatos.png'
    }]
  },
  'dp-3': {
    swapOptions: [{
      id: 'beef',
      title: 'Beef patty',
      weight: '250g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '500g',
      doubleDelta: 4.99
    }, {
      id: 'chicken',
      title: 'Chicken patty',
      weight: '250g',
      delta: 0,
      image: './assets/images/food/chicken.png'
    }],
    addOns: [{
      id: 'bacon',
      name: 'Crispy Bacon',
      delta: 1.49,
      image: './assets/images/food/bacon.png'
    }, {
      id: 'potatoes',
      name: 'Extra Fries',
      delta: 1.29,
      image: './assets/images/food/potatos.png'
    }]
  },
  'dp-4': {
    swapOptions: [{
      id: 'beef',
      title: 'Beef strips',
      weight: '280g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '560g',
      doubleDelta: 6.99
    }, {
      id: 'chicken',
      title: 'Chicken strips',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Sautéed Mushrooms',
      delta: 1.29,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Noodles',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  // burgerRecipesMeals
  'br-1': {
    swapOptions: [{
      id: 'beef',
      title: 'Beef patty',
      weight: '200g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '400g',
      doubleDelta: 4.99
    }, {
      id: 'chicken',
      title: 'Chicken patty',
      weight: '200g',
      delta: 0,
      image: './assets/images/food/chicken.png'
    }, {
      id: 'plant',
      title: 'Plant-based patty',
      weight: '180g',
      delta: 0,
      image: './assets/images/food/peppers.png'
    }],
    addOns: [{
      id: 'bacon',
      name: 'Crispy Bacon',
      delta: 1.49,
      image: './assets/images/food/bacon.png'
    }, {
      id: 'potatoes',
      name: 'Extra Fries',
      delta: 1.29,
      image: './assets/images/food/potatos.png'
    }]
  },
  'br-2': {
    swapOptions: [{
      id: 'beef',
      title: 'Beef patty',
      weight: '200g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '400g',
      doubleDelta: 4.99
    }, {
      id: 'chicken',
      title: 'Chicken patty',
      weight: '200g',
      delta: 0,
      image: './assets/images/food/chicken.png'
    }],
    addOns: [{
      id: 'bacon',
      name: 'Extra Bacon',
      delta: 1.99,
      image: './assets/images/food/bacon.png'
    }, {
      id: 'potatoes',
      name: 'Extra Fries',
      delta: 1.29,
      image: './assets/images/food/potatos.png'
    }]
  },
  'br-3': {
    swapOptions: [{
      id: 'beef',
      title: 'Beef patty',
      weight: '200g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '400g',
      doubleDelta: 4.99
    }, {
      id: 'chicken',
      title: 'Chicken patty',
      weight: '200g',
      delta: 0,
      image: './assets/images/food/chicken.png'
    }, {
      id: 'plant',
      title: 'Plant-based patty',
      weight: '180g',
      delta: 0,
      image: './assets/images/food/peppers.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Sautéed Mushrooms',
      delta: 1.29,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Fries',
      delta: 1.29,
      image: './assets/images/food/potatos.png'
    }]
  },
  'br-4': {
    swapOptions: [{
      id: 'turkey',
      title: 'Turkey patty',
      weight: '200g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '400g',
      doubleDelta: 3.99
    }, {
      id: 'beef',
      title: 'Beef patty',
      weight: '200g',
      delta: 0,
      image: './assets/images/food/beef.png',
      doubleWeight: '400g',
      doubleDelta: 4.99
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Side Salad',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Fries',
      delta: 1.29,
      image: './assets/images/food/potatos.png'
    }]
  },
  // yourTopRatedMeals
  'tr-1': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'shrimp',
      title: 'Garlic shrimp',
      weight: '200g',
      delta: 1.99,
      image: './assets/images/food/peppers.png'
    }],
    addOns: [{
      id: 'asparagus',
      name: 'Extra Zucchini',
      delta: 0.99,
      image: './assets/images/food/asparagus.png'
    }, {
      id: 'broccoli',
      name: 'Side Salad',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }]
  },
  'tr-2': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken thigh',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'beef',
      title: 'Beef strips',
      weight: '250g',
      delta: 2.49,
      image: './assets/images/food/beef.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Green Beans',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Rice',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'tr-4': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'beef',
      title: 'Beef strips',
      weight: '250g',
      delta: 2.49,
      image: './assets/images/food/beef.png'
    }, {
      id: 'falafel',
      title: 'Falafel',
      weight: '200g',
      delta: 0,
      image: './assets/images/food/peppers.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Feta',
      delta: 1.29,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Pita',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'tr-5': {
    swapOptions: [{
      id: 'shrimp',
      title: 'Garlic shrimp',
      weight: '200g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/peppers.png',
      doubleWeight: '400g',
      doubleDelta: 5.99
    }, {
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Broccoli',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Couscous',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'tr-8': {
    swapOptions: [{
      id: 'chicken',
      title: 'Dark meat chicken',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'beef',
      title: 'Beef strips',
      weight: '250g',
      delta: 2.49,
      image: './assets/images/food/beef.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Side Salad',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Rice',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'tr-9': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'beef',
      title: 'Beef strips',
      weight: '250g',
      delta: 2.49,
      image: './assets/images/food/beef.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Pickled Jalapeño',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Rice',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  // newMealsMeals
  'nm-4': {
    swapOptions: [{
      id: 'beef',
      title: 'Beef shawarma',
      weight: '250g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '500g',
      doubleDelta: 6.99
    }, {
      id: 'chicken',
      title: 'Chicken shawarma',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Tomato',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Pita',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'nm-5': {
    swapOptions: [{
      id: 'chicken',
      title: 'Stuffed chicken breast',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'pork',
      title: 'Stuffed pork loin',
      weight: '280g',
      delta: 0,
      image: './assets/images/food/beef.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Feta',
      delta: 1.29,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Orzo',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'nm-7': {
    swapOptions: [{
      id: 'beef',
      title: 'Beef strips',
      weight: '250g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '500g',
      doubleDelta: 6.99
    }, {
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Cranberries',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Rice',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'nm-8': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken thigh',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'tofu',
      title: 'Crispy tofu',
      weight: '250g',
      delta: 0,
      image: './assets/images/food/peppers.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Bell Pepper',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Rice',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'nm-9': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'beef',
      title: 'Beef strips',
      weight: '250g',
      delta: 2.49,
      image: './assets/images/food/beef.png'
    }],
    addOns: [{
      id: 'peppers',
      name: 'Extra Peppers',
      delta: 0.99,
      image: './assets/images/food/peppers.png'
    }, {
      id: 'potatoes',
      name: 'Extra Bread Roll',
      delta: 1.29,
      image: './assets/images/food/potatos.png'
    }]
  },
  // yourFavMeals
  'yf-1': {
    swapOptions: [{
      id: 'beef',
      title: 'Beef meatloaf',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '600g',
      doubleDelta: 5.99
    }, {
      id: 'pork',
      title: 'Pork meatloaf',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/beef.png'
    }],
    addOns: [{
      id: 'potatoes',
      name: 'Extra Wedges',
      delta: 1.29,
      image: './assets/images/food/potatos.png'
    }, {
      id: 'broccoli',
      name: 'Side Salad',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }]
  },
  'yf-2': {
    swapOptions: [{
      id: 'chicken',
      title: 'Dark meat chicken',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'beef',
      title: 'Beef strips',
      weight: '250g',
      delta: 2.49,
      image: './assets/images/food/beef.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Salad',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Pita',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'yf-3': {
    swapOptions: [{
      id: 'steak',
      title: 'Sirloin steak',
      weight: '250g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '500g',
      doubleDelta: 7.99
    }, {
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Walnuts',
      delta: 1.29,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Sweet Potato',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'yf-4': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'pork',
      title: 'Pork tenderloin',
      weight: '280g',
      delta: 0,
      image: './assets/images/food/beef.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Green Beans',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Mash',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  // healthConsciousMeals
  'hc-1': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'beef',
      title: 'Beef strips',
      weight: '250g',
      delta: 2.49,
      image: './assets/images/food/beef.png'
    }],
    addOns: [{
      id: 'asparagus',
      name: 'Extra Carrots',
      delta: 0.99,
      image: './assets/images/food/asparagus.png'
    }, {
      id: 'potatoes',
      name: 'Extra Couscous',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'hc-2': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken wings',
      weight: '350g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '700g',
      doubleDelta: 5.99
    }, {
      id: 'beef',
      title: 'Beef strips',
      weight: '250g',
      delta: 2.49,
      image: './assets/images/food/beef.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Balsamic Glaze',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Wedges',
      delta: 1.29,
      image: './assets/images/food/potatos.png'
    }]
  },
  'hc-3': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken sausage',
      weight: '280g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '560g',
      doubleDelta: 4.99
    }, {
      id: 'pork',
      title: 'Pork sausage',
      weight: '280g',
      delta: 0,
      image: './assets/images/food/beef.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Spinach',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Pasta',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'hc-5': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'beef',
      title: 'Beef strips',
      weight: '250g',
      delta: 2.49,
      image: './assets/images/food/beef.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Pineapple',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Rice',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'hc-9': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'shrimp',
      title: 'Garlic shrimp',
      weight: '200g',
      delta: 1.99,
      image: './assets/images/food/peppers.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Side Salad',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Pasta',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'hc-10': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'beef',
      title: 'Beef strips',
      weight: '250g',
      delta: 2.49,
      image: './assets/images/food/beef.png'
    }],
    addOns: [{
      id: 'asparagus',
      name: 'Extra Asparagus',
      delta: 0.99,
      image: './assets/images/food/asparagus.png'
    }, {
      id: 'potatoes',
      name: 'Side Potatoes',
      delta: 1.29,
      image: './assets/images/food/potatos.png'
    }]
  },
  // specialtiesMeals
  'sp-1': {
    swapOptions: [{
      id: 'steak',
      title: 'Sirloin steak',
      weight: '250g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '500g',
      doubleDelta: 6.99
    }, {
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }],
    addOns: [{
      id: 'asparagus',
      name: 'Extra Asparagus',
      delta: 1.49,
      image: './assets/images/food/asparagus.png'
    }, {
      id: 'potatoes',
      name: 'Extra Smashed Potatoes',
      delta: 1.29,
      image: './assets/images/food/potatos.png'
    }]
  },
  'sp-2': {
    swapOptions: [{
      id: 'beef',
      title: 'Beef chuck',
      weight: '350g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '700g',
      doubleDelta: 6.99
    }, {
      id: 'chicken',
      title: 'Chicken thigh',
      weight: '350g',
      delta: 0,
      image: './assets/images/food/chicken.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Vegetables',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'bread',
      name: 'Crusty Bread',
      delta: 1.29,
      image: './assets/images/food/potatos.png'
    }]
  },
  'sp-3': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'pork',
      title: 'Pork tenderloin',
      weight: '280g',
      delta: 0,
      image: './assets/images/food/beef.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Greens',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Potatoes',
      delta: 1.29,
      image: './assets/images/food/potatos.png'
    }]
  },
  'sp-5': {
    swapOptions: [{
      id: 'steak',
      title: 'Sirloin steak',
      weight: '250g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '500g',
      doubleDelta: 6.99
    }, {
      id: 'chicken',
      title: 'Chicken strips',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }],
    addOns: [{
      id: 'peppers',
      name: 'Extra Bell Peppers',
      delta: 0.99,
      image: './assets/images/food/peppers.png'
    }, {
      id: 'potatoes',
      name: 'Extra Noodles',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  // kidFriendlyMeals
  'kf-1': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken sausage',
      weight: '280g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '560g',
      doubleDelta: 4.99
    }, {
      id: 'pork',
      title: 'Pork sausage',
      weight: '280g',
      delta: 0,
      image: './assets/images/food/beef.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Spinach',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Pasta',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'kf-2': {
    swapOptions: [{
      id: 'turkey',
      title: 'Turkey mince',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'beef',
      title: 'Beef mince',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/beef.png',
      doubleWeight: '600g',
      doubleDelta: 5.99
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Side Salad',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'bread',
      name: 'Garlic Bread',
      delta: 1.49,
      image: './assets/images/food/potatos.png'
    }]
  },
  'kf-6': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'pork',
      title: 'Pork tenderloin',
      weight: '280g',
      delta: 0,
      image: './assets/images/food/beef.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Greens',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Potatoes',
      delta: 1.29,
      image: './assets/images/food/potatos.png'
    }]
  },
  'kf-9': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'turkey',
      title: 'Turkey breast',
      weight: '280g',
      delta: 0,
      image: './assets/images/food/chicken.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Cranberry',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Crackers',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'kf-10': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken thigh',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'beef',
      title: 'Beef strips',
      weight: '250g',
      delta: 2.49,
      image: './assets/images/food/beef.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Green Beans',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Rice',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  // recipeGridMeals
  'rg-1': {
    swapOptions: [{
      id: 'pork',
      title: 'Pork tenderloin',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '600g',
      doubleDelta: 5.99
    }, {
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'beef',
      title: 'Beef strips',
      weight: '250g',
      delta: 2.49,
      image: './assets/images/food/beef.png'
    }],
    addOns: [{
      id: 'peppers',
      name: 'Extra Peppers',
      delta: 0.99,
      image: './assets/images/food/peppers.png'
    }, {
      id: 'potatoes',
      name: 'Extra Tortillas',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'rg-2': {
    swapOptions: [{
      id: 'salmon',
      title: 'Atlantic salmon',
      weight: '200g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/peppers.png',
      doubleWeight: '400g',
      doubleDelta: 5.99
    }, {
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }],
    addOns: [{
      id: 'asparagus',
      name: 'Extra Asparagus',
      delta: 0.99,
      image: './assets/images/food/asparagus.png'
    }, {
      id: 'potatoes',
      name: 'Extra Rice',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'rg-3': {
    swapOptions: [{
      id: 'beef',
      title: 'Bulgogi beef',
      weight: '250g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '500g',
      doubleDelta: 6.99
    }, {
      id: 'chicken',
      title: 'Chicken thigh',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Pickled Daikon',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Rice',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'rg-7': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken thigh',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'pork',
      title: 'Pork tenderloin',
      weight: '280g',
      delta: 0,
      image: './assets/images/food/beef.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Green Beans',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Mash',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'rg-9': {
    swapOptions: [{
      id: 'steak',
      title: 'Sirloin steak',
      weight: '250g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '500g',
      doubleDelta: 7.99
    }, {
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }],
    addOns: [{
      id: 'asparagus',
      name: 'Herb Butter',
      delta: 0.99,
      image: './assets/images/food/asparagus.png'
    }, {
      id: 'potatoes',
      name: 'Extra Frites',
      delta: 1.29,
      image: './assets/images/food/potatos.png'
    }]
  },
  // recipeGridMeals2
  'rg2-1': {
    swapOptions: [{
      id: 'pork',
      title: 'Pulled pork',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '600g',
      doubleDelta: 5.99
    }, {
      id: 'chicken',
      title: 'Pulled chicken',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Slaw',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Buns',
      delta: 1.29,
      image: './assets/images/food/potatos.png'
    }]
  },
  'rg2-3': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'beef',
      title: 'Beef strips',
      weight: '250g',
      delta: 2.49,
      image: './assets/images/food/beef.png'
    }, {
      id: 'shrimp',
      title: 'Garlic shrimp',
      weight: '200g',
      delta: 1.99,
      image: './assets/images/food/peppers.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Avocado Crema',
      delta: 1.29,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Tortillas',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'rg2-4': {
    swapOptions: [{
      id: 'pork',
      title: 'Pork chop',
      weight: '280g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '560g',
      doubleDelta: 5.99
    }, {
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Broccolini',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Mash',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'rg2-8': {
    swapOptions: [{
      id: 'salmon',
      title: 'Atlantic salmon',
      weight: '200g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/peppers.png',
      doubleWeight: '400g',
      doubleDelta: 5.99
    }, {
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Edamame',
      delta: 1.29,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Rice',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  // recipeGridMeals3
  'rg3-1': {
    swapOptions: [{
      id: 'duck',
      title: 'Duck leg',
      weight: '280g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '560g',
      doubleDelta: 3.99
    }, {
      id: 'chicken',
      title: 'Chicken thigh',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Vegetables',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Wild Rice',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'rg3-3': {
    swapOptions: [{
      id: 'beef',
      title: 'Szechuan beef',
      weight: '250g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '500g',
      doubleDelta: 6.99
    }, {
      id: 'chicken',
      title: 'Chicken strips',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'tofu',
      title: 'Crispy tofu',
      weight: '250g',
      delta: 0,
      image: './assets/images/food/peppers.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Bok Choy',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Noodles',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'rg3-5': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken thigh',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'beef',
      title: 'Beef strips',
      weight: '250g',
      delta: 2.49,
      image: './assets/images/food/beef.png'
    }],
    addOns: [{
      id: 'potatoes',
      name: 'Extra Potatoes',
      delta: 1.29,
      image: './assets/images/food/potatos.png'
    }, {
      id: 'broccoli',
      name: 'Tahini Drizzle',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }]
  },
  'rg3-7': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'lamb',
      title: 'Lamb shoulder',
      weight: '250g',
      delta: 2.99,
      image: './assets/images/food/beef.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Spinach',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Naan',
      delta: 1.29,
      image: './assets/images/food/potatos.png'
    }]
  },
  // aapiMeals
  'aapi-1': {
    swapOptions: [{
      id: 'pork',
      title: 'Pork chop',
      weight: '280g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '560g',
      doubleDelta: 5.99
    }, {
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Mozzarella',
      delta: 1.49,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Rice',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'aapi-2': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken thigh',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'lamb',
      title: 'Lamb shoulder',
      weight: '250g',
      delta: 2.99,
      image: './assets/images/food/beef.png'
    }, {
      id: 'tofu',
      title: 'Crispy tofu',
      weight: '250g',
      delta: 0,
      image: './assets/images/food/peppers.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Raisins',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Yogurt',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'aapi-4': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken satay',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'beef',
      title: 'Beef satay',
      weight: '250g',
      delta: 2.49,
      image: './assets/images/food/beef.png'
    }, {
      id: 'tofu',
      title: 'Tofu satay',
      weight: '250g',
      delta: 0,
      image: './assets/images/food/peppers.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Cucumber',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Rice',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  'aapi-6': {
    swapOptions: [{
      id: 'pork',
      title: 'Pork & shrimp dumplings',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/beef.png',
      doubleWeight: '600g',
      doubleDelta: 7.99
    }, {
      id: 'chicken',
      title: 'Chicken dumplings',
      weight: '300g',
      delta: 0,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 6.99
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Dipping Sauce',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'potatoes',
      name: 'Extra Noodles',
      delta: 0.99,
      image: './assets/images/food/potatos.png'
    }]
  },
  // yourMealsPreSelected
  'ym-1': {
    swapOptions: [{
      id: 'chicken',
      title: 'Chicken breast',
      weight: '300g',
      delta: 0,
      isDefault: true,
      image: './assets/images/food/chicken.png',
      doubleWeight: '600g',
      doubleDelta: 4.99
    }, {
      id: 'pork',
      title: 'Pork tenderloin',
      weight: '280g',
      delta: 0,
      image: './assets/images/food/beef.png'
    }],
    addOns: [{
      id: 'broccoli',
      name: 'Extra Panko',
      delta: 0.99,
      image: './assets/images/food/broccoli.png'
    }, {
      id: 'asparagus',
      name: 'Extra Zucchini',
      delta: 0.99,
      image: './assets/images/food/asparagus.png'
    }]
  }
};

// Generic add-ons for non-customizable meals — shown on PDP as "Tastes even better with"
var defaultAddOns = [{
  id: 'sourdough',
  name: 'Warm Sourdough',
  delta: 1.49,
  image: './assets/images/food/potatos.png'
}, {
  id: 'caesar',
  name: 'Caesar Salad',
  delta: 1.79,
  image: './assets/images/food/broccoli.png'
}, {
  id: 'asparagus',
  name: 'Extra Asparagus',
  delta: 0.99,
  image: './assets/images/food/asparagus.png'
}];
Object.assign(window, {
  mealCustomizations: mealCustomizations,
  defaultAddOns: defaultAddOns
});