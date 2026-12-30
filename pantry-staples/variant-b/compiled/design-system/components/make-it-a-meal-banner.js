// ══════════════════════════════════════════════════════════════════
// upselling-q4 copy: "Round out dinner", replacing the flat banner PNG.
// This file is the design reference. Measurements come from a 375pt design
// frame; the phone is 402, so horizontal positions keep the 16px padding
// and widths grow.
//
// MakeItAMealBanner  - the banner on the menu, below "This week's benefits"
// MakeItAMealPage    - the nested page Browse opens
//
// Elements marked data-mg-live get their clicks through the tap blocker in
// index.html; everything else, including data-mg-inert Add buttons, is
// stopped before React sees it. Live: navigation, plus the carousel's `+` and
// stepper (2026-12-04), which select a card locally without touching the order,
// and the order-saved toast's Dismiss X (2026-12-07). Every stepper select or
// unselect fires the green "Order saved." toast at the bottom of the phone.
// ══════════════════════════════════════════════════════════════════
(function () {
  var h = React.createElement;

  // Match the order and artwork of the Q1 Market browse screen.
  var marketCategories = [
    ['Weekly Deals', 'discount.svg'], ['New & Bestsellers', 'medal.svg'],
    ['Appetizers & More', 'salad-bread.svg'], ['Breakfasts', 'pancakes.svg'],
    ['Desserts', 'cake.svg'], ['Lunch', 'lunch-box.svg'],
    ['Proteins', 'dinner.svg'], ['Healthy Dog Food', 'pet-food.svg'],
    ['Beyond the Box', 'beyond-box']
  ];
  var groceryCategories = [
    ['Fresh produce', './assets/images/pantry-q1/avocado-140g.png'],
    ['Meat & seafood', '../market-screen/images/chicken-cutlets.jpg'],
    ['Pantry staples', './assets/images/pantry-q1/peanut-butter.jpg'],
    ['Breakfast', './assets/images/pantry-q1/bagelista-everything-bagels.png'],
    ['Quick lunches', './assets/images/pantry-q1/lunch-honey-mustard-wrap.jpg'],
    ['Sides & appetizers', '../../hellofresh-market/market-screen/images/market-truffle-spinach-dip.jpg'],
    ['Snacks', './assets/images/pantry-q1/quick-pretzel-bites.jpeg'],
    ['Desserts & treats', '../../hellofresh-market/market-screen/images/market-mini-cheesecake.jpg'],
    ['Sauces & seasonings', './assets/images/pantry-q1/seasoning-combo.jpg']
  ];
  var categoryImageRoot = './pantry-market/images/categories/';
  function CategoryCard(props) {
    var name = props.category[0], image = props.category[1];
    var beyondParts = ['sweet-potato', 'spring-onion', 'bell-pepper', 'radish', 'onion', 'box'];
    return h('button', {
      type: 'button', 'data-mg-live': true, 'data-category-card': name,
      onClick: props.onOpen,
      style: { flex: '0 0 120px', padding: 0, border: 0, background: 'transparent', color: '#232323', textAlign: 'center', cursor: 'pointer', fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 14, lineHeight: '18px' }
    }, h('span', { style: { display: 'flex', alignItems: 'center', justifyContent: 'center', width: 120, height: 120, borderRadius: 12, background: '#EFE9DE', marginBottom: 8 } },
      image === 'beyond-box' ? h('span', { 'aria-hidden': true, style: { position: 'relative', width: 67, height: 67 } }, beyondParts.map(function (part) {
        var positions = {
          'sweet-potato': '19.3% 0 40.28% 60.63%', 'spring-onion': '1% 32.11% 23.26% 27.76%',
          'bell-pepper': '22.6% 18.08% 37.87% 51.34%', 'radish': '16.79% 77.48% 43.36% 0.92%',
          'onion': '27.79% 52.97% 47.78% 20.66%', 'box': '42.71% 6.48% -0.17% 0'
        };
        return h('img', { key: part, src: categoryImageRoot + 'beyond-' + part + '.svg', alt: '', style: { position: 'absolute', inset: positions[part], width: 'auto', height: 'auto', maxWidth: '100%', maxHeight: '100%' } });
      })) : h('img', { src: image.indexOf('/') !== -1 ? image : categoryImageRoot + image, alt: '', style: { width: image.indexOf('/') !== -1 ? '100%' : image === 'discount.svg' ? '76%' : '70%', height: image.indexOf('/') !== -1 ? '100%' : image === 'discount.svg' ? '76%' : '70%', objectFit: image.indexOf('/') !== -1 ? 'cover' : 'contain', borderRadius: image.indexOf('/') !== -1 ? 12 : 0, transform: image === 'discount.svg' ? 'rotate(-45deg)' : undefined } })
    ), h('span', null, name));
  }

  // ── Zest React Native, HelloFresh brand ─────────────────────────────
  // Aligned 2026-12-04, BANNER ONLY (MakeItAMealBanner and its cards).
  // MakeItAMealPage below still uses the old hand-picked values.
  //
  // Values are copied from the versions shared-mobile-modules master pins:
  //   colour, spacing, radius  @zest/tokens-react-native 1.9.25,
  //                            build/react-native/hellofresh/alias/index.ts
  //   type scale               shared/global/fontSize.ts + lineHeight.ts, and
  //                            packages/zest/src/components/text/constants.ts
  //   fonts                    packages/zest/src/themes/hellofresh/fontFamily.ts
  //                            (Agrandir-TightBold, Roboto-Regular, Roboto-Bold;
  //                            design-system/fonts.css maps Agrandir 700 to
  //                            TightBold, so the families match)
  //
  // HOW TO READ THIS FILE. Every style value in the banner is written as the
  // Zest name a developer would type in shared-mobile-modules, e.g.
  //   z('alias.color.type.frg.base.strong')   colour
  //   z('global.spacing.sm2')                 spacing
  //   z('alias.borderRadius.steppers')        radius
  //   zText('body-sm-bold')                   <Text type="body-sm-bold">
  // and each component carries data-zest-component plus its props, e.g.
  //   <Button variant="secondary" size="sm" appearance="brand" fullWidth>
  // The strings are exactly the ones useZestStyles / createStylesConfig accept
  // (ColorType, SpacingType, BorderRadiusType, BorderWidthType in
  // packages/zest/src/types/properties), so they paste across unchanged.
  // ZEST below only resolves each name to its HelloFresh value so the browser
  // can draw it; z() throws on a name not in the table, so a typo fails loudly.
  //
  // Marketing colours (confirmed by Amanda; React Native paths verified
  // 2026-12-14 against @zest/tokens-react-native 1.9.29, shared/global/color.ts):
  //   banner ground #B2D3FF: global.color.hellofresh26.marketing.blue.blueberry
  //   navy title/tag #00426A: global.color.hellofresh26.marketing.blue.sardine
  //   selected card  #93C1EB: global.color.zest.brandCobalt.200 (1.9.29, shared/global/color.ts).
  //                  Chosen as the nearest existing token to the sampled #92B9EE; a global
  //                  path, not an alias. Visible change of about 9 RGB units. Needs designer sign-off.
  // Every name below was checked against the installed 1.9.29 files on 2026-12-14
  // (see docs/dev-mode.md); the values were first copied from 1.9.25.
  var ZEST = {
    // colour: alias families (@zest/tokens-react-native, hellofresh; verified against 1.9.29)
    'alias.color.type.frg.base.strong': '#232323',
    'alias.color.type.frg.inverse.strong': '#FFFFFF',
    // Banner subtitle and meal name (Amanda). In shared/alias of 1.9.29, merged into the
    // HelloFresh theme; #242424, one step from type.frg.base.strong (#232323).
    'alias.color.neutral.foreground.default': '#242424',
    'alias.color.buttons.base.secondary.bcg.default': 'transparent', // #ffffff00
    'alias.color.buttons.base.secondary.bcg.press': '#D2D2D2',
    'alias.color.buttons.base.secondary.frg.default': '#232323',
    'alias.color.buttons.base.secondary.brd.default': '#232323',
    'alias.color.buttons.base.primary.bcg.default': '#232323',
    'alias.color.buttons.base.primary.bcg.press': '#4B4B4B',
    'alias.color.buttons.base.primary.frg.default': '#FFFFFF',
    'alias.color.buttons.base.tertiary.bcg.default': 'transparent',
    'alias.color.buttons.base.tertiary.bcg.press': '#D2D2D2',
    'alias.color.buttons.base.tertiary.frg.default': '#232323',
    'alias.color.buttons.base.tertiary.frg.disabled': '#ADADAD',
    'alias.color.foundations.page.bcg.base': '#FAF8F3',
    'alias.color.foundations.divider.brd.base': '#D3CAB7',
    'alias.color.surface.elevated.bcg': '#E0D9CB',
    'alias.color.surface.filled.bcg': '#EFE9DE',
    'alias.color.surface.neutral.bcg.dark': '#232323',
    'alias.color.type.frg.base.medium': '#4B4B4B',
    'alias.color.type.frg.base.subtle': '#656565',
    'alias.color.steppers.container.bcg.default': '#FAF8F3',
    'alias.color.steppers.container.frg.default': '#232323',
    'alias.color.steppers.container.brd.default': '#232323',
    'alias.color.steppers.action.bcg.default': '#EFE9DE',
    'alias.color.steppers.action.bcg.press': '#D3CAB7',
    'alias.color.steppers.action.frg.default': '#232323',
    'alias.color.foundations.focusRing.brd.base': '#232323',
    // Order-saved toast (2026-12-07). Both are real alias names and resolve to
    // the Zest Toast component tokens (@zest/tokens 1.9.25 components/toast:
    // success background #cbf5e7, foreground icon #007838).
    'alias.color.messages.background.success.subtle': '#cbf5e7',
    'alias.color.messages.background.success.strong': '#007838',
    // colour: no alias token, see header
    'global.color.hellofresh26.marketing.blue.blueberry': '#B2D3FF',
    'global.color.hellofresh26.marketing.blue.sardine': '#00426A',
    // Requested HelloFresh marketing colors. Global values are prototype
    // exceptions; a production implementation needs appropriate alias tokens.
    'global.color.hellofresh.marketing.green.pistachio': '#CBF6B7',
    'global.color.hellofresh.marketing.green.nori': '#103402',
    'global.color.hellofresh.marketing.purple.taro': '#EDCAE0',
    'global.color.hellofresh.marketing.purple.eggplant': '#662D55',
    'global.color.hellofresh.marketing.tomato.salmon': '#FF9185',
    'global.color.hellofresh.marketing.tomato.beetroot': '#660A00',
    'global.color.zest.brandCobalt.200': '#93C1EB',
    // spacing: global scale (shared/global/spacing.ts)
    'global.spacing.xxs': 4,
    'global.spacing.xs': 8,
    'global.spacing.sm2': 16,
    'global.spacing.sm3': 20,
    'global.spacing.sm1': 12,
    'global.spacing.xxs2': 6,
    'global.spacing.md1': 24,
    'global.spacing.md2': 32,
    'global.fontSize.body.bodyXs': 12,
    'global.fontSize.body.bodyS': 14,
    'global.fontSize.body.bodyM': 16,
    'global.fontSize.body.bodyL': 20,
    'global.lineHeight.sm': 16,
    'global.lineHeight.md1': 20,
    'global.lineHeight.md2': 24,
    'global.lineHeight.md3': 32,
    'components.iconButton.spacing.sm.padding': 8,
    'components.button.spacing.xs.paddingVertical': 4,
    'components.button.spacing.xs.paddingHorizontal': 16,
    'components.button.spacing.sm.paddingVertical': 8,
    'components.button.spacing.sm.paddingHorizontal': 24,
    // radius
    'global.borderRadius.md': 8,
    'global.borderRadius.sm': 4,
    'alias.borderRadius.steppers': 8,
    'alias.borderRadius.buttons.square': 8,
    'alias.borderRadius.tags.static': 4,
    // border width (global scale: xs 1, sm 2)
    'global.borderWidth.xs': 1,
    'global.borderWidth.sm': 2
  };
  function z(name) {
    if (!(name in ZEST)) throw new Error('round-out-dinner: not a Zest name in this file: ' + name);
    return ZEST[name];
  }
  var pantryPalettes = {
    green: { background: 'global.color.hellofresh.marketing.green.pistachio', title: 'global.color.hellofresh.marketing.green.nori' },
    purple: { background: 'global.color.hellofresh.marketing.purple.taro', title: 'global.color.hellofresh.marketing.purple.eggplant' },
    tomato: { background: 'global.color.hellofresh.marketing.tomato.salmon', title: 'global.color.hellofresh.marketing.tomato.beetroot' }
  };
  var paletteKey = new URLSearchParams(window.location.search).get('color');
  var initialPantryPalette = Object.prototype.hasOwnProperty.call(pantryPalettes, paletteKey) ? pantryPalettes[paletteKey] : pantryPalettes.green;
  function usePantryPalette() {
    var state = React.useState(initialPantryPalette);
    React.useEffect(function () {
      function onMessage(event) {
        if (event.source !== window.parent || !event.data || event.data.type !== 'pantry-color') return;
        if (Object.prototype.hasOwnProperty.call(pantryPalettes, event.data.color)) {
          initialPantryPalette = pantryPalettes[event.data.color];
          state[1](initialPantryPalette);
        }
      }
      window.addEventListener('message', onMessage);
      return function () { window.removeEventListener('message', onMessage); };
    }, []);
    return state[0];
  }

  // Zest Text types (packages/zest/src/components/text/constants.ts), each
  // listed with the global tokens it resolves to. HelloFresh fonts
  // (themes/hellofresh/fontFamily.ts): headline Agrandir-TightBold, body
  // Roboto-Regular / Roboto-Bold. The copy's fonts.css serves Agrandir 700 as
  // TightBold, so --font-headline at 700 is the same face.
  var FONT = {
    'global.fontFamily.headline':    { fontFamily: 'var(--font-headline)', fontWeight: 700 },
    'global.fontFamily.bodyRegular': { fontFamily: 'var(--font-body)', fontWeight: 400 },
    'global.fontFamily.bodyBold':    { fontFamily: 'var(--font-body)', fontWeight: 700 }
  };
  var FONT_SIZE = {
    'global.fontSize.body.bodyL': 20,
    'global.fontSize.headline.headlineLg': 24, 'global.fontSize.body.bodyM': 16,
    'global.fontSize.body.bodyS': 14, 'global.fontSize.body.bodyXs': 12
  };
  var LINE_HEIGHT = {
    'global.lineHeight.md3': '32px', 'global.lineHeight.md2': '24px',
    'global.lineHeight.md1': '20px', 'global.lineHeight.sm': '16px'
  };
  var TEXT_TYPE = {
    'body-lg-bold': ['global.fontFamily.bodyBold', 'global.fontSize.body.bodyL', 'global.lineHeight.md3'],
    'body-md-regular': ['global.fontFamily.bodyRegular', 'global.fontSize.body.bodyM', 'global.lineHeight.md2'],
    'headline-lg':     ['global.fontFamily.headline',    'global.fontSize.headline.headlineLg', 'global.lineHeight.md3'],
    'body-md-bold':    ['global.fontFamily.bodyBold',    'global.fontSize.body.bodyM',          'global.lineHeight.md2'],
    'body-sm-regular': ['global.fontFamily.bodyRegular', 'global.fontSize.body.bodyS',          'global.lineHeight.md1'],
    'body-sm-bold':    ['global.fontFamily.bodyBold',    'global.fontSize.body.bodyS',          'global.lineHeight.md1'],
    'body-xs-regular': ['global.fontFamily.bodyRegular', 'global.fontSize.body.bodyXs',         'global.lineHeight.sm'],
    'body-xs-bold':    ['global.fontFamily.bodyBold',    'global.fontSize.body.bodyXs',         'global.lineHeight.sm']
  };
  // Zest Text's default colour is alias.color.type.frg.base.strong, as here.
  function zText(type, extra) {
    var t = TEXT_TYPE[type];
    if (!t) throw new Error('round-out-dinner: not a Zest Text type: ' + type);
    return Object.assign({ margin: 0, color: z('alias.color.type.frg.base.strong') }, FONT[t[0]],
      { fontSize: FONT_SIZE[t[1]], lineHeight: LINE_HEIGHT[t[2]] }, extra || {});
  }
  function px() {
    return Array.prototype.map.call(arguments, function (n) { return (typeof n === 'number' ? n : z(n)) + 'px'; }).join(' ');
  }

  // Zest icons, named as in @zest/react-native: PlusOutline16, MinusOutline16
  // (packages/zest/src/icons/svg/16/*.svg). Filled shapes, unlike Icons.plus.
  var ZEST_ICON_16 = {
    PlusOutline16: 'M9 2H7V7H2V9H7V14H9V9H14V7H9V2Z',
    MinusOutline16: 'M2 7H14V9H2Z'
  };
  function zIcon(name) {
    return h('svg', {
      width: 16, height: 16, viewBox: '0 0 16 16', 'aria-hidden': true, focusable: 'false',
      'data-zest-icon': name
    }, h('path', { d: ZEST_ICON_16[name], fill: 'currentColor' }));
  }

  // Canonical packages/zest/src/icons/svg/24/chevron_{right,left}_outline_24.svg.
  function carouselChevron(direction) {
    var right = direction > 0;
    return h('svg', {
      width: 24, height: 24, viewBox: '0 0 24 24', 'aria-hidden': true, focusable: 'false',
      'data-zest-icon': right ? 'ChevronRightOutline24' : 'ChevronLeftOutline24'
    }, h('path', {
      fillRule: 'evenodd', clipRule: 'evenodd', fill: 'currentColor',
      d: right ? 'M15 12L9.27273 18L8 16.6667L12.4545 12L8 7.33333L9.27273 6L15 12Z'
        : 'M8 12L13.7273 6L15 7.33333L10.5455 12L15 16.6667L13.7273 18L8 12Z'
    }));
  }

  function backChevron() {
    return h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', 'aria-hidden': true,
      'data-zest-icon': 'ChevronLeftLgOutline24' }, h('path', { fill: 'currentColor',
      d: 'M16.3135 3.41406L7.82812 11.8994L16.3135 20.3848L14.8994 21.7988L5 11.8994L14.8994 2L16.3135 3.41406Z' }));
  }

  // Press and focus states need :active / :focus-visible, which inline styles
  // cannot express, so the two Zest components here are styled by class.
  // Padding 8 / 24 and the 32px stepper size are Zest component values
  // (components.button.spacing.sm, NumberStepper size xs), not global tokens.
  (function injectZestCss() {
    if (document.getElementById('rod-zest-css')) return;
    var s = document.createElement('style');
    s.id = 'rod-zest-css';
    s.textContent = [
      '.rod-z-button{box-sizing:border-box;cursor:pointer;padding:8px 24px;',
      'background:' + z('alias.color.buttons.base.secondary.bcg.default') + ';',
      'border:' + px('global.borderWidth.xs') + ' solid ' + z('alias.color.buttons.base.secondary.brd.default') + ';',
      'color:' + z('alias.color.buttons.base.secondary.frg.default') + ';',
      'border-radius:' + px('alias.borderRadius.buttons.square') + '}',
      '.rod-z-button:active{background:' + z('alias.color.buttons.base.secondary.bcg.press') + '}',
      '.rod-z-step{box-sizing:border-box;display:flex;align-items:center;justify-content:center;',
      'min-width:32px;height:32px;padding:0;cursor:pointer;',
      'background:' + z('alias.color.steppers.action.bcg.default') + ';',
      'color:' + z('alias.color.steppers.action.frg.default') + ';',
      'border:' + px('global.borderWidth.xs') + ' solid ' + z('alias.color.steppers.container.brd.default') + '}',
      '.rod-z-step:active{background:' + z('alias.color.steppers.action.bcg.press') + '}',
      '.rod-icon-control:active:not([aria-disabled="true"]){background:' + z('alias.color.buttons.base.tertiary.bcg.press') + '!important}',
      '.rod-primary:active{background:' + z('alias.color.buttons.base.primary.bcg.press') + '!important}',
      '.rod-secondary:active{background:' + z('alias.color.buttons.base.secondary.bcg.press') + '!important}',
      '[data-rod-widget] button:focus-visible,[data-rod-page] button:focus-visible,[data-rod-pdp] button:focus-visible{outline:' + px('global.borderWidth.sm') + ' solid ',
      z('alias.color.foundations.focusRing.brd.base') + ';outline-offset:2px}'
    ].join('');
    document.head.appendChild(s);
  })();

  // Still used by MakeItAMealPage, which is out of scope for the alignment.
  var BLUE_BG = z('global.color.hellofresh26.marketing.blue.blueberry');
  var NAVY = z('global.color.hellofresh26.marketing.blue.sardine');
  var INK = z('alias.color.type.frg.base.strong');
  var BODY = z('alias.color.type.frg.base.medium');

  function metaLine(p) {
    return [p.time, p.kcal].filter(Boolean).join(' \u2022 ');
  }
  function price(p) {
    return typeof p.price === 'number' ? '$' + p.price.toFixed(2) : 'Price not set';
  }

  // A drag on the carousel ends in a click on whichever card the pointer is
  // over. Swallow that one so dragging never opens a PDP.
  function useDragGuard() {
    var startX = React.useRef(null);
    var moved = React.useRef(false);
    return {
      onMouseDown: function (e) { startX.current = e.pageX; moved.current = false; },
      onMouseMove: function (e) {
        if (startX.current !== null && Math.abs(e.pageX - startX.current) > 5) moved.current = true;
      },
      onMouseUp: function () { startX.current = null; },
      wasDrag: function () { var m = moved.current; moved.current = false; return m; }
    };
  }

  // <NumberStepper size="xs" value={qty} minValue={0} state="collapsed"
  //   onPressIncrement onPressDecrement />   from '@zest/react-native'
  // At value 0 Zest shows the increment button alone ("collapsed"); above 0
  // it expands to decrement / value / increment. Styles mirror
  // packages/zest/src/components/number-stepper; the comments name the token
  // each line uses there. RN's accessibilityRole="adjustable" becomes a
  // labelled group on web, as on the main prototype's steppers.
  function ZestNumberStepper(_ref) {
    var value = _ref.value, name = _ref.name, id = _ref.id;
    var r = z('alias.borderRadius.steppers'); // components.numberStepper.borderRadius.*
    var expanded = value > 0;
    var edge = px('global.borderWidth.xs') + ' solid ' + z('alias.color.steppers.container.brd.default');
    return h('div', {
      role: 'group',
      'aria-label': 'Quantity, ' + name,
      'data-zest-component': 'NumberStepper',
      'data-zest-props': 'size="xs" minValue={0} state="' + (expanded ? 'expanded' : 'collapsed') + '"',
      'data-zest-icons': 'PlusOutline16, MinusOutline16',
      'data-zest-size': 'xs',
      'data-zest-state': expanded ? 'expanded' : 'collapsed',
      'data-rod-stepper': expanded ? id : undefined,
      style: Object.assign({ display: 'flex', alignItems: 'stretch', gap: 0 }, _ref.style)
    },
      expanded && h('button', {
        type: 'button', className: 'rod-z-step', 'data-mg-live': true, 'data-rod-minus': id,
        'data-zest-icon': 'MinusOutline16',
        'data-zest-tokens': 'Applied: background=alias.color.steppers.action.bcg.default; foreground=alias.color.steppers.action.frg.default; border=alias.color.steppers.container.brd.default; radius=alias.borderRadius.steppers; borderWidth=global.borderWidth.xs',
        'aria-label': 'Remove one ' + name, onClick: _ref.onDecrement,
        style: { borderRadius: r + 'px 0 0 ' + r + 'px' }
      }, zIcon('MinusOutline16')),
      // ValueContainer: <Text type="body-md-bold">, steppers.container colours
      expanded && h('span', {
        'aria-live': 'polite',
        'data-zest-type': 'body-md-bold',
        style: zText('body-md-bold', {
          boxSizing: 'border-box', minWidth: 32, height: 32, display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          background: z('alias.color.steppers.container.bcg.default'),
          color: z('alias.color.steppers.container.frg.default'),
          borderTop: edge, borderBottom: edge
        })
      }, value),
      h('button', {
        type: 'button', className: 'rod-z-step', 'data-mg-live': true, 'data-rod-plus': id,
        'data-zest-icon': 'PlusOutline16',
        'data-zest-tokens': 'Applied: background=alias.color.steppers.action.bcg.default; foreground=alias.color.steppers.action.frg.default; border=alias.color.steppers.container.brd.default; radius=alias.borderRadius.steppers; borderWidth=global.borderWidth.xs',
        'aria-label': (expanded ? 'Add one ' : 'Add ') + name, onClick: _ref.onIncrement,
        style: { borderRadius: expanded ? '0 ' + r + 'px ' + r + 'px 0' : r + 'px' }
      }, zIcon('PlusOutline16')));
  }

  // Product tile. NOT a Zest Card: <Card selectable> turns lime
  // (alias.color.cards.selectable.*.selected.bcg #BBF06A) with radius 12, which
  // is not this design, so it is marked custom and built from global tokens.
  // One open button (image + text), with the stepper laid over the image as a
  // SIBLING so no button sits inside another. Text inset global.spacing.xs in
  // both states, so selecting does not move it.
  function CarouselCard(_ref) {
    var product = _ref.product, onOpen = _ref.onOpen, qty = _ref.qty;
    var size = _ref.compact ? 120 : 160;
    var selected = qty > 0;
    var radius = z('global.borderRadius.md');
    var overlayBottom = product.plusBottom || z('global.spacing.xs');
    return h('div', {
      'data-rod-card-wrap': product.id,
      'data-selected': selected ? 'true' : 'false',
      'data-zest-component': 'custom',
      'data-zest-note': 'Product tile; not <Card>. Selected ground is global.color.zest.brandCobalt.200 (#93C1EB), a global palette token, not an alias.',
      style: {
        position: 'relative', flex: '0 0 ' + size + 'px', width: size, borderRadius: radius,
        overflow: 'hidden',
        background: selected ? z('global.color.zest.brandCobalt.200') : 'transparent'
      }
    }, h('button', {
      type: 'button',
      'data-mg-live': true,
      'data-rod-card': product.id,
      onClick: onOpen,
      style: {
        display: 'block', width: '100%', padding: 0, margin: 0, border: 'none',
        background: 'none', textAlign: 'left', cursor: 'pointer'
      }
    }, h('img', {
      src: product.cardImg || product.img, alt: '', draggable: false,
      style: {
        display: 'block', width: size, height: size, objectFit: 'cover',
        borderRadius: selected ? 0 : radius
      }
    }), h('span', { style: { display: 'block', padding: px('global.spacing.xs') } },
      h('span', {
        'data-zest-component': 'Text', 'data-zest-type': 'body-sm-bold',
        'data-zest-props': 'type="body-sm-bold" numberOfLines={2}',
        style: zText('body-sm-bold', {
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
          overflow: 'hidden', minHeight: 40
        })
      }, product.name),
      h('span', {
        'data-zest-component': 'Text', 'data-zest-type': 'body-xs-regular',
        style: zText('body-xs-regular', {
          display: 'block', minHeight: 16, marginTop: z('global.spacing.xxs')
        })
      }, metaLine(product) || '\u00A0'),
      h('span', {
        'data-zest-component': 'Text', 'data-zest-type': 'body-xs-bold',
        style: zText('body-xs-bold', { display: 'block', marginTop: z('global.spacing.xs') })
      }, price(product)))),
    h(ZestNumberStepper, {
      id: product.id, name: product.name, value: qty,
      onIncrement: _ref.onAdd, onDecrement: _ref.onRemove,
      style: { position: 'absolute', right: z('global.spacing.xs'), top: size - overlayBottom - 32 }
    }));
  }

  // The home and cart placements use the same products, colors and controls,
  // with smaller tiles and no automatic scrolling of their surrounding screen.
  function CompactPantryBanner(props) {
    var palette = usePantryPalette();
    var state = React.useState({}), qtys = state[0], setQtys = state[1];
    var drag = useDragScroll();
    var guard = useDragGuard();
    function bump(id, change) {
      if (guard.wasDrag()) return;
      setQtys(function (previous) {
        var next = Object.assign({}, previous);
        next[id] = Math.max(0, (previous[id] || 0) + change);
        return next;
      });
    }
    return h('section', {
      'data-rod-compact': props.placement,
      'aria-label': props.theme.label,
      style: { background: z(palette.background), margin: '16px', padding: '16px 0', borderRadius: z('global.borderRadius.md') }
    },
      h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, margin: '0 16px' } },
        h('h2', { style: zText('headline-lg', { color: z(palette.title), fontSize: 20, lineHeight: '24px' }) }, props.theme.title),
        h('button', {
          type: 'button', 'data-mg-live': true, 'aria-label': 'Show all ' + props.theme.label,
          onClick: props.onBrowse,
          style: zText('body-sm-bold', { border: 0, padding: '8px 0', background: 'transparent', textDecoration: 'underline', cursor: 'pointer', flexShrink: 0 })
        }, 'Show all')
      ),
      props.theme.label === 'Pantry staples' && h('p', {
        style: zText('body-sm-regular', { margin: '4px 16px 0', color: z('alias.color.neutral.foreground.default') })
      }, props.theme.subtitle),
      h('div', {
        ref: drag.ref, role: 'region', 'aria-label': props.theme.label,
        onMouseDown: function (e) { drag.onMouseDown(e); guard.onMouseDown(e); },
        onMouseMove: function (e) { drag.onMouseMove(e); guard.onMouseMove(e); },
        onMouseUp: function (e) { drag.onMouseUp(e); guard.onMouseUp(e); },
        onMouseLeave: drag.onMouseLeave,
        style: { display: 'flex', gap: 12, overflowX: 'auto', margin: '12px 16px 0', scrollbarWidth: 'none' }
      }, props.theme.products.map(function (p) {
        return h(CarouselCard, {
          key: p.id, compact: true, product: p, qty: qtys[p.id] || 0,
          onOpen: function () { if (!guard.wasDrag()) props.onOpenProduct(p); },
          onAdd: function () { bump(p.id, 1); },
          onRemove: function () { bump(p.id, -1); }
        });
      }))
    );
  }

  function MakeItAMealBanner(_ref2) {
    var pantryPalette = usePantryPalette();
    var theme = _ref2.theme;
    var isMvp = false;
    var products = _ref2.products;
    var onBrowse = _ref2.onBrowse, onOpenProduct = _ref2.onOpenProduct;
    var drag = useDragScroll();
    var guard = useDragGuard();
    var sectionRef = React.useRef(null);
    var _edges = React.useState({ start: true, end: false }), edges = _edges[0], setEdges = _edges[1];
    React.useEffect(function () {
      var track = drag.ref.current;
      if (!track) return;
      function syncEdges() {
        setEdges({ start: track.scrollLeft <= 1, end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 1 });
      }
      track.addEventListener('scroll', syncEdges, { passive: true });
      var observer = new ResizeObserver(syncEdges);
      observer.observe(track);
      syncEdges();
      return function () { track.removeEventListener('scroll', syncEdges); observer.disconnect(); };
    }, []);
    function moveCarousel(direction) {
      var track = drag.ref.current;
      if (!track || (direction < 0 ? edges.start : edges.end)) return;
      var card = track.firstElementChild;
      var step = card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).gap) : track.clientWidth;
      track.scrollBy({ left: direction * step, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
    var qtys = _ref2.addons || {};
    // Order-saved toast state (2026-12-07). toastIn mounts the node (the
    // reference's hidden attribute); toastOn fades it in one frame later so the
    // opacity transition actually runs. Auto-hides at 3s; Dismiss hides it at
    // once. Behaviour matches the order-saved toast in the premium banner
    // control prototype.
    var _t = React.useState(false), toastIn = _t[0], setToastIn = _t[1];
    var _v = React.useState(false), toastOn = _v[0], setToastOn = _v[1];
    var toastTimer = React.useRef(null);
    var hideOrderSavedToast = function () {
      if (toastTimer.current) clearTimeout(toastTimer.current);
      setToastOn(false);
      toastTimer.current = setTimeout(function () { setToastIn(false); }, 300);
    };
    var showOrderSavedToast = function () {
      if (toastTimer.current) clearTimeout(toastTimer.current);
      setToastIn(true);
      requestAnimationFrame(function () { setToastOn(true); });
      toastTimer.current = setTimeout(hideOrderSavedToast, 3000);
    };
    React.useEffect(function () {
      return function () { if (toastTimer.current) clearTimeout(toastTimer.current); };
    }, []);
    var bump = function (id, d) {
      if (guard.wasDrag()) return;
      if (d < 0 && !(qtys[id] && qtys[id].quantity > 0)) return;
      var product = products.find(function (item) { return item.id === id; });
      if (!product) return;
      _ref2.onChangeAddon(product, d);
      showOrderSavedToast();
    };
    return h('section', {
      ref: sectionRef,
      'data-rod-widget': true,
      'data-design-version': isMvp ? 'mvp' : 'full',
      'data-zest-component': 'custom',
      'data-zest-note': 'Requested HelloFresh marketing background. Global color is a prototype exception; confirm an alias for production.',
      'data-zest-tokens': 'Applied: padding and horizontal margin=global.spacing.sm2; radius=global.borderRadius.md. background=' + pantryPalette.background + '; title=' + pantryPalette.title + '. Selected-card ground=global.color.zest.brandCobalt.200 (#93C1EB).',
      'aria-labelledby': 'rod-title',
      style: {
        background: z(pantryPalette.background),
        padding: px('global.spacing.sm2', 0), marginBottom: 'var(--swimlane-gap)',
        marginLeft: z('global.spacing.sm2'), marginRight: z('global.spacing.sm2'),
        borderRadius: z('global.borderRadius.md')
      }
    },
      // <Text type="headline-lg">; requested HelloFresh marketing green nori.
      h('h2', {
        id: 'rod-title',
        // upselling-q4 copy: cap from Amanda (docs/make-it-a-meal-final.md,
        // "Copy limits"); surfaced by the dev-mode inspector.
        'data-copy-limit': 24,
        // Row cap from Amanda, 2026-12-14. Shown by the inspector only; the
        // element is not clamped.
        'data-copy-rows': 1,
        'data-zest-component': 'Text', 'data-zest-type': 'headline-lg',
        'data-zest-props': 'type="headline-lg" accessibilityRole="header"',
        'data-zest-tokens': 'Applied: typography=headline-lg; horizontal margin=global.spacing.sm2. foreground=' + pantryPalette.title + '.',
        style: zText('headline-lg', {
          margin: px(0, 'global.spacing.sm2'),
          color: z(pantryPalette.title)
        })
      }, theme.title),
      // <Text type="body-sm-regular">
      h('p', {
        // upselling-q4 copy: cap from Amanda, same as the title above.
        'data-copy-limit': 80,
        'data-copy-rows': 2,
        // Text colour (Amanda, 2026-12-14): alias.color.neutral.foreground.default
        // (#242424, verified in tokens 1.9.29).
        // Drawn with it. Zest Text's own default on current main is a different token,
        // alias.color.type.frg.base.strong (#232323), so this is a deliberate override.
        'data-zest-fg': 'alias.color.neutral.foreground.default',
        'data-zest-tokens': 'Applied: typography=body-sm-regular; foreground=alias.color.neutral.foreground.default; top margin=global.spacing.xxs; horizontal margin=global.spacing.sm2.',
        'data-zest-component': 'Text', 'data-zest-type': 'body-sm-regular',
        style: zText('body-sm-regular', { margin: px('global.spacing.xxs', 'global.spacing.sm2', 0), color: z('alias.color.neutral.foreground.default') })
      }, theme.subtitle),
      h('div', {
        ref: drag.ref,
        'data-rod-carousel': true,
        id: 'rod-carousel',
        role: 'region',
        'aria-label': _ref2.ctaVariant === 'show-all' || _ref2.ctaVariant === 'grocery' ? 'Add-on categories' : theme.label,
        onMouseDown: function (e) { drag.onMouseDown(e); guard.onMouseDown(e); },
        onMouseMove: function (e) { drag.onMouseMove(e); guard.onMouseMove(e); },
        onMouseUp: function (e) { drag.onMouseUp(e); guard.onMouseUp(e); },
        onMouseLeave: drag.onMouseLeave,
        style: {
          display: 'flex', gap: z('global.spacing.sm2'), overflowX: 'auto',
          margin: px('global.spacing.sm2', 'global.spacing.sm2', 0),
          scrollbarWidth: 'none', cursor: 'grab'
        }
      }, _ref2.ctaVariant === 'show-all' || _ref2.ctaVariant === 'grocery' ? (_ref2.ctaVariant === 'grocery' ? groceryCategories : marketCategories).map(function (category) {
        return h(CategoryCard, { key: category[0], category: category, onOpen: function () { if (!guard.wasDrag()) _ref2.onOpenCategory(category[0]); } });
      }) : products.map(function (p) {
        return h(CarouselCard, {
          key: p.id, product: p, qty: qtys[p.id] ? qtys[p.id].quantity : 0,
          onOpen: function () { if (!guard.wasDrag()) onOpenProduct(p); },
          onAdd: function () { bump(p.id, 1); },
          onRemove: function () { bump(p.id, -1); }
        });
      })),
      // <Button variant="secondary" appearance="brand" size="sm" fullWidth>
      // Tokens alias.color.buttons.base.secondary.*; size sm padding 8 / 24 and
      // Text body-md-bold, so 42px tall (was 40). VISIBLE CHANGE: the design's
      // navy outline and label become #232323. Navy is not a Zest button colour.
      !isMvp && h('button', {
        type: 'button',
        className: 'rod-z-button',
        'data-mg-live': true,
        'data-rod-browse': true,
        'data-zest-component': 'Button',
        'data-zest-props': 'variant="secondary" appearance="brand" size="sm" fullWidth',
        'data-zest-variant': 'secondary',
        'data-zest-size': 'sm',
        onClick: onBrowse,
        style: zText('body-md-bold', {
          display: 'block', width: 'calc(100% - ' + 2 * z('global.spacing.sm2') + 'px)',
          margin: px('global.spacing.sm3', 'global.spacing.sm2', 0),
          color: z('alias.color.buttons.base.secondary.frg.default')
        })
      }, _ref2.ctaVariant === 'show-all' || _ref2.ctaVariant === 'grocery' ? 'Show all' : 'Browse'),
      isMvp && h('div', {
        role: 'group', 'aria-label': 'Carousel controls',
        style: { display: 'flex', justifyContent: 'center', gap: 4, marginTop: 12 }
      }, [-1, 1].map(function (direction) {
        var unavailable = direction < 0 ? edges.start : edges.end;
        return h('button', {
          key: direction, type: 'button', 'data-mg-live': true,
          'data-rod-carousel-control': direction < 0 ? 'previous' : 'next',
          className: 'rod-icon-control',
          'aria-label': direction < 0 ? 'Previous add-ons' : 'Next add-ons',
          'aria-controls': 'rod-carousel', 'aria-disabled': unavailable,
          'data-zest-component': 'IconButton',
          'data-zest-props': 'size="sm" variant="tertiary" icon="' + (direction < 0 ? 'ChevronLeftOutline24' : 'ChevronRightOutline24') + '"',
          'data-zest-size': 'sm',
          'data-zest-variant': 'tertiary',
          'data-zest-icon': direction < 0 ? 'ChevronLeftOutline24' : 'ChevronRightOutline24',
          'data-zest-tokens': 'Applied: foreground=alias.color.buttons.base.tertiary.frg.default; unavailable foreground=alias.color.buttons.base.tertiary.frg.disabled; padding=components.iconButton.spacing.sm.padding; pressed=alias.color.buttons.base.tertiary.bcg.press. Target=48px, component-defined.',
          'data-zest-note': 'Local Zest source: 48px touch target; sm uses 8px padding around a 24px icon. Hosted Storybook requires sign-in.',
          onClick: function () { moveCarousel(direction); },
          style: { width: 48, height: 48, padding: 0, border: 0, borderRadius: 999,
            background: z('alias.color.buttons.base.tertiary.bcg.default'), color: z(unavailable ? 'alias.color.buttons.base.tertiary.frg.disabled' : 'alias.color.buttons.base.tertiary.frg.default'),
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: unavailable ? 'default' : 'pointer' }
        }, h('span', { style: { display: 'flex', alignItems: 'center', justifyContent: 'center', padding: z('components.iconButton.spacing.sm.padding') } }, carouselChevron(direction)));
      })),
      // Order-saved autosave toast (2026-12-07). Selecting or unselecting a
      // carousel card saves the local selection, so every stepper change
      // confirms it. Ground and icon are real Zest names (they equal the Zest
      // Toast component tokens); the reference's radius 12 and green text are
      // kept for cross-prototype parity, where Zest's Toast component spec is
      // radius 4 with ink text #232323. Fixed, so it stays put over the
      // scroll; sits 8px above the floating Review CTA bar, which is at
       // bottom 100 and 60px tall (app.js Variant1AFloatingActions): 100 + 60 + 8.
      toastIn && h('div', {
        'data-rod-toast': true,
        'data-mg-live': true,
        'data-zest-component': 'custom',
        'data-zest-note': 'Toast, custom: reference bar radius 12 and green text; Zest Toast tokens are radius 4, ink text #232323.',
        'data-zest-tokens': 'Applied legacy aliases: background=alias.color.messages.background.success.subtle (#cbf5e7); icon and text=alias.color.messages.background.success.strong (#007838). Not current toast-family tokens; visual migration requires approval.',
        role: 'status', 'aria-live': 'polite',
        style: {
          position: 'fixed',
          left: z('global.spacing.sm2'), right: z('global.spacing.sm2'),
          bottom: 100 + 60 + z('global.spacing.xs'),
          zIndex: 1500, display: 'flex', alignItems: 'center',
          gap: 12, // Zest Toast spacing.gap
          padding: '12px 16px', // Zest Toast spacing paddingVertical / paddingHorizontal
          background: z('alias.color.messages.background.success.subtle'),
          borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          opacity: toastOn ? 1 : 0,
          transform: toastOn ? 'translateY(0)' : 'translateY(12px)',
          pointerEvents: toastOn ? 'auto' : 'none',
          transition: 'opacity 0.3s ease, transform 0.3s ease'
        }
      },
      h('span', { 'aria-hidden': true, style: {
        width: 24, height: 24, borderRadius: '50%', flexShrink: 0,
        background: z('alias.color.messages.background.success.strong'),
        color: z('alias.color.type.frg.inverse.strong'),
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center'
      } }, h('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' },
        h('path', { d: 'M20 6L9 17L4 12', stroke: 'currentColor', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' }))),
      h('span', {
        'data-zest-component': 'Text', 'data-zest-type': 'body-sm-bold',
        style: zText('body-sm-bold', {
          flex: 1, color: z('alias.color.messages.background.success.strong')
        })
      }, 'Order saved.'),
      h('button', {
        type: 'button', onClick: hideOrderSavedToast, 'aria-label': 'Dismiss',
        'data-zest-component': 'custom',
        'data-zest-note': 'Toast dismiss control: custom 28px target and drawn close glyph; not a verified Zest IconButton. Toast retains legacy success colour aliases and custom radius 12.',
        style: {
          background: 'transparent', border: 'none', padding: 4, cursor: 'pointer',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          color: z('alias.color.messages.background.success.strong')
        }
      }, h('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' },
        h('path', { d: 'M18 6L6 18M6 6L18 18', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' })))
      ));
  }

  function NestedCard(_ref3) {
    var product = _ref3.product, onOpen = _ref3.onOpen;
    var meta = metaLine(product);
    var tags = product.tags || [];
    return h('div', { style: { position: 'relative' } },
      h('button', {
        type: 'button',
        'data-mg-live': true,
        'data-rod-nested-card': product.id,
        'data-zest-component': 'custom',
        'data-zest-note': 'Nested product tile, not a Zest Card. Uses foundation typography and surface aliases.',
        onClick: onOpen,
        style: {
          display: 'block', width: '100%', padding: 0, margin: 0, border: 'none',
          background: 'none', textAlign: 'left', cursor: 'pointer', color: INK
        }
      }, h('img', {
        src: product.img, alt: '',
        style: {
          display: 'block', width: '100%', aspectRatio: '343 / 274', objectFit: 'cover',
          borderRadius: z('global.borderRadius.md')
        }
      }), h('span', { style: { display: 'block', padding: px('global.spacing.sm1', 'global.spacing.xs', 0) } },
        h('span', {
          'data-zest-component': 'Text', 'data-zest-type': 'body-md-bold',
          'data-zest-tokens': 'Applied: body-md-bold; foreground=alias.color.type.frg.base.strong.',
          style: {
            display: 'block', fontFamily: 'var(--font-body)', fontSize: z('global.fontSize.body.bodyM'), fontWeight: 700,
            lineHeight: px('global.lineHeight.md2')
          }
        }, product.name),
        product.subtitle && h('span', {
          'data-zest-component': 'Text', 'data-zest-type': 'body-sm-regular',
          style: {
            display: 'block', marginTop: z('global.spacing.xxs'), fontFamily: 'var(--font-body)', fontSize: z('global.fontSize.body.bodyS'),
            lineHeight: px('global.lineHeight.md1'), color: BODY
          }
        }, product.subtitle),
        meta && h('span', {
          'data-zest-component': 'Text', 'data-zest-type': 'body-xs-regular',
          style: {
            display: 'block', marginTop: z('global.spacing.xs'), fontFamily: 'var(--font-body)', fontSize: z('global.fontSize.body.bodyXs'),
            lineHeight: px('global.lineHeight.sm')
          }
        }, meta),
        tags.length > 0 && h('span', {
          style: { display: 'flex', flexWrap: 'wrap', gap: z('global.spacing.xs'), marginTop: z('global.spacing.xs') }
        }, tags.map(function (t) {
          // Text-only tags, confirmed 2026-12-04. The export's crossed boxes
          // are missing icons, not part of the design.
          return h('span', {
            key: t,
            'data-zest-component': 'custom',
            'data-zest-note': 'Text-only product tag. Custom layout, not a verified TagStatic variant.',
            'data-zest-tokens': 'Applied: background=alias.color.surface.filled.bcg; foreground=alias.color.type.frg.base.strong.',
            style: {
              padding: '2px ' + z('global.spacing.xxs2') + 'px', borderRadius: z('global.borderRadius.sm'), background: z('alias.color.surface.filled.bcg'),
              color: z('alias.color.type.frg.base.strong'), fontFamily: 'var(--font-body)',
              fontSize: z('global.fontSize.body.bodyXs'), fontWeight: 700, lineHeight: px('global.lineHeight.sm')
            }
          }, t);
        })),
        h('span', {
          style: {
            display: 'flex', alignItems: 'center', height: 32, marginTop: z('global.spacing.sm1'),
            fontFamily: 'var(--font-body)', fontSize: z('global.fontSize.body.bodyXs'), fontWeight: 700
          }
        }, price(product)))),
      h(ZestNumberStepper, {
        id: product.id, name: product.name, value: _ref3.quantity || 0,
        onIncrement: function () { _ref3.onChange(product, 1); },
        onDecrement: function () { _ref3.onChange(product, -1); },
        style: { position: 'absolute', right: z('global.spacing.xs'), bottom: 0 }
      }));
  }

  function MakeItAMealPage(_ref4) {
    var pantryPalette = usePantryPalette();
    var theme = _ref4.theme;
    var products = _ref4.products, onClose = _ref4.onClose, onOpenProduct = _ref4.onOpenProduct;
    return h('div', {
      'data-rod-page': true,
      'data-zest-component': 'custom',
      'data-zest-note': 'Nested Page uses foundation background and type aliases. Header uses the selected HelloFresh marketing colors. Custom product layouts are not Zest Cards.',
      role: 'dialog',
      'aria-modal': true,
      'aria-labelledby': 'rod-page-title',
      style: {
        position: 'absolute', inset: 0, zIndex: 1000, display: 'flex',
        flexDirection: 'column', overflow: 'hidden', background: z('alias.color.foundations.page.bcg.base'),
        animation: 'slideInFromRight 0.3s ease-out'
      }
    },
      h('div', { style: { flexShrink: 0 } }, h(StatusBar, null)),
      h('div', {
        style: { flexShrink: 0, background: z(pantryPalette.background), padding: px('global.spacing.sm1', 'global.spacing.sm2', 'global.spacing.sm3') }
      }, h('div', {
        style: { position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', height: 40 }
      }, h('button', {
        type: 'button',
        'data-mg-live': true,
        'data-rod-back': true,
        'data-zest-component': 'IconButton',
        className: 'rod-icon-control',
        'data-zest-icon': 'ChevronLeftLgOutline24',
        'data-zest-props': 'size="xs" variant="tertiary" appearance="brand" icon="ChevronLeftLgOutline24" accessibilityLabel="Back"',
        'aria-label': 'Back',
        onClick: onClose,
        style: {
          position: 'absolute', left: -8, top: -4, width: 48, height: 48, padding: 0, borderRadius: 999,
          border: 'none', background: 'none', display: 'flex', alignItems: 'center',
          justifyContent: 'center', cursor: 'pointer', color: z('alias.color.buttons.base.tertiary.frg.default')
        }
      }, backChevron()), h('h2', {
        id: 'rod-page-title',
        'data-zest-component': 'Text',
        'data-zest-type': 'headline-lg',
        'data-zest-note': 'Typography matches headline-lg. Foreground ' + pantryPalette.title + '.',
        style: {
          margin: 0, fontFamily: 'var(--font-headline)', fontSize: 24, fontWeight: 700,
          lineHeight: px('global.lineHeight.md3'), color: z(pantryPalette.title)
        }
       }, theme.title), h('button', {
        type: 'button', 'data-mg-live': true, 'aria-label': 'View cart', onClick: _ref4.onViewCart,
        style: { position: 'absolute', right: 0, border: 0, background: 'transparent', fontWeight: 700, cursor: 'pointer' }
      }, 'Cart ', Object.values(_ref4.addons).reduce(function (sum, item) { return sum + item.quantity; }, 0))), h('p', {
        style: {
          margin: '20px 0 0', fontFamily: 'var(--font-body)', fontSize: z('global.fontSize.body.bodyM'), lineHeight: px('global.lineHeight.md2'),
          color: BODY
        }
      }, theme.subtitle)),
      h('div', {
        className: 'scroll-area',
        'data-rod-page-scroll': true,
        style: {
          flex: 1, overflowY: 'auto', padding: '4px 16px 58px', display: 'flex',
          flexDirection: 'column', gap: 16
        }
      }, products.map(function (p) {
        return h(NestedCard, { key: p.id, product: p, quantity: _ref4.addons[p.id] ? _ref4.addons[p.id].quantity : 0, onChange: _ref4.onChangeAddon, onOpen: function () { onOpenProduct(p); } });
      })),
      h(PantryOrderToast),
      // Home-indicator strip, as the PDP's footer ground.
      h('div', {
        'aria-hidden': true,
        style: {
          position: 'absolute', left: 0, right: 0, bottom: 0, height: 34, background: z('alias.color.surface.elevated.bcg')
        }
      }, h('div', {
        style: {
          position: 'absolute', bottom: 8, left: '50%', marginLeft: -67, width: 134, height: 5,
          borderRadius: 10, background: 'black'
        }
      })));
  }

  Object.assign(window, { MakeItAMealBanner, MakeItAMealPage, CompactPantryBanner });

  /* upselling-q4 copy: the token tables exposed READ-ONLY for the dev-mode
     inspector (index.html at the end of <body>). The frame's inspector
     cannot reach this closure any other way, and the parent page cannot
     reach the iframe at all under file://. Exposed as the same objects,
     not copies, so the inspector can never disagree with what the banner
     drew. See ../../../../../docs/dev-mode.md. */
  Object.assign(window, {
    RodZest: { z: z, text: zText, backIcon: backChevron, stepIcon: zIcon },
    __RodZestTables: { ZEST: ZEST, FONT: FONT, FONT_SIZE: FONT_SIZE, LINE_HEIGHT: LINE_HEIGHT, TEXT_TYPE: TEXT_TYPE }
  });
})();
