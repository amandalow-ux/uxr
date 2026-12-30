/* Banner photo: official HelloFresh Brewery-Style Snack Board page:
   https://www.hellofresh.com/recipes/market/charcuterie-snack-board-663ba90abe3ee05a950c4002
   Collection uses the existing assortment and prices, not a new bundle offer. */
(function () {
  var banner = document.getElementById('snackBanner');
  var collection = document.getElementById('snackCollection');
  var grid = document.getElementById('snackCollectionProducts');
  var back = collection.querySelector('.premium-collection-back');
  var slugs = ['cinnamon-rolls', 'chocolate-chip-cookie-skillet', 'garlic-bread', 'honey-butter-cornbread'];
  var moved = [], suspended = [];

  banner.addEventListener('click', function () {
    // Move the real cards rather than clone them, preserving quantities,
    // existing handlers and one cart line per product across both views.
    moved = slugs.map(function (slug) {
      var card = document.querySelector('#page-market .store-grid > [data-product="' + slug + '"]');
      var marker = document.createComment('Snack collection card position');
      card.replaceWith(marker);
      card.setAttribute('role', 'listitem');
      grid.appendChild(card);
      return { card: card, marker: marker };
    });
    suspended = Array.from(collection.parentElement.children).filter(function (node) { return node !== collection && !node.inert; });
    suspended.forEach(function (node) { node.inert = true; });
    collection.hidden = false;
    collection.querySelector('.premium-collection-scroll').scrollTop = 0;
    back.focus({ preventScroll: true });
  });
  function close() {
    collection.hidden = true;
    moved.forEach(function (item) { item.card.removeAttribute('role'); item.marker.replaceWith(item.card); });
    moved = [];
    suspended.forEach(function (node) { node.inert = false; });
    banner.focus({ preventScroll: true });
  }
  back.addEventListener('click', close);
  collection.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') { event.preventDefault(); close(); }
    if (event.key !== 'Tab') return;
    var buttons = Array.from(collection.querySelectorAll('button')).filter(function (button) { return button.getClientRects().length && !button.disabled; });
    var first = buttons[0], last = buttons[buttons.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
})();
