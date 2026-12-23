(function () {
  var choices = [
    { value: 'double', label: 'Double Chicken Breast Strips · 24 oz', detail: 'Originally 12 oz', image: 'chicken-breast.png', price: '2.99' },
    { value: 'steak', label: 'Sirloin Steak · 12 oz', detail: 'Replaces Chicken Breast Strips · 12 oz', image: 'steak.png', price: '3.99' },
    { value: 'tofu', label: 'Tofu · 8 oz', detail: 'Replaces Chicken Breast Strips · 12 oz', image: 'tofu-reference.png' },
    { value: 'rice', label: 'Jasmine Rice · 6 oz', detail: 'Replaces Couscous · 6 oz', image: 'jasmine-rice.webp' },
    { value: 'feta', label: 'Feta Cheese · 2 oz', detail: '', image: 'feta-chickpeas.png', price: '0.99' }
  ];
  window.VariantCustomization = {
    render: function (name, imagePath, headingId) {
      var rows = choices.map(function (choice, index) {
        return (index === 4 ? '<h3 class="variant-choice__group">Add an ingredient</h3>' : '') +
          '<label class="variant-choice__option"><input type="radio" name="' + name + '" value="' + choice.value + '"' + (choice.price ? ' data-price="' + choice.price + '"' : '') + '><img src="' + imagePath + choice.image + '" alt=""><span><strong>' + choice.label + '</strong>' + (choice.detail ? '<small>' + choice.detail + '</small>' : '') + '<small><span class="variant-choice__cost">' + (choice.price ? '+$' + choice.price : 'No extra cost') + '</span>' + (choice.price ? ' per serving' : '') + '</small></span><span class="variant-choice__radio" aria-hidden="true"></span></label>';
      }).join('');
      return '<p class="variant-choice__instruction" id="' + name + '-instruction">Choose up to 1 change</p>' +
        '<fieldset class="variant-choice" aria-labelledby="' + headingId + '" aria-describedby="' + name + '-instruction">' +
        '<label class="variant-choice__option"><input type="radio" name="' + name + '" value="original" checked><span><strong>No change</strong></span><span class="variant-choice__radio" aria-hidden="true"></span></label>' +
        '<h3 class="variant-choice__group">Swap or double</h3>' + rows + '</fieldset>';
    }
  };
})();
