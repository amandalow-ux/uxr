/* Official HelloFresh Market product names and images. Availability and prices
   are not verified for the current menu. Collection quantities are local preview
   selections only, not order lines; no invented prices or order totals are used. */
(function () {
  var products = [
    { name: 'Truffle Lobster Mac & Cheese', image: 'truffle-lobster-mac-cheese.jpg', description: 'With panko topping. 2 servings.', source: 'https://www.hellofresh.com/recipes/market/truffle-lobster-mac-cheese-6345e8e5e46275173f0629c3' },
    { name: 'Vanilla Delight Cheesecakes & Lava Cakes', image: 'cheesecakes-lava-cakes.jpg', description: 'Two vanilla cheesecakes and two chocolate lava cakes.', source: 'https://www.hellofresh.com/recipes/market/vanilla-delight-cheesecakes-lava-cakes-67a232a0e1202f494aca57e4' },
    { name: 'Decadent Dessert Bundle', image: 'decadent-dessert-bundle.jpg', description: 'Two lava cake flavors and two cheesecake flavors.', source: 'https://www.hellofresh.com/recipes/market/decadent-dessert-bundle-63ac88bd8d2080d3d3099f12' }
  ];
  var widget = document.getElementById('premiumAddons');
  var carousel = widget.querySelector('[data-premium-carousel]');
  var prev = widget.querySelector('[data-premium-prev]');
  var next = widget.querySelector('[data-premium-next]');
  var collection = document.getElementById('premiumAddonsCollection');
  var grid = document.getElementById('premiumAddonsProducts');
  var back = collection.querySelector('.premium-collection-back');
  var floatingBack = collection.querySelector('.premium-nested-back');
  var stickyHeader = collection.querySelector('.premium-nested-header');
  var collectionScroll = collection.querySelector('.premium-collection-scroll');
  function syncCollectionHeader() {
    var scrolled = collectionScroll.scrollTop > 100;
    collection.classList.toggle('is-scrolled', scrolled);
    floatingBack.inert = scrolled;
    stickyHeader.inert = !scrolled;
  }
  collectionScroll.addEventListener('scroll', syncCollectionHeader, { passive: true });
  var opener = null;
  var suspended = [];

  function syncNav() {
    prev.disabled = carousel.scrollLeft <= 1;
    next.disabled = carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth - 1;
  }
  prev.addEventListener('click', function () { carousel.scrollBy({ left: -220, behavior: 'smooth' }); });
  next.addEventListener('click', function () { carousel.scrollBy({ left: 220, behavior: 'smooth' }); });
  carousel.addEventListener('scroll', syncNav, { passive: true });
  widget._syncPremiumNav = syncNav;
  new ResizeObserver(syncNav).observe(carousel);

  products.forEach(function (product) {
    var card = document.createElement('article');
    card.className = 'premium-collection-product';
    var image = document.createElement('img');
    image.src = 'images/premium-addons/' + product.image;
    image.alt = product.name;
    var heading = document.createElement('h3');
    heading.textContent = product.name;
    var description = document.createElement('p');
    description.textContent = product.description;
    var controls = document.createElement('div');
    controls.className = 'premium-collection-selection';
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', product.name + ' quantity');
    var add = document.createElement('button');
    add.type = 'button';
    add.textContent = 'Add';
    add.setAttribute('aria-label', 'Add ' + product.name);
    var dec = document.createElement('button');
    dec.type = 'button';
    dec.textContent = '−';
    dec.setAttribute('aria-label', 'Remove one ' + product.name);
    var value = document.createElement('output');
    value.setAttribute('aria-live', 'polite');
    value.setAttribute('aria-label', product.name + ' quantity');
    var inc = document.createElement('button');
    inc.type = 'button';
    inc.textContent = '+';
    inc.setAttribute('aria-label', 'Add another ' + product.name);
    var quantity = 0;
    function update(nextQuantity) {
      quantity = Math.max(0, nextQuantity);
      add.hidden = quantity > 0;
      dec.hidden = value.hidden = inc.hidden = quantity === 0;
      value.value = String(quantity);
      card.classList.toggle('is-selected', quantity > 0);
    }
    add.addEventListener('click', function () { update(1); inc.focus({ preventScroll: true }); });
    dec.addEventListener('click', function () { update(quantity - 1); if (!quantity) add.focus({ preventScroll: true }); });
    inc.addEventListener('click', function () { update(quantity + 1); });
    controls.append(add, dec, value, inc);
    var imageWrap = document.createElement('div');
    imageWrap.className = 'premium-nested-product-image';
    imageWrap.append(image, controls);
    var body = document.createElement('div');
    body.className = 'premium-nested-product-body';
    var badge = document.createElement('span');
    badge.className = 'premium-nested-badge';
    badge.textContent = 'Premium';
    body.append(badge, heading, description);
    card.append(imageWrap, body);
    update(0);
    grid.appendChild(card);
  });

  function openCollection(event) {
    opener = event.currentTarget;
    suspended = Array.from(collection.parentElement.children).filter(function (node) { return node !== collection && !node.inert; });
    suspended.forEach(function (node) { node.inert = true; });
    collection.hidden = false;
    collection.querySelector('.premium-collection-scroll').scrollTop = 0;
    syncCollectionHeader();
    back.focus({ preventScroll: true });
  }
  function closeCollection() {
    collection.hidden = true;
    suspended.forEach(function (node) { node.inert = false; });
    if (opener) opener.focus({ preventScroll: true });
  }
  widget.querySelectorAll('[data-premium-open]').forEach(function (button) { button.addEventListener('click', openCollection); });
  collection.querySelectorAll('.premium-collection-back').forEach(function (button) { button.addEventListener('click', closeCollection); });
  collection.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') { event.preventDefault(); closeCollection(); }
    if (event.key !== 'Tab') return;
    var buttons = Array.from(collection.querySelectorAll('button')).filter(function (button) { return !button.hidden && !button.closest('[inert]'); });
    var first = buttons[0], last = buttons[buttons.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  syncNav();
})();
