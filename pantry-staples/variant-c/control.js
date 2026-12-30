(function () {
  function fit() {
    var mobile = window.matchMedia('(max-width: 768px)').matches;
    var scale = Math.min((window.innerWidth - (mobile ? 0 : 32)) / 402,
      (window.innerHeight - (mobile ? 0 : 32)) / 874);
    document.documentElement.style.setProperty('--phone-scale', Math.max(0.1, Math.min(mobile ? Infinity : 1, scale)));
  }
  fit();
  window.addEventListener('resize', fit);

  // Keep scrolling and dragging intact; allow the target recipe and its drawer.
  ['click', 'dblclick', 'auxclick', 'contextmenu', 'submit', 'change', 'input'].forEach(function (type) {
    window.addEventListener(type, function (event) {
      if (event.target.closest && event.target.closest('[data-control-drawer]')) return;
      if (event.target.closest && event.target.closest('[data-control-cart]')) return;
      if (event.target.closest && event.target.closest('[data-pantry-category]')) return;
      if (event.target.closest && event.target.closest('[data-store-search], [data-tab="market"]')) return;
      if (event.target.closest && event.target.closest('[data-rod-pdp] [data-pantry-pdp-action]')) return;
      if (event.target.closest && event.target.closest('[data-rod-widget], [data-rod-page], [data-rod-pdp]') && event.target.closest('[data-mg-live]')) return;
      if (type === 'click' && event.target.closest && event.target.closest('[data-control-cart-button]')) return;
      if (type === 'click' && event.target.closest && event.target.closest('[data-control-minus]')) return;
      var button = event.target.closest && event.target.closest('button');
      if (type === 'click' && button && button.textContent.trim() === 'Continue') {
        event.preventDefault();
        event.stopPropagation();
        window.location.href = 'addons/index.html';
        return;
      }
      var plus = event.target.closest && event.target.closest('[data-control-plus]');
      if (type === 'click' && plus) {
        if (window.controlConfirmingAdd) return;
        event.preventDefault();
        event.stopPropagation();
        window.openControlDrawer(plus);
        return;
      }
      var target = event.target && event.target.closest && event.target.closest('[data-control-target]');
      if (type === 'click' && target && !event.target.closest('button')) {
        event.preventDefault();
        event.stopPropagation();
        window.location.href = 'pdp/index.html';
        return;
      }
      event.preventDefault();
      event.stopPropagation();
    }, true);
  });
  window.addEventListener('keydown', function (event) {
    if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('[data-control-target]')) {
      event.preventDefault();
      window.location.href = 'pdp/index.html';
    }
  });
})();
