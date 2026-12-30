(function () {
  var params = new URLSearchParams(location.search);
  if (!params.has('pantryMarket')) return;
  var items = {};
  var byName = {
    'Avocado 140g': 'mkt-rod-pantry-avocado',
    'Bagelista Everything Bagels': 'mkt-rod-pantry-bagels',
    'Peanut Butter': 'mkt-rod-pantry-peanut-butter',
    'Purely Elizabeth Original Ancient Grain Granola': 'mkt-rod-pantry-granola',
    'Olive Oil': 'mkt-rod-pantry-olive-oil',
    'Marinara Sauce': 'mkt-rod-pantry-marinara'
  };
  function product(card) {
    var image = card.querySelector('img');
    var name = readableName(card);
    var src = image ? image.getAttribute('src') : '';
    return { id: byName[name] || 'market-' + card.dataset.product, name: name,
      price: parseFloat(card.dataset.price) || 0, img: src.indexOf('../') === 0 ? src.slice(3) : 'pantry-market/' + src };
  }
  function send(card, quantity) {
    window.parent.postMessage({ type: 'pantry-quantity', product: product(card), quantity: quantity }, '*');
  }
  function applyItems() {
    document.querySelectorAll('#page-market .product-card[data-product]').forEach(function (card) {
      var item = items[product(card).id];
      var quantity = item ? item.quantity : 0;
      if (quantity) selectGridCard(card, quantity);
      else deselectGridCard(card);
    });
    document.querySelectorAll('#page-market .fav-card[data-product]').forEach(function (card) {
      var item = items[product(card).id];
      var quantity = item ? item.quantity : 0;
      card.classList.toggle('is-selected', quantity > 0);
      var val = card.querySelector('.fav-card__qty');
      if (val) val.textContent = quantity || 1;
    });
    renderResults();
  }
  var input, results, empty;
  function renderResults() {
    if (!input) return;
    var query = input.value.trim().toLowerCase();
    results.replaceChildren();
    if (!query) { empty.textContent = ''; return; }
    var cards = Array.from(document.querySelectorAll('#page-market .store-grid .product-card'));
    var matches = cards.filter(function (card) {
      return (readableName(card) + ' ' + (card.dataset.categories || '').replace(/-/g, ' ')).toLowerCase().includes(query);
    });
    empty.textContent = matches.length ? '' : 'No results. Try another search.';
    matches.forEach(function (card) {
      var data = product(card), item = items[data.id], quantity = item ? item.quantity : 0;
      var row = document.createElement('article');
      row.className = 'pantry-search-result';
      var image = document.createElement('img');
      image.src = card.querySelector('img').getAttribute('src'); image.alt = '';
      var info = document.createElement('div');
      var name = document.createElement('strong'); name.textContent = data.name;
      var price = document.createElement('div'); price.textContent = '$' + data.price.toFixed(2);
      info.append(name, price);
      var controls = document.createElement('div'); controls.className = 'pantry-search-controls';
      function button(label, text, delta) {
        var el = document.createElement('button'); el.type = 'button'; el.setAttribute('aria-label', label); el.textContent = text;
        el.addEventListener('click', function () { send(card, Math.max(0, quantity + delta)); });
        return el;
      }
      if (quantity) {
        controls.appendChild(button('Remove one ' + data.name, '−', -1));
        var value = document.createElement('span'); value.textContent = quantity; controls.appendChild(value);
      }
      controls.appendChild(button('Add ' + data.name, quantity ? '+' : 'Add', 1));
      row.append(image, info, controls); results.appendChild(row);
    });
  }
  window.addEventListener('message', function (event) {
    if (event.source !== window.parent || !event.data || event.data.type !== 'pantry-order') return;
    items = event.data.items || {};
    applyItems();
  });
  document.addEventListener('DOMContentLoaded', function () {
    var page = document.getElementById('page-addon-search');
    var field = page.querySelector('.addon-search__field');
    var placeholder = field.querySelector('.addon-search__field-placeholder');
    input = document.createElement('input'); input.type = 'search'; input.placeholder = 'Search add-ons'; input.setAttribute('aria-label', 'Search add-ons');
    placeholder.replaceWith(input);
    page.querySelector('.addon-search__keyboard').hidden = true;
    var body = page.querySelector('.addon-search__body'); body.replaceChildren();
    results = document.createElement('div'); empty = document.createElement('p'); empty.setAttribute('role', 'status');
    body.append(empty, results);
    input.addEventListener('input', renderResults);
    document.querySelectorAll('[data-opens-addon-search]').forEach(function (button) {
      button.addEventListener('click', function () { requestAnimationFrame(function () { input.focus(); renderResults(); }); });
    });
    document.addEventListener('click', function (event) {
      var control = event.target.closest('#page-market .add-btn, #page-market .card-stepper-inc, #page-market .card-stepper-dec, #page-market .fav-card__add, #page-market .fav-card__stepper-inc, #page-market .fav-card__stepper-dec');
      if (!control) return;
      var card = control.closest('[data-product]');
      setTimeout(function () {
        var val = card.querySelector('.qty-stepper .qty-val, .fav-card.is-selected .fav-card__qty');
        send(card, val ? parseInt(val.textContent, 10) || 0 : 0);
      }, 0);
    }, true);
    var style = document.createElement('style');
    style.textContent = '.addon-search__keyboard[hidden]{display:none!important}.addon-search__field input{border:0;background:transparent;outline:0;font:inherit;width:100%;color:#232323}.pantry-search-result{display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid #ddd}.pantry-search-result img{width:64px;height:64px;object-fit:cover;border-radius:8px}.pantry-search-result>div:nth-child(2){flex:1}.pantry-search-controls{display:flex;align-items:center;gap:8px}.pantry-search-controls button{border:1px solid #232323;background:transparent;border-radius:8px;padding:8px;cursor:pointer}';
    document.head.appendChild(style);
    window.parent.postMessage({ type: 'pantry-ready' }, '*');
    window.addEventListener('message', function (event) {
      if (event.source === window.parent && event.data && event.data.type === 'pantry-saved') showToast('Order saved.');
    });
    if (params.has('search')) document.querySelector('[data-opens-addon-search]').click();
  });
})();
