(function () {
  var origin;
  var overlay;
  var rows = [
    { value: 'original', name: 'Chicken Breast Strips', weight: '12 ounce', image: 'chicken-breast.png' },
    { value: 'double', name: '2x Chicken Breast Strips', weight: '24 ounce', image: 'chicken-breast.png', badge: 'Double portion', price: '2.99' },
    { value: 'steak', name: 'Sirloin Steak', weight: '12 ounce', image: 'steak.png', price: '3.99' },
    { value: 'tofu', name: 'Tofu', weight: '8 ounce', image: 'tofu-reference.png' },
    { value: 'rice', name: 'Jasmine Rice', weight: '6 ounce', image: 'jasmine-rice.webp' },
    { value: 'feta', name: 'Add Feta Cheese', weight: '2 ounce', image: 'feta-chickpeas.png', price: '0.99' }
  ];
  function close() {
    if (!overlay || overlay.hidden) return;
    overlay.hidden = true;
    if (origin && origin.isConnected) origin.focus({ preventScroll: true });
  }
  function updatePrice() {
    var input = overlay.querySelector('input[name="drawer-protein"]:checked');
    var title = ControlState.mealTitle(input.value);
    overlay.querySelector('#controlDrawerTitle').textContent = title;
    overlay.querySelector('.control-drawer__meal span').textContent = ControlState.mealSubtitle(input.value);
    overlay.querySelector('.control-drawer__header').setAttribute('aria-label', 'Open ' + title + ' details');
    var price = input.dataset.price;
    var total = overlay.querySelector('.control-drawer__total');
    total.hidden = !price;
    total.innerHTML = price ? '<strong>+$' + price + '</strong><small>per serving</small>' : '';
    var extras = Array.from(overlay.querySelectorAll('input[name="drawer-addon"]:checked'));
    var extraTotal = overlay.querySelector('.control-drawer__addon-total');
    extraTotal.hidden = !extras.length;
    extraTotal.textContent = extras.length ? 'Add-ons: $' + extras.reduce(function (sum, item) { return sum + Number(item.dataset.price); }, 0).toFixed(2) : '';
  }
  function build() {
    overlay = document.createElement('div');
    overlay.className = 'control-drawer-overlay';
    overlay.dataset.controlDrawer = '';
    overlay.hidden = true;
    overlay.innerHTML = '<section class="control-drawer" role="dialog" aria-modal="true" aria-labelledby="controlDrawerTitle">' +
      '<div class="control-drawer__handle" aria-hidden="true"></div><div class="control-drawer__scroll">' +
      '<button type="button" class="control-drawer__header" aria-label="Open Mediterranean Chicken Bowls details"><img src="pdp/images/real/mediterranean-chicken-bowls.jpg" alt=""><span class="control-drawer__meal"><strong id="controlDrawerTitle">Mediterranean Chicken Bowls</strong><span>with Couscous &amp; Lemon Yogurt</span></span><span class="control-drawer__chevron" aria-hidden="true">›</span></button>' +
      '<h2 class="control-drawer__title"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4L20 12M16 12H20V8M12 20L4 12M8 12H4V16"/></svg>Customize your meal</h2>' +
      '<p class="control-drawer__helper" id="drawerHelper">Select an ingredient or double it:</p><fieldset class="control-drawer__choices" aria-label="Customize your meal" aria-describedby="drawerHelper">' +
      rows.map(function (row) { return '<label class="control-drawer__choice"><input type="radio" name="drawer-protein" value="' + row.value + '"' + (row.price ? ' data-price="' + row.price + '"' : '') + '><img src="pdp/images/ingredients/' + row.image + '" alt=""><span class="control-drawer__choice-text"><span class="control-drawer__title-line"><strong>' + row.name + '</strong>' + (row.badge ? ' <span class="control-drawer__badge">' + row.badge + '</span>' : '') + '</span><span class="control-drawer__meta-line"><small>' + row.weight + '</small>' + (row.price ? ' <span class="control-drawer__price">+$' + row.price + ' <small>/per serving</small></span>' : '') + '</span></span></label>'; }).join('') +
      '</fieldset><h2 class="control-drawer__title control-drawer__addons-title">Tastes even better with</h2><div class="control-addons-container"></div><p class="control-drawer__disclaimer">You\'ll receive the right amount of this item to go with the recipe.</p></div><footer class="control-drawer__footer"><div><span class="control-drawer__total" hidden></span><div class="control-drawer__addon-total" hidden></div></div><button type="button" class="control-drawer__add">Add</button></footer></section>';
    document.querySelector('.phone-frame').appendChild(overlay);
    ControlAddons.init(overlay.querySelector('.control-addons-container'), 'pdp/images/', 'drawer-addon');
    overlay.addEventListener('click', function (event) {
      if (event.target === overlay) close();
      if (event.target.closest('.control-drawer__header')) {
        sessionStorage.setItem('control-protein', overlay.querySelector('input[name="drawer-protein"]:checked').value);
        window.location.href = 'pdp/index.html';
      }
      if (event.target.closest('.control-drawer__add')) {
        sessionStorage.setItem('control-protein', overlay.querySelector('input[name="drawer-protein"]:checked').value);
        ControlState.recordChoice(overlay.querySelector('input[name="drawer-protein"]:checked').value);
        sessionStorage.setItem('control-addons', JSON.stringify(Array.from(overlay.querySelectorAll('input[name="drawer-addon"]:checked')).map(function (input) { return input.value; })));
        close();
        if (origin && origin.isConnected) {
          window.controlConfirmingAdd = true;
          try { origin.click(); } finally { window.controlConfirmingAdd = false; }
        }
      }
    });
    overlay.addEventListener('change', updatePrice);
    overlay.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { event.preventDefault(); close(); }
      if (event.key !== 'Tab') return;
      var focusable = Array.from(overlay.querySelectorAll('button, input[name="drawer-protein"]:checked, input[name="drawer-addon"]'));
      var first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
  }
  window.openControlDrawer = function (button) {
    if (!overlay) build();
    origin = button;
    var saved = sessionStorage.getItem('control-protein') || 'original';
    var input = overlay.querySelector('input[value="' + saved + '"]') || overlay.querySelector('input[value="original"]');
    input.checked = true;
    var addons = JSON.parse(sessionStorage.getItem('control-addons') || '[]');
    overlay.querySelectorAll('input[name="drawer-addon"]').forEach(function (checkbox) { checkbox.checked = addons.indexOf(checkbox.value) !== -1; });
    updatePrice();
    overlay.querySelector('.control-drawer__scroll').scrollTop = 0;
    overlay.hidden = false;
    overlay.querySelector('.control-drawer__header').focus({ preventScroll: true });
  };
})();
