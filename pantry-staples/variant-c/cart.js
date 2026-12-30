function ControlCart(props) {
  var h = React.createElement;
  var choices = ControlState.readChoices();
  var choiceInfo = {
    original: null,
    double: { label: '2x Chicken Breast Strips', price: 2.99 },
    steak: { label: 'Sirloin Steak', price: 3.99 },
    tofu: { label: 'Tofu', price: 0 },
    rice: { label: 'Jasmine Rice instead of Couscous', price: 0 },
    feta: { label: 'Add Feta Cheese', price: 0.99 }
  };
  var rows = [];
  Object.keys(props.cart).forEach(function (id) {
    var quantity = props.cart[id];
    var meal = findMealById(id);
    if (!meal || !quantity) return;
    if (id !== '2') { rows.push({ meal: meal, quantity: quantity }); return; }
    var groups = {};
    for (var i = 0; i < quantity; i++) {
      var choice = choices[i] || 'original';
      groups[choice] = (groups[choice] || 0) + 1;
    }
    Object.keys(groups).forEach(function (choice) { rows.push({ meal: meal, quantity: groups[choice], customization: choiceInfo[choice], name: ControlState.mealTitle(choice), subtitle: choice === 'rice' ? ControlState.mealSubtitle(choice) : null }); });
  });
  var count = Object.values(props.cart).reduce(function (sum, quantity) { return sum + quantity; }, 0);
  var addons = Object.values(props.addons || {});
  var addonCount = addons.reduce(function (sum, item) { return sum + item.quantity; }, 0);
  var addonTotal = addons.reduce(function (sum, item) { return sum + item.price * item.quantity; }, 0);
  var customCount = rows.reduce(function (sum, item) { return sum + (item.customization && item.customization.price > 0 ? item.quantity : 0); }, 0);
  var customTotal = rows.reduce(function (sum, item) { return sum + (item.customization ? item.customization.price * 2 * item.quantity : 0); }, 0);
  var billedMeals = count ? Math.max(2, count) : 0;
  var mealTotal = billedMeals * 26.98;
  var benefit = customTotal * 0.1;
  var total = mealTotal + customTotal + addonTotal + 10.99 - benefit;
  var picks = [
    ['Chocolate Chip Cookie Skillet', 'market-chocolate-chip-cookie-skillet.jpg'],
    ['Garlic Bread', 'market-garlic-bread.jpg'],
    ['Honey Butter Cornbread', 'market-honey-butter-cornbread.jpg'],
    ['Mini Cheesecake', 'market-mini-cheesecake.jpg'],
    ['Mac and Cheese', 'market-mac-and-cheese.jpg']
  ];
  var nav = [{icon:'homeStore', label:'Home'}, {icon:'menuStore', label:'Menu'}, {icon:'helloFriends', label:'HelloFriends'}, {icon:'bookmarkOutline', label:'Cookbook'}, {icon:'settings', label:'Profile'}];
  function priceRow(label, price, extraClass) { return h('div', { className: 'control-cart__price-row ' + (extraClass || '') }, h('span', null, label), h('span', null, price)); }
  function nudge(content) { return h('div', { className: 'control-cart__nudge' }, h('span', { className: 'control-cart__nudge-plus', 'aria-hidden': 'true' }, '+'), h('span', { className: 'control-cart__nudge-text' }, content), h('span', { className: 'control-cart__nudge-chevron', 'aria-hidden': 'true' }, '›')); }
  return h('section', { className: 'control-cart', 'data-control-cart': true, 'aria-label': 'Your order' },
    h('header', { className: 'control-cart__header' },
      h('button', { className: 'control-cart__back', type: 'button', onClick: props.onClose, 'aria-label': 'Back to menu' },
        h('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, h('path', { d: 'm5.586 12 8.485-8.485 1.414 1.414-7.07 7.07 7.07 7.072-1.414 1.414L5.586 12Z' }))),
      h('div', { className: 'control-cart__heading' },
        h('div', { className: 'control-cart__title-row' }, h('h1', null, 'Your order'), h('span', { className: 'control-cart__badge', 'aria-label': (count + addonCount) + ' items' }, count + addonCount)),
        h('p', null, 'Edit by Wed, May 7')),
      h('span', { className: 'control-cart__spacer', 'aria-hidden': true })),
    h('div', { className: 'control-cart__scroll' },
      h('div', { className: 'control-cart__title-row control-cart__section-title' }, h('h2', null, 'Meals'), h('span', { className: 'control-cart__badge', 'aria-hidden': true }, count)),
      h('div', { role: 'list', className: 'control-cart__items' }, rows.map(function (item, index) {
        var custom = item.customization;
        return h('article', { role: 'listitem', className: 'control-cart__item', key: item.meal.id + '-' + index },
          h('div', { className: 'control-cart__image-column' },
            h('img', { className: 'control-cart__image', src: item.meal.img, alt: '' }),
            h('span', { className: 'control-cart__servings' }, h('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, h('path', { d: 'M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-2a3 3 0 1 1 0-6 3 3 0 0 1 0 6ZM3 22a9 9 0 0 1 18 0h-2a7 7 0 0 0-14 0H3Z' })), item.quantity * 2, ' serv')),
          h('div', { className: 'control-cart__item-body' },
            h('div', null, h('h3', null, item.name || item.meal.name), item.subtitle && h('p', { className: 'control-cart__subtitle' }, item.subtitle)),
            custom && h('div', { className: 'control-cart__custom' },
              h('span', null, h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2.5', 'aria-hidden': 'true' }, h('path', { d: 'M12 4L20 12M16 12H20V8M12 20L4 12M8 12H4V16' })), custom.label),
              custom.price > 0 && h('span', { className: 'control-cart__surcharge' }, '+$', (custom.price * 2 * item.quantity).toFixed(2))),
            h('div', { className: 'control-cart__stepper', role: 'group', 'aria-label': 'Quantity: ' + item.quantity },
              h('span', { 'aria-hidden': true }, '−'), h('strong', { 'aria-hidden': true }, item.quantity), h('span', { 'aria-hidden': true }, '+'))));
      })),
      count === 3 && nudge(h(React.Fragment, null, h('strong', null, 'Add a 4th meal'), ' for only ', h('s', null, '$13.82'), ' ', h('strong', { className: 'control-cart__promo' }, '$11.99'), ' per serving!')),
      h('section', { className: 'control-cart__section' },
        h('div', { className: 'control-cart__title-row' }, h('h2', null, 'Add-ons'), h('span', { className: 'control-cart__badge' }, addonCount)),
        addons.length ? h('div', { role: 'list', className: 'control-cart__items' }, addons.map(function (item) {
          return h('article', { className: 'control-cart__item', role: 'listitem', key: item.id },
            h('div', { className: 'control-cart__image-column' }, h('img', { className: 'control-cart__image', src: item.img, alt: '' })),
            h('div', { className: 'control-cart__item-body' }, h('h3', null, item.name), h('p', null, '$' + (item.price * item.quantity).toFixed(2)),
              h('div', { className: 'control-cart__stepper', role: 'group', 'aria-label': 'Quantity, ' + item.name },
                h('button', { type: 'button', 'aria-label': 'Remove one ' + item.name, onClick: function () { props.onChangeAddon(item, -1); } }, '−'),
                h('strong', { 'aria-live': 'polite' }, item.quantity),
                h('button', { type: 'button', 'aria-label': 'Add one ' + item.name, onClick: function () { props.onChangeAddon(item, 1); } }, '+'))));
        })) : nudge(h('strong', null, 'Shop for desserts, sides, and more'))),
      h('section', { className: 'control-cart__section' },
        h('div', { className: 'control-cart__section-head' }, h('h2', null, 'Top picks'), h('span', { className: 'control-cart__browse' }, 'Browse all')),
        h('div', { className: 'control-cart__picks', role: 'list' }, picks.map(function (pick) {
          return h('div', { className: 'control-cart__pick', key: pick[0], role: 'listitem' },
            h('div', { className: 'control-cart__pick-image' }, h('img', { src: 'assets/cart/' + pick[1], alt: '' }), h('span', { className: 'control-cart__pick-plus', 'aria-hidden': true }, '+')),
            h('div', { className: 'control-cart__pick-name' }, pick[0]));
        }))),
      h('section', { className: 'control-cart__section control-cart__delivery' },
        h('h2', null, 'Ordering & delivery'),
        h('p', null, 'Your order will be placed on ', h('strong', null, 'Wednesday, May 7 11:59 PM')),
        h('div', { className: 'control-cart__delivery-window' },
          h('svg', { viewBox: '0 0 24 24', 'aria-hidden': true }, h('path', { d: 'M2 14V4H16V6H17L22 11.54V18H19.73a2 2 0 1 1-3.46 0H9.73a2 2 0 1 1-3.46 0H4v-4H2Zm2-8v6h10V6H4Zm2 8v2h14v-3.69L16.11 8H16v6H6Z' })),
          h('span', null, 'Delivery window', h('strong', null, 'Sat, May 10, 8:00 AM - 12:00 PM')), h('span', { className: 'control-cart__nudge-chevron', 'aria-hidden': true }, '›'))),
      h('section', { className: 'control-cart__section control-cart__summary' },
        h('h2', null, 'Order total'),
        h('div', { className: 'control-cart__benefit' }, h('span', { className: 'control-cart__benefit-icon', 'aria-hidden': true }, '%'), h('strong', null, customCount ? '$' + benefit.toFixed(2) + ' saved!' : 'Rewards available'), h('span', null, 'Check benefits')),
        priceRow(billedMeals + ' Meals for 2 people', '$' + mealTotal.toFixed(2)),
        customCount > 0 && priceRow(customCount + (customCount === 1 ? ' Specialty & custom' : ' Specialties & custom'), '$' + customTotal.toFixed(2)),
        customCount > 0 && priceRow('10% off Specialties', '-$' + benefit.toFixed(2), 'control-cart__discount'),
        addonCount > 0 && priceRow('Add-ons', '$' + addonTotal.toFixed(2)),
        priceRow('Shipping', '$10.99'), priceRow('Total', '$' + total.toFixed(2), 'control-cart__price-row--total'))),
    h(PantryOrderToast), h('div', { className: 'control-cart__checkout' }, h('button', { type: 'button' }, 'Continue')),
    h('nav', { className: 'control-cart__nav', 'aria-label': 'Main navigation' }, nav.map(function (item) {
      return h('div', { className: 'control-cart__nav-item', key: item.label }, Icons[item.icon](24, '#676767'), h('span', null, item.label));
    })));
}
