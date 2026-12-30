// Q4 concept-prototype jump-link pattern. Scroll only the in-phone page:
// native anchor scrolling would also shift the iframe and its outer shell.
(function () {
  var page = document.getElementById('page-market');
  document.querySelectorAll('[data-widget-jump]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      var marketFrame = document.getElementById('marketScreenFrame');
      if (marketFrame && !marketFrame.hidden) {
        marketFrame.contentWindow.postMessage({ type: 'market-widget-jump', target: link.dataset.widgetJump }, '*');
        return;
      }
      document.querySelectorAll('.premium-addons-collection:not([hidden])').forEach(function (collection) { collection.querySelector('.premium-collection-back').click(); });
      if (typeof closeMarketFilterSheet === 'function') closeMarketFilterSheet();
      if (document.getElementById('page-addon-search').classList.contains('active')) closeAddonSearch();
      var target = document.getElementById(link.dataset.widgetJump);
      var scale = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--device-scale')) || 1;
      var top = page.scrollTop + (target.getBoundingClientRect().top - page.getBoundingClientRect().top) / scale - 68;
      page.scrollTo({ top: Math.max(0, top), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      link.focus({ preventScroll: true });
    });
  });
  window.addEventListener('message', function (event) {
    if (!document.documentElement.classList.contains('market-widgets-view') || !event.data || event.data.type !== 'market-widget-jump') return;
    if (event.data.target !== 'premiumAddons' && event.data.target !== 'snackBanner') return;
    var target = document.getElementById(event.data.target);
    var top = page.scrollTop + target.getBoundingClientRect().top - page.getBoundingClientRect().top;
    page.scrollTo({ top: Math.max(0, top - 8), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  });
})();
