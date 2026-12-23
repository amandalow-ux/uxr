var DEFAULT_CART_CONFIG = {
  planSize: 6,
  people: 2,
  pricePerServing: 9.99,
  shippingFee: 0,
  initialCart: {}
};
function useCart(config) {
  config = Object.assign({}, DEFAULT_CART_CONFIG, config || {});
  var _useState = React.useState(config.initialCart);
  var items = _useState[0];
  var setItems = _useState[1];
  function addMeal(meal) {
    var id = meal && meal.id !== undefined ? meal.id : meal;
    setItems(function (prev) {
      return Object.assign({}, prev, {
        [id]: (prev[id] || 0) + 1
      });
    });
  }
  function removeMeal(meal) {
    var id = meal && meal.id !== undefined ? meal.id : meal;
    setItems(function (prev) {
      var next = Object.assign({}, prev);
      if (next[id] > 1) {
        next[id] -= 1;
      } else {
        delete next[id];
      }
      return next;
    });
  }
  function swapMeal(oldMeal, newMeal) {
    var oldId = oldMeal && oldMeal.id !== undefined ? oldMeal.id : oldMeal;
    var newId = newMeal && newMeal.id !== undefined ? newMeal.id : newMeal;
    setItems(function (prev) {
      var next = Object.assign({}, prev);
      delete next[oldId];
      next[newId] = (next[newId] || 0) + 1;
      return next;
    });
  }
  function clearCart() {
    setItems({});
  }
  var totalMeals = Object.values(items).reduce(function (sum, q) {
    return sum + q;
  }, 0);
  var numberOfServings = totalMeals * config.people;
  var isBoxFull = totalMeals >= config.planSize;
  function getCartItems(mealsData) {
    return Object.entries(items).map(function (entry) {
      var id = entry[0];
      var qty = entry[1];
      var meal = (mealsData || []).find(function (m) {
        return String(m.id) === String(id);
      });
      return meal ? {
        meal: meal,
        quantity: qty
      } : null;
    }).filter(Boolean);
  }
  function getTotals(mealsData) {
    var cartItems = getCartItems(mealsData);
    // surcharge is per recipe × people (PerMeal strategy, matching production)
    var surchargeTotal = cartItems.reduce(function (sum, item) {
      return sum + (parseFloat(item.meal.surcharge) || 0) * config.people * item.quantity;
    }, 0);
    var basePrice = numberOfServings * config.pricePerServing;
    var subtotal = basePrice + surchargeTotal;
    var total = subtotal + config.shippingFee;
    return {
      numberOfServings: numberOfServings,
      pricePerServing: config.pricePerServing,
      basePrice: basePrice,
      surchargeTotal: surchargeTotal,
      subtotal: subtotal,
      shipping: config.shippingFee,
      total: total
    };
  }
  return {
    items: items,
    setCart: setItems,
    totalMeals: totalMeals,
    numberOfServings: numberOfServings,
    mealsRemaining: Math.max(0, config.planSize - totalMeals),
    isMinimumMet: totalMeals >= config.planSize,
    isBoxFull: isBoxFull,
    planSize: config.planSize,
    people: config.people,
    addMeal: addMeal,
    removeMeal: removeMeal,
    swapMeal: swapMeal,
    clearCart: clearCart,
    getCartItems: getCartItems,
    getTotals: getTotals
  };
}

// ── CartContext ───────────────────────────────────────────────────────────────
// Provides cart state globally so any component can consume it without prop drilling.
var CartContext = React.createContext(null);
function CartProvider({
  initialCart,
  planSize,
  people,
  pricePerServing,
  shippingFee,
  children
}) {
  // Plan config is stateful so PlanSettingsPage can update it at runtime
  var _planState = React.useState({
    planSize: planSize || 6,
    people: people || 2,
    pricePerServing: pricePerServing || 9.99,
    shippingFee: shippingFee || 0
  });
  var planConfig = _planState[0];
  var setPlanConfig = _planState[1];
  var _itemsState = React.useState(function () { return ControlState.readCart(initialCart || {}); });
  var items = _itemsState[0];
  var setItems = _itemsState[1];
  React.useEffect(function () { ControlState.writeCart(items); }, [items]);
  function addMeal(meal) {
    var id = meal && meal.id !== undefined ? meal.id : meal;
    setItems(function (prev) {
      return Object.assign({}, prev, {
        [id]: (prev[id] || 0) + 1
      });
    });
  }
  function removeMeal(meal) {
    var id = meal && meal.id !== undefined ? meal.id : meal;
    setItems(function (prev) {
      var next = Object.assign({}, prev);
      if (next[id] > 1) {
        next[id] -= 1;
      } else {
        delete next[id];
      }
      return next;
    });
  }
  function swapMeal(oldMeal, newMeal) {
    var oldId = oldMeal && oldMeal.id !== undefined ? oldMeal.id : oldMeal;
    var newId = newMeal && newMeal.id !== undefined ? newMeal.id : newMeal;
    setItems(function (prev) {
      var next = Object.assign({}, prev);
      delete next[oldId];
      next[newId] = (next[newId] || 0) + 1;
      return next;
    });
  }
  function clearCart() {
    setItems({});
  }
  var totalMeals = Object.values(items).reduce(function (sum, q) {
    return sum + q;
  }, 0);
  var numberOfServings = totalMeals * planConfig.people;
  var isBoxFull = totalMeals >= planConfig.planSize;
  function getCartItems(mealsData) {
    return Object.entries(items).map(function (entry) {
      var id = entry[0];
      var qty = entry[1];
      var meal = (mealsData || []).find(function (m) {
        return String(m.id) === String(id);
      });
      return meal ? {
        meal: meal,
        quantity: qty
      } : null;
    }).filter(Boolean);
  }
  function getTotals(mealsData) {
    var cartItems = getCartItems(mealsData);
    var surchargeTotal = cartItems.reduce(function (sum, item) {
      return sum + (parseFloat(item.meal.surcharge) || 0) * planConfig.people * item.quantity;
    }, 0);
    var basePrice = numberOfServings * planConfig.pricePerServing;
    var subtotal = basePrice + surchargeTotal;
    var total = subtotal + planConfig.shippingFee;
    return {
      numberOfServings: numberOfServings,
      pricePerServing: planConfig.pricePerServing,
      people: planConfig.people,
      basePrice: basePrice,
      surchargeTotal: surchargeTotal,
      subtotal: subtotal,
      shipping: planConfig.shippingFee,
      total: total
    };
  }
  var contextValue = {
    items: items,
    setCart: setItems,
    totalMeals: totalMeals,
    numberOfServings: numberOfServings,
    mealsRemaining: Math.max(0, planConfig.planSize - totalMeals),
    isMinimumMet: totalMeals >= planConfig.planSize,
    isBoxFull: isBoxFull,
    planSize: planConfig.planSize,
    people: planConfig.people,
    pricePerServing: planConfig.pricePerServing,
    addMeal: addMeal,
    removeMeal: removeMeal,
    swapMeal: swapMeal,
    clearCart: clearCart,
    getCartItems: getCartItems,
    getTotals: getTotals,
    setPlanConfig: setPlanConfig
  };
  return React.createElement(CartContext.Provider, {
    value: contextValue
  }, children);
}
function useCartContext() {
  var ctx = React.useContext(CartContext);
  if (!ctx) throw new Error('useCartContext must be used within CartProvider');
  return ctx;
}
Object.assign(window, {
  useCart: useCart,
  useCartContext: useCartContext,
  CartContext: CartContext,
  CartProvider: CartProvider,
  DEFAULT_CART_CONFIG: DEFAULT_CART_CONFIG
});
