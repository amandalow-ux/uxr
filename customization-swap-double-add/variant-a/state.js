(function () {
  var CART_KEY = 'customization-variant-a-cart';
  var CHOICES_KEY = 'customization-variant-a-choices';
  var targetId = '2';
  var navigation = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  if ((navigation && navigation.type === 'reload') || (!navigation && performance.navigation && performance.navigation.type === 1)) {
    [CART_KEY, CHOICES_KEY, 'variant-a-protein', 'variant-a-addons'].forEach(function (key) {
      sessionStorage.removeItem(key);
    });
    // The add-on baseline saves its own display state separately.
    try {
      Object.keys(localStorage).filter(function (key) {
        return key.indexOf('specx-proto:variant-a:subcategory-rte-addons:') === 0;
      }).forEach(function (key) { localStorage.removeItem(key); });
    } catch (error) { /* Storage can be unavailable in restricted browsers. */ }
  }
  function read(key, fallback) {
    try { var value = sessionStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
    catch (error) { return fallback; }
  }
  function write(key, value) { sessionStorage.setItem(key, JSON.stringify(value)); }
  window.ControlState = {
    readCart: function (fallback) { return read(CART_KEY, fallback); },
    writeCart: function (cart) { write(CART_KEY, cart); },
    readChoices: function () { return read(CHOICES_KEY, []); },
    hasCustomization: function (quantity) {
      return quantity > 0 && this.readChoices().slice(0, quantity).some(function (choice) { return choice && choice !== 'original'; });
    },
    mealTitle: function (choice) {
      return {
        original: 'Mediterranean Chicken Bowls',
        double: 'Mediterranean 2x Chicken Bowls',
        steak: 'Mediterranean Steak Bowls',
        tofu: 'Mediterranean Tofu Bowls',
        rice: 'Mediterranean Chicken Bowls',
        feta: 'Mediterranean Chicken Bowls with Feta Cheese'
      }[choice] || 'Mediterranean Chicken Bowls';
    },
    mealSubtitle: function (choice) { return choice === 'rice' ? 'with Jasmine Rice & Lemon Yogurt' : 'with Couscous & Lemon Yogurt'; },
    selectedTitle: function (quantity) {
      var choices = this.readChoices().slice(0, quantity);
      if (!quantity || choices.length !== quantity || choices.some(function (choice) { return choice !== choices[0]; })) return this.mealTitle('original');
      return this.mealTitle(choices[0]);
    },
    selectedSubtitle: function (quantity) {
      var choices = this.readChoices().slice(0, quantity);
      if (!quantity || choices.length !== quantity || choices.some(function (choice) { return choice !== choices[0]; })) return this.mealSubtitle('original');
      return this.mealSubtitle(choices[0]);
    },
    recordChoice: function (choice) {
      var choices = this.readChoices();
      choices.push(choice);
      write(CHOICES_KEY, choices);
    },
    removeLastChoice: function () {
      var choices = this.readChoices();
      choices.pop();
      write(CHOICES_KEY, choices);
      sessionStorage.setItem('variant-a-protein', choices.length ? choices[choices.length - 1] : 'original');
    },
    addTarget: function (choice) {
      var cart = this.readCart({ 'ym-1': 1, 'ym-2': 1, 'ym-3': 1 });
      cart[targetId] = (cart[targetId] || 0) + 1;
      this.recordChoice(choice);
      this.writeCart(cart);
      sessionStorage.setItem('variant-a-protein', choice);
    }
  };
})();
