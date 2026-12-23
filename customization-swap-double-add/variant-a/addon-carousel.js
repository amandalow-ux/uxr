(function () {
  var items = [
    { name: 'Cinnamon Rolls', image: 'market-cinnamon-roll.jpg', price: '5.49' },
    { name: 'Loaded Mashed Potatoes', image: 'market-mashed-potatoes.jpg', price: '4.99' },
    { name: 'Honey Butter Cornbread', image: 'market-honey-butter-cornbread.jpg', price: '4.99' }
  ];
  window.ControlAddons = {
    init: function (container, imagePath, inputName) {
      container.innerHTML = '<div class="control-addons"><div class="control-addons__rail" tabindex="0" aria-label="Recommended add-ons">' + items.map(function (item) {
        return '<label class="control-addons__card"><span class="control-addons__image"><img src="' + imagePath + item.image + '" alt=""><input type="checkbox" name="' + inputName + '" value="' + item.name + '" data-price="' + item.price + '" aria-label="Add ' + item.name + '"></span><span class="control-addons__body"><strong class="control-addons__name">' + item.name + '</strong><span class="control-addons__price">+$' + item.price + '<small>per serving</small></span></span></label>';
      }).join('') + '</div><div class="control-addons__nav"><button type="button" data-direction="-1" aria-label="Previous add-ons">‹</button><span class="control-addons__dots" aria-hidden="true"><span class="control-addons__dot"></span><span class="control-addons__dot"></span></span><button type="button" data-direction="1" aria-label="Next add-ons">›</button></div></div>';
      var rail = container.querySelector('.control-addons__rail');
      var prev = container.querySelector('[data-direction="-1"]');
      var next = container.querySelector('[data-direction="1"]');
      var dots = container.querySelectorAll('.control-addons__dot');
      var saved;
      try { saved = JSON.parse(sessionStorage.getItem('variant-a-addons') || '[]'); } catch (error) { saved = []; }
      container.querySelectorAll('input[type="checkbox"]').forEach(function (input) { input.checked = saved.indexOf(input.value) !== -1; });
      if (inputName === 'pdp-addon') container.addEventListener('change', function () {
        sessionStorage.setItem('variant-a-addons', JSON.stringify(Array.from(container.querySelectorAll('input[type="checkbox"]:checked')).map(function (input) { return input.value; })));
      });
      function sync() {
        var max = Math.max(0, rail.scrollWidth - rail.clientWidth);
        var last = rail.scrollLeft >= max - 1;
        prev.disabled = rail.scrollLeft <= 1;
        next.disabled = last;
        dots[0].classList.toggle('control-addons__dot--active', !last || max === 0);
        dots[1].classList.toggle('control-addons__dot--active', last && max > 0);
      }
      [prev, next].forEach(function (button) {
        button.addEventListener('click', function () { rail.scrollTo({ left: Number(button.dataset.direction) > 0 ? rail.scrollWidth : 0, behavior: 'smooth' }); });
      });
      rail.addEventListener('scroll', sync, { passive: true });
      requestAnimationFrame(sync);
    }
  };
})();
