// Baseline Market, opened from the pantry widget or store navigation.
(function () {
  var params = new URLSearchParams(location.search);
  if (!params.has('pantryMarket')) return;
  var page = document.getElementById('page-market');
  if (params.get('categories') === 'grocery') {
    var names = ['Fresh produce', 'Meat & seafood', 'Pantry staples', 'Breakfast', 'Quick lunches', 'Sides & appetizers', 'Snacks', 'Desserts & treats', 'Sauces & seasonings'];
    page.querySelectorAll('.market-chip').forEach(function (chip, index) { chip.textContent = names[index]; });
  }
  document.addEventListener('DOMContentLoaded', function () {
    var category = params.get('readonlyCategory');
    var chip = Array.from(page.querySelectorAll('.market-chip')).find(function (item) { return item.textContent.trim() === category; });
    if (chip) {
      chip.click();
      var row = chip.closest('.market-category-row');
      if (row) row.scrollLeft = Math.max(0, chip.offsetLeft - row.offsetLeft - 16);
    }
    page.scrollTop = 0;
  });
})();
