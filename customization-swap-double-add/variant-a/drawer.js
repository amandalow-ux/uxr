(function () {
  var origin;
  var overlay;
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
    overlay.querySelector('.control-drawer__compact strong').textContent = title;
    overlay.querySelector('.control-drawer__compact .control-drawer__meal span').textContent = ControlState.mealSubtitle(input.value);
    overlay.querySelectorAll('.control-drawer__header, .control-drawer__compact').forEach(function (header) {
      header.setAttribute('aria-label', 'Open ' + title + ' ' + ControlState.mealSubtitle(input.value) + ' details');
    });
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
      '<div class="control-drawer__sticky"><button type="button" class="control-drawer__compact" hidden><span class="control-drawer__meal"><strong>Mediterranean Chicken Bowls</strong><span>with Couscous &amp; Lemon Yogurt</span></span><span class="control-drawer__chevron" aria-hidden="true">›</span></button></div>' +
      '<button type="button" class="control-drawer__header" aria-label="Open Mediterranean Chicken Bowls details"><img src="pdp/images/real/mediterranean-chicken-bowls.jpg" alt=""><span class="control-drawer__meal"><strong id="controlDrawerTitle">Mediterranean Chicken Bowls</strong><span>with Couscous &amp; Lemon Yogurt</span></span><span class="control-drawer__chevron" aria-hidden="true">›</span></button>' +
      '<h2 id="drawerCustomizationTitle" class="control-drawer__title"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4L20 12M16 12H20V8M12 20L4 12M8 12H4V16"/></svg>Customize your meal</h2>' +
      VariantCustomization.render('drawer-protein', 'pdp/images/ingredients/', 'drawerCustomizationTitle') +
      '<h2 class="control-drawer__title control-drawer__addons-title">Tastes even better with</h2><div class="control-addons-container"></div><p class="control-drawer__disclaimer">You\'ll receive the right amount of this item to go with the recipe.</p></div><footer class="control-drawer__footer"><div><span class="control-drawer__total" hidden></span><div class="control-drawer__addon-total" hidden></div></div><button type="button" class="control-drawer__add">Add</button></footer></section>';
    document.querySelector('.phone-frame').appendChild(overlay);
    ControlAddons.init(overlay.querySelector('.control-addons-container'), 'pdp/images/', 'drawer-addon');
    var scroll = overlay.querySelector('.control-drawer__scroll');
    var compact = overlay.querySelector('.control-drawer__compact');
    scroll.addEventListener('scroll', function () {
      var showCompact = scroll.scrollTop > 80;
      if (!showCompact && document.activeElement === compact) overlay.querySelector('.control-drawer__header').focus({ preventScroll: true });
      compact.hidden = !showCompact;
    }, { passive: true });
    overlay.addEventListener('click', function (event) {
      if (event.target === overlay) close();
      if (event.target.closest('.control-drawer__header, .control-drawer__compact')) {
        sessionStorage.setItem('variant-a-protein', overlay.querySelector('input[name="drawer-protein"]:checked').value);
        window.location.href = 'pdp/index.html';
      }
      if (event.target.closest('.control-drawer__add')) {
        sessionStorage.setItem('variant-a-protein', overlay.querySelector('input[name="drawer-protein"]:checked').value);
        ControlState.recordChoice(overlay.querySelector('input[name="drawer-protein"]:checked').value);
        sessionStorage.setItem('variant-a-addons', JSON.stringify(Array.from(overlay.querySelectorAll('input[name="drawer-addon"]:checked')).map(function (input) { return input.value; })));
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
    var saved = sessionStorage.getItem('variant-a-protein') || 'original';
    var input = overlay.querySelector('input[value="' + saved + '"]') || overlay.querySelector('input[value="original"]');
    input.checked = true;
    var addons = JSON.parse(sessionStorage.getItem('variant-a-addons') || '[]');
    overlay.querySelectorAll('input[name="drawer-addon"]').forEach(function (checkbox) { checkbox.checked = addons.indexOf(checkbox.value) !== -1; });
    updatePrice();
    overlay.querySelector('.control-drawer__scroll').scrollTop = 0;
    overlay.querySelector('.control-drawer__compact').hidden = true;
    overlay.hidden = false;
    overlay.querySelector('.control-drawer__header').focus({ preventScroll: true });
  };
})();
