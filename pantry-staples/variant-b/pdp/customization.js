/* Exploration only: quantities, swaps and surcharges below are illustrative,
   not verified offers or order prices. One optional selection across all rows.
   The couscous photo is from HelloFresh's Israeli Couscous Market page:
   https://www.hellofresh.com/recipes/market/israeli-couscous-602d750633c17b36840aa5c1 */
(function () {
  var root = document.getElementById('customizationRoot');
  var variant = new URLSearchParams(window.location.search).get('variant');
  if (variant === 'clear-choice' || variant === 'clear-choice-result-images') {
    var resultImagesOnly = variant === 'clear-choice-result-images';
    root.classList.add('my-customization--text-only', 'my-customization--radio-list', 'my-customization--clear-choice');
    var choices = [
      { value: 'original', label: 'No change', detail: 'Keep the meal as it is', status: 'No changes to the meal.', price: 0 },
      { value: 'chicken-double', label: 'Double Seasoned Chicken Breast Strips', detail: '300 g → 600 g total', price: 2.99, images: ['chicken-breast.png'], doubled: true },
      { value: 'chicken-swap', label: 'Garlic-Marinated Sirloin Steak', detail: 'Replaces Seasoned Chicken Breast Strips · 300 g → 300 g', price: 3.99, images: ['chicken-breast.png', 'steak.png'] },
      { value: 'couscous-swap', label: 'Long-Grain Jasmine Rice', detail: 'Replaces Toasted Israeli Pearl Couscous · 150 g → 150 g', price: 0, images: ['couscous.jpg', 'jasmine-rice.webp'] },
      { value: 'feta-add', label: 'Feta Cheese & Roasted Chickpeas', detail: '150 g added to your meal', price: 2.49, images: ['feta-chickpeas.png'] }
    ];
    function choiceCost(choice) {
      return choice.price ? '+$' + choice.price.toFixed(2) + ' per serving' : 'No extra cost';
    }
    if (resultImagesOnly) {
      choices[1].label = 'Double Seasoned Chicken Breast Strips · 600 g total';
      choices[1].detail = 'Originally 300 g';
      choices[2].label = 'Garlic-Marinated Sirloin Steak · 300 g';
      choices[2].detail = 'Replaces Seasoned Chicken Breast Strips';
      choices[3].label = 'Long-Grain Jasmine Rice · 150 g';
      choices[3].detail = 'Replaces Toasted Israeli Pearl Couscous';
      choices[4].label = 'Feta Cheese & Roasted Chickpeas · 150 g';
      choices[4].detail = 'Added to your meal';
    }
    root.innerHTML = `
      <fieldset class="my-choice">
        <legend>Choose 1 change</legend>
        <div class="my-clear-options">
          ${choices.map(function (choice, index) {
            return `<label class="my-option">
              <input type="radio" name="make-yours" value="${choice.value}" aria-labelledby="choiceLabel${index}" aria-describedby="choiceDetail${index}${index === 0 ? '' : ` choiceCost${index}`}" ${index === 0 ? 'checked' : ''}>
              ${choice.images ? `<span class="my-choice__images" aria-hidden="true">${(resultImagesOnly ? (choice.doubled ? [] : choice.images.slice(-1)) : choice.images).map(function (image, imageIndex) { return (imageIndex ? '<span class="my-choice__image-arrow">→</span>' : '') + '<img src="images/ingredients/' + image + '" alt="">'; }).join('')}${choice.doubled ? (resultImagesOnly ? '' : '<span class="my-choice__image-arrow">→</span>') + '<span class="my-choice__double-stack"><img src="images/ingredients/chicken-breast.png" alt=""><img src="images/ingredients/chicken-breast.png" alt=""></span>' : ''}</span>` : ''}
              <span><span class="my-choice__label" id="choiceLabel${index}">${choice.label}</span><small id="choiceDetail${index}">${choice.detail}</small>${index === 0 ? '' : `<span class="my-choice__cost" id="choiceCost${index}">${choiceCost(choice)}</span>`}</span>
              <span class="my-option__radio" aria-hidden="true"></span>
            </label>`;
          }).join('')}
        </div>
      </fieldset>`;

    var choiceFooter = document.querySelector('.pdpc-footer-price');
    var choicePrice = document.getElementById('pdpcTotalPrice');
    // Native radio behaviour: selecting the active row again does not clear it.
    root.querySelectorAll('input[name="make-yours"]').forEach(function (input) {
      input.addEventListener('change', function () {
        var nextChoice = choices.find(function (choice) { return choice.value === input.value; });
        choiceFooter.hidden = false;
        choicePrice.textContent = nextChoice.price ? '+$' + nextChoice.price.toFixed(2) : 'No extra cost';
        document.querySelector('.pdpc-per').textContent = nextChoice.price ? 'per serving' : '';
      });
    });
    choiceFooter.hidden = false;
    choicePrice.textContent = 'No extra cost';
    document.querySelector('.pdpc-per').textContent = '';
    return;
  }
  var extrasWithChanges = variant === 'extras-with-changes';
  var keepOriginal = variant === 'keep-original' || extrasWithChanges;
  if (keepOriginal) {
    root.classList.add('my-customization--text-only', 'my-customization--radio-list', 'my-customization--keep-original');
    root.innerHTML = `
      <div class="my-choice__header">
        <p class="my-choice__instruction" id="myChoiceInstruction">${extrasWithChanges ? 'Choose up to 1 change' : 'Choose up to 1 extra ingredient'}</p>
      </div>
      <fieldset class="my-choice" aria-labelledby="customizationTitle" aria-describedby="myChoiceInstruction">
        <label class="my-option my-option--original">
          <input type="radio" name="make-yours" value="original" checked>
          <span><strong>No change</strong><small>Keep the meal as it is</small></span>
          <span class="my-option__radio" aria-hidden="true"></span>
        </label>
        ${extrasWithChanges ? `
        <h3 class="my-choice__group-title my-choice__add-title">Change an ingredient</h3>
        <label class="my-option"><input type="radio" name="make-yours" value="chicken-double" data-summary="Double Seasoned Chicken Breast Strips, 600 g total" data-price="2.99"><img src="images/ingredients/chicken-breast.png" alt=""><span><strong>Double Seasoned Chicken Breast Strips</strong><small>300 g → 600 g total · +$2.99 per serving</small></span><span class="my-option__radio" aria-hidden="true"></span></label>
        <label class="my-option"><input type="radio" name="make-yours" value="chicken-swap" data-summary="Garlic-Marinated Sirloin Steak instead of Seasoned Chicken Breast Strips, 300 g" data-price="3.99"><img src="images/ingredients/steak.png" alt=""><span><strong>Swap Chicken Breast Strips for Garlic-Marinated Sirloin Steak</strong><small>300 g · +$3.99 per serving</small></span><span class="my-option__radio" aria-hidden="true"></span></label>
        <label class="my-option"><input type="radio" name="make-yours" value="couscous-swap" data-summary="Long-Grain Jasmine Rice instead of Toasted Israeli Pearl Couscous, 150 g" data-price="0"><img src="images/ingredients/jasmine-rice.webp" alt=""><span><strong>Swap Pearl Couscous for Long-Grain Jasmine Rice</strong><small>150 g · No extra cost</small></span><span class="my-option__radio" aria-hidden="true"></span></label>` : ''}
        <h3 class="my-choice__group-title my-choice__add-title">Add an ingredient</h3>
        <label class="my-option"><input type="radio" name="make-yours" value="feta-single" data-summary="Feta cheese &amp; roasted chickpeas, 150 g" data-price="2.49"><img src="images/ingredients/feta-chickpeas.png" alt=""><span><strong>Feta cheese &amp; roasted chickpeas</strong><small>150 g · +$2.49 per serving</small></span><span class="my-option__radio" aria-hidden="true"></span></label>
        <label class="my-option"><input type="radio" name="make-yours" value="feta-double" data-summary="Feta cheese &amp; roasted chickpeas, 300 g" data-price="4.98"><img src="images/ingredients/feta-chickpeas.png" alt=""><span><strong>Feta cheese &amp; roasted chickpeas, double</strong><small>300 g · +$4.98 per serving</small></span><span class="my-option__radio" aria-hidden="true"></span></label>
        <label class="my-option"><input type="radio" name="make-yours" value="steak-single" data-summary="Garlic-marinated sirloin steak, 300 g" data-price="3.99"><img src="images/ingredients/steak.png" alt=""><span><strong>Garlic-marinated sirloin steak</strong><small>300 g · +$3.99 per serving</small></span><span class="my-option__radio" aria-hidden="true"></span></label>
        <label class="my-option"><input type="radio" name="make-yours" value="steak-double" data-summary="Garlic-marinated sirloin steak, 600 g" data-price="7.98"><img src="images/ingredients/steak.png" alt=""><span><strong>Garlic-marinated sirloin steak, double</strong><small>600 g · +$7.98 per serving</small></span><span class="my-option__radio" aria-hidden="true"></span></label>
      </fieldset>
      <p class="my-choice__summary" aria-live="polite" hidden></p>`;

    var summary = root.querySelector('.my-choice__summary');
    var footerPrice = document.querySelector('.pdpc-footer-price');
    var price = document.getElementById('pdpcTotalPrice');
    root.querySelectorAll('input[name="make-yours"]').forEach(function (input) {
      input.addEventListener('change', function () {
        var hasExtra = input.value !== 'original';
        summary.hidden = !hasExtra;
        summary.textContent = hasExtra ? (extrasWithChanges ? 'Your change: ' : 'Added: ') + input.dataset.summary : '';
        footerPrice.hidden = !hasExtra;
        price.textContent = hasExtra ? (Number(input.dataset.price) ? '+$' + input.dataset.price : 'No extra cost') : '';
        document.querySelector('.pdpc-per').textContent = hasExtra && Number(input.dataset.price) ? 'per serving' : '';
      });
    });
    return;
  }
  var textOnly = variant === 'text-only' || keepOriginal;
  var hideIngredientPhotos = textOnly || variant === 'grouped-list';
  root.classList.toggle('my-customization--text-only', textOnly);
  root.classList.toggle('my-customization--radio-list', hideIngredientPhotos || variant === 'photo-list' || variant === 'photos' || !variant);
  root.classList.toggle('my-customization--photo-list', variant === 'photo-list');
  root.classList.toggle('my-customization--keep-original', keepOriginal);
  root.innerHTML = `
    <div class="my-choice__header">
      <p class="my-choice__instruction" id="myChoiceInstruction">Choose up to 1 change</p>
      ${keepOriginal ? '' : '<button type="button" class="my-choice__clear" hidden>Clear selection</button>'}
    </div>
    <fieldset class="my-choice" aria-labelledby="customizationTitle" aria-describedby="myChoiceInstruction">
      ${keepOriginal ? `
        <label class="my-option my-option--original">
          <input type="radio" name="make-yours" value="original" checked>
          <span><strong>Keep original recipe</strong><small>No changes to the recipe</small></span>
          <span class="my-option__radio" aria-hidden="true"></span>
        </label>` : ''}
      ${textOnly ? '' : '<h3 class="my-choice__group-title">Included in this recipe</h3>'}
      <div class="my-ingredient">
        <div class="my-ingredient__head">
          ${hideIngredientPhotos ? '' : '<img src="images/ingredients/chicken-breast.png" alt="" class="my-ingredient__image">'}
          <div class="my-ingredient__summary">
            <div class="my-ingredient__default">
              <strong>Seasoned Chicken Breast Strips</strong>
              ${keepOriginal ? '<span class="my-ingredient__title-detail">· 300g <span class="my-ingredient__included">(Included)</span></span>' :
                `<div class="my-ingredient__meta">300g${textOnly ? ' <span class="my-ingredient__included">Included</span>' : ''}</div>`}
            </div>
            <p class="my-ingredient__change" hidden></p>
          </div>
        </div>
        <p class="my-ingredient__options-title">Optional changes</p>
        <div class="my-options">
          <label class="my-option">
            <input type="radio" name="make-yours" value="chicken-double" data-change="Doubled to 600g">
            <span class="my-option__image-stack" aria-hidden="true">
              <img src="images/ingredients/chicken-breast.png" alt="">
              <img src="images/ingredients/chicken-breast.png" alt="">
            </span>
            <span><strong>${keepOriginal ? 'Double the portion to 600g' : 'Double the portion'}</strong><small>${keepOriginal ? '' : '600g · '}+$2.99/serv</small></span>
            <span class="my-option__radio" aria-hidden="true"></span>
          </label>
          <label class="my-option"><input type="radio" name="make-yours" value="chicken-swap" data-change="Swapped for steak"><img src="images/ingredients/steak.png" alt=""><span><strong>Swap for</strong><span>Garlic-Marinated Sirloin Steak</span><small>300g · +$3.99/serv</small></span><span class="my-option__radio" aria-hidden="true"></span></label>
        </div>
      </div>
      <div class="my-ingredient">
        <div class="my-ingredient__head">
          ${hideIngredientPhotos ? '' : '<img src="images/ingredients/couscous.jpg" alt="" class="my-ingredient__image">'}
          <div class="my-ingredient__summary">
            <div class="my-ingredient__default">
              <strong>Toasted Israeli Pearl Couscous</strong>
              ${keepOriginal ? '<span class="my-ingredient__title-detail">· 150g <span class="my-ingredient__included">(Included)</span></span>' :
                `<div class="my-ingredient__meta">150g${textOnly ? ' <span class="my-ingredient__included">Included</span>' : ''}</div>`}
            </div>
            <p class="my-ingredient__change" hidden></p>
          </div>
        </div>
        <p class="my-ingredient__options-title">Optional changes</p>
        <div class="my-options">
          <label class="my-option"><input type="radio" name="make-yours" value="couscous-swap" data-change="Swapped for jasmine rice"><img src="images/ingredients/jasmine-rice.webp" alt=""><span><strong>Swap for</strong><span>Long-Grain Jasmine Rice</span><small>150g · Free</small></span><span class="my-option__radio" aria-hidden="true"></span></label>
        </div>
      </div>
      <h3 class="my-choice__group-title my-choice__add-title">Add to this recipe</h3>
      <label class="my-option"><input type="radio" name="make-yours" value="feta-add"><img src="images/ingredients/feta-chickpeas.png" alt=""><span><strong>Feta Cheese &amp; Roasted Chickpeas</strong><small>150g · +$2.49/serv</small></span><span class="my-option__radio" aria-hidden="true"></span></label>
    </fieldset>`;
  var clear = root.querySelector('.my-choice__clear');
  var original = root.querySelector('.my-option--original input');
  var options = Array.from(root.querySelectorAll('input[name="make-yours"]'));
  var ingredients = root.querySelectorAll('.my-ingredient');
  function sync() {
    if (clear) clear.hidden = !options.some(function (input) { return input.checked; });
    ingredients.forEach(function (ingredient) {
      var selected = ingredient.querySelector('input:checked');
      var change = ingredient.querySelector('.my-ingredient__change');
      change.textContent = selected ? selected.dataset.change : '';
      change.hidden = keepOriginal || !selected;
      if (textOnly) {
        var included = ingredient.querySelector('.my-ingredient__included');
        var swapped = selected && selected.value.endsWith('-swap');
        if (keepOriginal) included.textContent = selected ? (swapped ? '(Swapped)' : '(Doubled)') : '(Included)';
        else included.textContent = swapped ? 'Originally included' : 'Included';
      }
    });
  }
  options.forEach(function (input) {
    input.addEventListener('change', sync);
    if (input === original) return;

    function deselect() {
      if (original) original.checked = true;
      else input.checked = false;
      sync();
    }

    input.closest('label').addEventListener('click', function (event) {
      // Label clicks happen before the browser forwards activation to the
      // radio. Keyboard clicks target the radio itself, so handle Space below.
      if (event.target !== input && input.checked) {
        event.preventDefault();
        deselect();
        input.focus({ preventScroll: true });
      }
    });
    input.addEventListener('keydown', function (event) {
      if (event.key === ' ' && input.checked) {
        event.preventDefault();
        deselect();
      }
    });
  });
  if (clear) clear.addEventListener('click', function () { options.forEach(function (input) { input.checked = false; }); sync(); options[0].focus({ preventScroll: true }); });
  sync();
})();
