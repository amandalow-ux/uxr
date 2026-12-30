(function () {
  var root = document.getElementById('customizationRoot');
  var carousel = document.querySelector('.pdpc-addon-carousel');
  var addonsContainer = document.createElement('div');
  carousel.replaceWith(addonsContainer);
  function initAddons() {
    ControlAddons.init(addonsContainer, 'images/', 'pdp-addon');
    var disclaimer = document.createElement('p');
    disclaimer.className = 'control-addons-disclaimer';
    disclaimer.textContent = "You'll receive the right amount of this item to go with the recipe.";
    addonsContainer.after(disclaimer);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAddons);
  else initAddons();
  root.innerHTML = '<p class="control-instruction" id="controlInstruction">Select an ingredient or double it:</p>' +
    '<fieldset class="control-options" aria-labelledby="customizationTitle" aria-describedby="controlInstruction">' +
    '<label class="control-option"><input type="radio" name="protein" value="original" checked><img src="images/ingredients/chicken-breast.png" alt=""><span class="control-option__details"><span class="control-option__name">Chicken Breast Strips</span><span class="control-option__meta-line"><span class="control-option__weight">12 ounce</span></span></span></label>' +
    '<label class="control-option"><input type="radio" name="protein" value="double" data-price="2.99"><img src="images/ingredients/chicken-breast.png" alt=""><span class="control-option__details"><span class="control-option__title-line"><span class="control-option__name">2x Chicken Breast Strips</span> <span class="control-option__badge">Double portion</span></span><span class="control-option__meta-line"><span class="control-option__weight">24 ounce</span> <span class="control-option__price">+$2.99 <small>/per serving</small></span></span></span></label>' +
    '<label class="control-option"><input type="radio" name="protein" value="steak" data-price="3.99"><img src="images/ingredients/steak.png" alt=""><span class="control-option__details"><span class="control-option__name">Sirloin Steak</span><span class="control-option__meta-line"><span class="control-option__weight">12 ounce</span> <span class="control-option__price">+$3.99 <small>/per serving</small></span></span></span></label>' +
    '<label class="control-option"><input type="radio" name="protein" value="tofu"><img src="images/ingredients/tofu-reference.png" alt=""><span class="control-option__details"><span class="control-option__name">Tofu</span><span class="control-option__meta-line"><span class="control-option__weight">8 ounce</span></span></span></label>' +
    '<label class="control-option"><input type="radio" name="protein" value="rice"><img src="images/ingredients/jasmine-rice.webp" alt=""><span class="control-option__details"><span class="control-option__name">Jasmine Rice</span><span class="control-option__meta-line"><span class="control-option__weight">6 ounce</span></span></span></label>' +
    '<label class="control-option"><input type="radio" name="protein" value="feta" data-price="0.99"><img src="images/ingredients/feta-chickpeas.png" alt=""><span class="control-option__details"><span class="control-option__name">Add Feta Cheese</span><span class="control-option__meta-line"><span class="control-option__weight">2 ounce</span> <span class="control-option__price">+$0.99 <small>/per serving</small></span></span></span></label></fieldset>';
  var savedChoice = sessionStorage.getItem('control-protein') || 'original';
  var selected = root.querySelector('input[value="' + savedChoice + '"]');
  if (selected) selected.checked = true;
  function updateCost(input) {
    MealDetails.update(input.value);
    var cost = input.dataset.price;
    var title = ControlState.mealTitle(input.value);
    document.getElementById('pdpcTitle').textContent = title;
    document.getElementById('pdpcHeroImg').alt = title;
    document.querySelector('.pdpc-subtitle').textContent = ControlState.mealSubtitle(input.value);
    document.title = title;
    document.querySelector('.pdpc-footer-price').hidden = !cost;
    document.getElementById('pdpcTotalPrice').textContent = cost ? '+$' + cost : '';
  }
  if (selected) updateCost(selected);
  root.addEventListener('change', function (event) {
    updateCost(event.target);
  });
  document.getElementById('pdpcBackBtn').addEventListener('click', function () { window.location.href = '../index.html'; });
  document.getElementById('pdpcAddBtn').addEventListener('click', function () {
    ControlState.addTarget(root.querySelector('input[name="protein"]:checked').value);
    window.location.href = '../index.html';
  });
  function fit() {
    var mobile = window.matchMedia('(max-width: 768px)').matches;
    var scale = mobile ? Math.min(innerWidth / 393, innerHeight / 852) : Math.min(1, (innerWidth - 32) / 421, (innerHeight - 32) / 880);
    document.documentElement.style.setProperty('--device-scale', Math.max(0.1, scale));
  }
  window.addEventListener('resize', fit);
  document.addEventListener('DOMContentLoaded', fit);
  fit();
})();
