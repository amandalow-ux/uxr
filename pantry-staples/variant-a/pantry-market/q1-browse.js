// Q1 category browsing sits on top of the existing Market assortment and filters.
(function () {
  if (new URLSearchParams(location.search).get('variant') !== 'q1') return;

  var illustrations = [
    'discount.svg', 'medal.svg', 'salad-bread.svg', 'pancakes.svg', 'cake.svg',
    'lunch-box.svg', 'dinner.svg', 'pet-food.svg', 'beyond-box'
  ];
  var names = ['Weekly Deals', 'New & Bestsellers', 'Appetizers & More', 'Breakfasts', 'Desserts', 'Lunch', 'Proteins', 'Healthy Dog Food', 'Beyond the Box'];
  var grocery = new URLSearchParams(location.search).get('categories') === 'grocery';
  if (grocery) {
    names = ['Fresh produce', 'Meat & seafood', 'Pantry staples', 'Breakfast', 'Quick lunches', 'Sides & appetizers', 'Snacks', 'Desserts & treats', 'Sauces & seasonings'];
    illustrations = ['broccoli.svg', 'dinner.svg', 'fallback.svg', 'pancakes.svg', 'lunch-box.svg', 'salad-bread.svg', 'salad-bread.svg', 'cake.svg', 'fallback.svg'];
    document.querySelectorAll('#page-market .market-chip').forEach(function (chip, index) { chip.textContent = names[index]; });
  }
  var browse = document.getElementById('q1Browse');
  var grid = document.getElementById('q1CategoryGrid');
  var back = document.getElementById('q1Back');
  var page = document.getElementById('page-market');

  function showHome(focus) {
    var selected = page.querySelector('.market-chip[aria-selected="true"]');
    if (selected) selected.click();
    document.documentElement.classList.add('market-q1-home');
    browse.hidden = false;
    back.hidden = true;
    page.scrollTop = 0;
    if (focus) focus.focus({ preventScroll: true });
  }

  names.forEach(function (name, index) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'q1-browse__tile';
    var graphic = document.createElement('span');
    graphic.className = 'q1-browse__image';
    graphic.setAttribute('aria-hidden', 'true');
    graphic.dataset.zestComponent = 'Card.Navigational';
    graphic.dataset.zestProps = '{"variant":"themeElevated","padding":"none"}';
    var artwork = document.createElement('span');
    artwork.className = 'q1-browse__art' + (!grocery && index === 0 ? ' q1-browse__art--discount' : '') + (!grocery && index === 8 ? ' q1-browse__art--beyond' : '');
    if (!grocery && index === 8) {
      var beyond = document.createElement('span');
      beyond.className = 'q1-browse__beyond';
      ['sweet-potato', 'spring-onion', 'bell-pepper', 'radish', 'onion', 'box'].forEach(function (part) {
        var layer = document.createElement('span');
        layer.className = 'q1-browse__beyond-' + part;
        var partImage = document.createElement('img');
        partImage.src = 'images/categories/beyond-' + part + '.svg';
        partImage.alt = '';
        layer.appendChild(partImage);
        beyond.appendChild(layer);
      });
      artwork.appendChild(beyond);
    } else {
      var image = document.createElement('img');
      image.src = 'images/categories/' + illustrations[index];
      image.alt = '';
      artwork.appendChild(image);
    }
    graphic.appendChild(artwork);
    var label = document.createElement('span');
    label.textContent = name;
    button.append(graphic, label);
    button.addEventListener('click', function () {
      document.documentElement.classList.remove('market-q1-home');
      browse.hidden = true;
      back.hidden = false;
      var chip = Array.from(page.querySelectorAll('.market-chip')).find(function (item) { return item.textContent.trim() === name; });
      if (chip && chip.getAttribute('aria-selected') !== 'true') chip.click();
      page.scrollTop = 0;
      back.focus({ preventScroll: true });
      back._returnTile = button;
    });
    grid.appendChild(button);
  });
  back.addEventListener('click', function () { showHome(back._returnTile); });
  var readonlyCategory = new URLSearchParams(location.search).get('readonlyCategory');
  if (readonlyCategory) {
    // shop-addons attaches the product filters at DOMContentLoaded.
    document.addEventListener('DOMContentLoaded', function () {
      browse.hidden = true;
      back.hidden = false;
      var chip = Array.from(page.querySelectorAll('.market-chip')).find(function (item) { return item.textContent.trim() === readonlyCategory; });
      if (chip && chip.getAttribute('aria-selected') !== 'true') chip.click();
      page.scrollTop = 0;
    });
  } else {
    showHome();
  }
})();
