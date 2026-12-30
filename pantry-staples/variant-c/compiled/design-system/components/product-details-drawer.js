// ══════════════════════════════════════════════════════════════════
// product-details-drawer.js — Full-screen product detail overlay
//
// Props: { meal, isOpen, onClose, onAddToBox, onRemoveFromBox?, quantity? }
// Shows: hero image (parallax), macros, tags, description,
//   customization section (if meal.customizable + mealCustomizations entry),
//   "Tastes even better with" add-ons (defaultAddOns for non-customizable meals)
// Market products: gracefully hides nutrition/customization when fields missing
// ══════════════════════════════════════════════════════════════════
var {
  useState,
  useEffect,
  useRef,
  useLayoutEffect
} = React;

// ========== PRODUCT DETAILS DRAWER ==========
function ProductDetailsDrawer({
  meal,
  isOpen,
  onClose,
  onAddToBox,
  onRemoveFromBox,
  quantity
}) {
  var drag = useDragScroll();
  var [selectedSwap, setSelectedSwap] = useState(null);
  var [doubleSelected, setDoubleSelected] = useState(false);
  var [selectedAddOns, setSelectedAddOns] = useState({});
  var [expandedSections, setExpandedSections] = useState({});
  var [showOrganicInfo, setShowOrganicInfo] = useState(false);
  var imgContainerRef = useRef(null);
  var imgRef = useRef(null);
  var nudgePillRef = useRef(null);
  var labelBadgeRef = useRef(null);
  var scrollAreaRef = useRef(null);
  var [savedTick, setSavedTick] = useState(0);
  var [savedVisible, setSavedVisible] = useState(false);
  var bumpSaved = function () {
    setSavedTick(function (n) { return n + 1; });
  };
  useEffect(function () {
    if (!savedTick) return;
    setSavedVisible(true);
    var t = setTimeout(function () { setSavedVisible(false); }, 3000);
    return function () { clearTimeout(t); };
  }, [savedTick]);
  var baseImageHeight = 280;
  var maxScroll = 220;
  useEffect(function () {
    if (meal && window.mealCustomizations && window.mealCustomizations[meal.id]) {
      var mealCfg = window.mealCustomizations[meal.id];
      var defaultOpt = mealCfg.swapOptions.find(function (o) {
        return o.isDefault;
      }) || mealCfg.swapOptions[0];
      setSelectedSwap(defaultOpt.id);
      setDoubleSelected(false);
      setSelectedAddOns({});
    } else if (meal) {
      setSelectedSwap('no-change');
      setDoubleSelected(false);
      setSelectedAddOns({});
    }
  }, [meal && meal.id]);
  useLayoutEffect(function () {
    if (!isOpen || !meal) return;
    if (imgContainerRef.current) imgContainerRef.current.style.height = baseImageHeight + 'px';
    if (imgRef.current) {
      imgRef.current.style.opacity = '1';
      imgRef.current.style.transform = 'none';
    }
    if (nudgePillRef.current) nudgePillRef.current.style.opacity = '1';
    if (labelBadgeRef.current) {
      labelBadgeRef.current.style.opacity = '1';
      labelBadgeRef.current.style.display = '';
    }
    if (scrollAreaRef.current) scrollAreaRef.current.scrollTop = 0;
  }, [isOpen, meal && meal.id]);
  var handleScroll = function (e) {
    var scrollTop = e.target.scrollTop;
    var progress = Math.min(scrollTop / maxScroll, 1);
    var newHeight = Math.max(baseImageHeight * (1 - progress), 0);
    var newOpacity = Math.max(1 - progress * 1.5, 0);
    var scale = 1 - progress * 0.08;
    var translateY = -scrollTop * 0.3;
    if (imgContainerRef.current) imgContainerRef.current.style.height = newHeight + 'px';
    if (imgRef.current) {
      imgRef.current.style.opacity = newOpacity;
      imgRef.current.style.transform = 'scale(' + scale + ') translateY(' + translateY + 'px)';
    }
    if (nudgePillRef.current) nudgePillRef.current.style.opacity = newOpacity;
    if (labelBadgeRef.current) {
      labelBadgeRef.current.style.opacity = Math.max(1 - progress * 2, 0);
      labelBadgeRef.current.style.display = progress >= 1 ? 'none' : '';
    }
  };
  if (!isOpen || !meal) return null;
  var cfg = window.mealCustomizations ? window.mealCustomizations[meal.id] : null;
  var effectiveCfg = cfg || {
    swapOptions: [{
      id: 'no-change',
      title: 'No change',
      weight: '',
      delta: 0,
      isDefault: true,
      image: null
    }],
    addOns: []
  };
  var isMarketItem = meal && typeof meal.id === 'string' && meal.id.startsWith('mkt-');
  var Z = window.RodZest;
  var toggleSection = function (key) {
    setExpandedSections(function (prev) {
      return Object.assign({}, prev, {
        [key]: !prev[key]
      });
    });
  };

  // Surcharge calculation
  var totalSurcharge = 0;
  var selectedOpt = effectiveCfg.swapOptions.find(function (o) {
    return o.id === selectedSwap;
  });
  var swapDelta = selectedOpt ? doubleSelected && selectedOpt.doubleDelta ? (selectedOpt.delta || 0) + selectedOpt.doubleDelta : selectedOpt.delta || 0 : 0;
  var addonDelta = Object.keys(selectedAddOns).reduce(function (sum, id) {
    if (!selectedAddOns[id]) return sum;
    var ad = effectiveCfg.addOns.find(function (a) {
      return a.id === id;
    });
    return sum + (ad ? ad.delta : 0);
  }, 0);
  totalSurcharge = swapDelta + addonDelta;
  return /*#__PURE__*/React.createElement("div", {
    'data-rod-pdp': true,
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 1500
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(0, 0, 0, 0.5)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: Z.z('alias.color.foundations.page.bcg.base'),
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    ref: imgContainerRef,
    style: {
      position: 'relative',
      width: '100%',
      height: baseImageHeight,
      flexShrink: 0,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("img", {
    ref: imgRef,
    src: meal.img,
    alt: meal.name,
    style: {
      width: '100%',
      height: baseImageHeight,
      objectFit: 'cover',
      transformOrigin: 'center top'
    },
    onError: function (e) {
      e.target.style.display = 'none';
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    // upselling-q4 copy: back is navigation, so it is let through the tap
    // blocker in index.html. Everything else in the PDP stays inert.
    'data-mg-live': true,
    'data-pdp-back': true,
    'data-zest-component': 'BackButton',
    'data-zest-note': 'Canonical iOS BackButton glyph and 48px target. White backing retained as an explicit over-image custom surface; not the neutral tertiary white-icon treatment.',
    'data-zest-icon': 'ChevronLeftLgOutline24',
    className: 'rod-icon-control',
    'aria-label': 'Back',
    style: {
      position: 'absolute',
      top: 16,
      left: 16,
      width: 48,
      height: 48,
      color: Z.z('alias.color.buttons.base.tertiary.frg.default'),
      borderRadius: '50%',
      background: 'rgba(255, 255, 255, 0.9)',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, Z.backIcon()), cfg && selectedSwap && function () {
    var selOpt = cfg.swapOptions.find(function (o) {
      return o.id === selectedSwap;
    });
    if (!selOpt) return null;
    return React.createElement('div', {
      ref: nudgePillRef,
      style: {
        position: 'absolute',
        bottom: 12,
        right: 12,
        background: 'rgba(35, 35, 35, 0.85)',
        color: Z.z('alias.color.type.frg.inverse.strong'),
        padding: '6px 12px',
        borderRadius: 999,
        fontSize: '12px',
        fontWeight: 700,
        fontFamily: 'var(--font-body)'
      }
    }, 'with ' + selOpt.title);
  }(), meal.tags && meal.tags[0] && /*#__PURE__*/React.createElement("div", {
    ref: labelBadgeRef,
    style: {
      position: 'absolute',
      bottom: 0,
      left: 8,
      background: Z.z('alias.color.foundations.page.bcg.base'),
      padding: '8px 8px 0',
      borderRadius: '5px 5px 0 0'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-block',
      padding: '4px 6px',
      background: Z.z('alias.color.surface.neutral.bcg.dark'),
      color: Z.z('alias.color.type.frg.inverse.strong'),
      fontFamily: 'var(--font-body)',
      fontSize: Z.z('global.fontSize.body.bodyXs'),
      fontWeight: 'var(--fw-bold)',
      borderRadius: Z.z('global.borderRadius.sm')
    }
  }, meal.tags[0]))), /*#__PURE__*/React.createElement("div", {
    ref: scrollAreaRef,
    className: "scroll-area",
    onScroll: handleScroll,
    style: {
      flex: 1,
      overflowY: 'auto',
      paddingBottom: 120
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: Z.z('global.spacing.md1') + 'px ' + Z.z('global.spacing.sm2') + 'px ' + Z.z('global.spacing.sm2') + 'px'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    'data-zest-component': 'Text', 'data-zest-type': 'headline-lg',
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 24,
      fontWeight: 'var(--fw-bold)',
      lineHeight: '32px',
      color: Z.z('alias.color.type.frg.base.strong'),
      margin: 0
    }
  }, meal.name), /*#__PURE__*/React.createElement("p", {
    'data-zest-component': 'Text', 'data-zest-type': 'body-md-regular',
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: Z.z('global.fontSize.body.bodyM'),
      fontWeight: 'var(--fw-regular)',
      lineHeight: '24px',
      color: Z.z('alias.color.type.frg.base.strong'),
      margin: '4px 0 0'
    }
  }, meal.subtitle)), meal.pantryProduct ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex', gap: Z.z('global.spacing.md1'),
      padding: '0 ' + Z.z('global.spacing.sm2') + 'px ' + Z.z('global.spacing.sm2') + 'px',
      fontFamily: 'var(--font-body)', fontSize: Z.z('global.fontSize.body.bodyS'),
      color: Z.z('alias.color.type.frg.base.strong')
    }
  }, meal.time && /*#__PURE__*/React.createElement("span", null, meal.time), /*#__PURE__*/React.createElement("span", null, meal.kcal), meal.nutritionServing && /*#__PURE__*/React.createElement("span", null, meal.nutritionServing)) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '0 ' + Z.z('global.spacing.sm2') + 'px ' + Z.z('global.spacing.sm2') + 'px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: Z.z('global.spacing.xxs')
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: Z.z('global.fontSize.body.bodyXs'),
      fontWeight: 'var(--fw-bold)',
      color: Z.z('alias.color.type.frg.base.strong')
    }
  }, "Total"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: Z.z('global.spacing.xxs')
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8 1C4.13 1 1 4.13 1 8C1 11.87 4.13 15 8 15C11.87 15 15 11.87 15 8C15 4.13 11.87 1 8 1ZM10.5 10.5L7.5 8.5V4.5H8.5V8L11 10L10.5 10.5Z",
    fill: Z.z('alias.color.type.frg.base.strong')
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: Z.z('global.fontSize.body.bodyS'),
      color: Z.z('alias.color.type.frg.base.strong')
    }
  }, meal.time || '30 mins'))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: Z.z('global.spacing.xxs')
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: Z.z('global.fontSize.body.bodyXs'),
      fontWeight: 'var(--fw-bold)',
      color: Z.z('alias.color.type.frg.base.strong')
    }
  }, "Active"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: Z.z('global.spacing.xxs')
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    fill: Z.z('alias.color.type.frg.base.strong')
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8 2C5 2 3 4 3 6C3 8 5 10 8 10C11 10 13 8 13 6C13 4 11 2 8 2ZM8 8C6 8 5 7 5 6C5 5 6 4 8 4C10 4 11 5 11 6C11 7 10 8 8 8Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 11V14H5V12H11V14H13V11C13 10 11 10 8 10C5 10 3 10 3 11Z"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: Z.z('global.fontSize.body.bodyS'),
      color: Z.z('alias.color.type.frg.base.strong')
    }
  }, "5 mins"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: Z.z('global.spacing.xxs')
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: Z.z('global.fontSize.body.bodyXs'),
      fontWeight: 'var(--fw-bold)',
      color: Z.z('alias.color.type.frg.base.strong')
    }
  }, "Calories"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: Z.z('global.spacing.xxs')
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    fill: Z.z('alias.color.type.frg.base.strong')
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8 1C8 1 6 3 6 5C6 6 6.5 7 7 7.5C6 8 5 8 4 7.5C4 9.5 5 11 7 12C7 13 6 14 5 15C7 15 9 14 10 12C11 14 10 15 10 15C12 14 13 12 13 10C13 8 11 6 11 6C11 7 10 8 9 8C9.5 7 10 6 10 5C10 3 8 1 8 1Z"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: Z.z('global.fontSize.body.bodyS'),
      color: Z.z('alias.color.type.frg.base.strong')
    }
  }, meal.kcal || '882 Cal'))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: Z.z('global.spacing.xxs')
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: Z.z('global.fontSize.body.bodyXs'),
      fontWeight: 'var(--fw-bold)',
      color: Z.z('alias.color.type.frg.base.strong')
    }
  }, "Difficulty"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: Z.z('global.spacing.xxs')
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    fill: Z.z('alias.color.type.frg.base.strong')
  }, /*#__PURE__*/React.createElement("rect", {
    x: "1",
    y: "10",
    width: "3",
    height: "5",
    rx: "0.5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "5",
    y: "7",
    width: "3",
    height: "8",
    rx: "0.5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "9",
    y: "4",
    width: "3",
    height: "11",
    rx: "0.5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "13",
    y: "1",
    width: "2",
    height: "14",
    rx: "0.5",
    fillOpacity: "0.3"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: Z.z('global.fontSize.body.bodyS'),
      color: Z.z('alias.color.type.frg.base.strong')
    }
  }, "Easy")))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: Z.z('global.spacing.sm1'),
      padding: '0 ' + Z.z('global.spacing.sm2') + 'px ' + Z.z('global.spacing.sm2') + 'px',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      padding: '8px',
      background: 'var(--color-tag-interactive-bg)',
      borderRadius: Z.z('global.borderRadius.sm'),
      fontFamily: 'var(--font-body)',
      fontSize: Z.z('global.fontSize.body.bodyS'),
      fontWeight: 'var(--fw-regular)',
      color: 'var(--color-tag-interactive-fg)'
    }
  }, "Family Friendly"), meal.spicy && /*#__PURE__*/React.createElement("span", {
    style: {
      padding: '8px',
      background: 'var(--color-tag-interactive-bg)',
      borderRadius: Z.z('global.borderRadius.sm'),
      fontFamily: 'var(--font-body)',
      fontSize: Z.z('global.fontSize.body.bodyS'),
      fontWeight: 'var(--fw-regular)',
      color: 'var(--color-tag-interactive-fg)'
    }
  }, "Spicy"))), !isMarketItem && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 16px 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: Z.z('global.spacing.xs'),
      marginBottom: Z.z('global.spacing.xxs')
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 20 20",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M14 3L17 6L14 9",
    stroke: Z.z('alias.color.type.frg.base.strong'),
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 6H17",
    stroke: Z.z('alias.color.type.frg.base.strong'),
    strokeWidth: "1.5",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M6 11L3 14L6 17",
    stroke: Z.z('alias.color.type.frg.base.strong'),
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M17 14H3",
    stroke: Z.z('alias.color.type.frg.base.strong'),
    strokeWidth: "1.5",
    strokeLinecap: "round"
  })), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: Z.z('global.fontSize.body.bodyL'),
      fontWeight: 'var(--fw-bold)',
      color: Z.z('alias.color.type.frg.base.strong'),
      margin: 0
    }
  }, "Customize your recipe")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: Z.z('global.fontSize.body.bodyS'),
      color: 'var(--color-neutral-fg-unselected)',
      margin: '0 0 16px'
    }
  }, "Swap one ingredient (optional). For 2 servings."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 0,
      marginBottom: 0
    }
  }, effectiveCfg.swapOptions.map(function (opt) {
    var isSelected = selectedSwap === opt.id && !doubleSelected;
    var isDoubleSelected = selectedSwap === opt.id && doubleSelected;
    var hasDouble = opt.doubleDelta != null;
    return React.createElement(React.Fragment, {
      key: opt.id
    },
    // Standard row
    React.createElement('div', {
      onClick: function () {
        setSelectedSwap(opt.id);
        setDoubleSelected(false);
        bumpSaved();
      },
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: Z.z('global.spacing.sm2'),
        padding: '16px 0',
        borderBottom: '1px solid #EEEEEE',
        background: 'transparent',
        cursor: 'pointer',
        transition: 'all 0.2s ease'
      }
    },
    // Radio indicator
    React.createElement('div', {
      style: {
        width: 22,
        height: 22,
        borderRadius: '50%',
        border: isSelected ? '7px solid ' + Z.z('alias.color.type.frg.base.strong') : '2px solid #BDBDBD',
        boxSizing: 'border-box',
        flexShrink: 0
      }
    }),
    // Thumbnail (always render; shows gray box for no-change)
    React.createElement('div', {
      style: {
        width: 44,
        height: 44,
        borderRadius: Z.z('global.borderRadius.md'),
        overflow: 'hidden',
        background: Z.z('alias.color.surface.filled.bcg'),
        flexShrink: 0
      }
    }, opt.image && React.createElement('img', {
      src: opt.image,
      alt: opt.title,
      style: {
        width: '100%',
        height: '100%',
        objectFit: 'cover'
      },
      onError: function (e) {
        e.target.style.display = 'none';
      }
    })),
    // Text content
    React.createElement('div', {
      style: {
        flex: 1
      }
    }, React.createElement('div', {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: Z.z('global.spacing.xs')
      }
    }, React.createElement('span', {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: Z.z('global.fontSize.body.bodyM'),
        fontWeight: 'var(--fw-bold)',
        color: Z.z('alias.color.type.frg.base.strong')
      }
    }, opt.title), opt.id === 'no-change' && React.createElement('span', {
      style: {
        background: Z.z('alias.color.surface.elevated.bcg'),
        color: Z.z('alias.color.type.frg.base.strong'),
        fontSize: '11px',
        fontWeight: 700,
        padding: '3px 6px',
        borderRadius: Z.z('global.borderRadius.sm'),
        fontFamily: 'var(--font-body)'
      }
    }, 'Default')), opt.weight && React.createElement('div', {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: Z.z('global.fontSize.body.bodyS'),
        color: 'var(--color-neutral-fg-unselected)',
        marginTop: 2
      }
    }, opt.weight + (opt.subtitle ? ' · ' + opt.subtitle : ''))),
    // Price
    React.createElement('div', {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: Z.z('global.fontSize.body.bodyS'),
        fontWeight: 'var(--fw-bold)',
        color: opt.delta > 0 ? Z.z('alias.color.type.frg.base.strong') : 'var(--color-neutral-fg-unselected)',
        textAlign: 'right',
        flexShrink: 0
      }
    }, opt.delta > 0 ? '+$' + opt.delta.toFixed(2) : 'Included')),
    // Double portion row (if available)
    hasDouble && React.createElement('div', {
      key: opt.id + '-double',
      onClick: function () {
        setSelectedSwap(opt.id);
        setDoubleSelected(true);
        bumpSaved();
      },
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: Z.z('global.spacing.sm2'),
        padding: '16px 0',
        borderBottom: '1px solid #EEEEEE',
        background: 'transparent',
        cursor: 'pointer',
        transition: 'all 0.2s ease'
      }
    },
    // Radio indicator
    React.createElement('div', {
      style: {
        width: 22,
        height: 22,
        borderRadius: '50%',
        border: isDoubleSelected ? '7px solid ' + Z.z('alias.color.type.frg.base.strong') : '2px solid #BDBDBD',
        boxSizing: 'border-box',
        flexShrink: 0
      }
    }),
    // Thumbnail
    opt.image != null && React.createElement('div', {
      style: {
        width: 44,
        height: 44,
        borderRadius: Z.z('global.borderRadius.md'),
        overflow: 'hidden',
        background: Z.z('alias.color.surface.filled.bcg'),
        flexShrink: 0
      }
    }, React.createElement('img', {
      src: opt.image,
      alt: '2x ' + opt.title,
      style: {
        width: '100%',
        height: '100%',
        objectFit: 'cover'
      },
      onError: function (e) {
        e.target.style.display = 'none';
      }
    })),
    // Text content with badge
    React.createElement('div', {
      style: {
        flex: 1
      }
    }, React.createElement('div', {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: Z.z('global.spacing.xs')
      }
    }, React.createElement('span', {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: Z.z('global.fontSize.body.bodyM'),
        fontWeight: 'var(--fw-bold)',
        color: Z.z('alias.color.type.frg.base.strong')
      }
    }, '2 x ' + opt.title), React.createElement('span', {
      style: {
        background: Z.z('alias.color.surface.elevated.bcg'),
        color: Z.z('alias.color.type.frg.base.strong'),
        fontSize: '11px',
        fontWeight: 700,
        padding: '3px 6px',
        borderRadius: Z.z('global.borderRadius.sm'),
        fontFamily: 'var(--font-body)'
      }
    }, 'Double portion')), React.createElement('div', {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: Z.z('global.fontSize.body.bodyS'),
        color: 'var(--color-neutral-fg-unselected)',
        marginTop: 2
      }
    }, opt.doubleWeight + ' · +$' + ((opt.delta || 0) + opt.doubleDelta).toFixed(2) + ' per serving'))));
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: Z.z('global.fontSize.body.bodyXs'),
      color: 'var(--color-neutral-fg-unselected)',
      margin: '12px 0 0',
      lineHeight: Z.z('global.lineHeight.md1') + 'px'
    }
  }, "Customization surcharges are added to the premium meal surcharge.")), effectiveCfg.addOns && effectiveCfg.addOns.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 0 24px'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: Z.z('global.fontSize.body.bodyL'),
      fontWeight: 'var(--fw-bold)',
      color: Z.z('alias.color.type.frg.base.strong'),
      margin: '0 0 12px',
      padding: '0 16px'
    }
  }, "Tastes even better with"), /*#__PURE__*/React.createElement("div", {
    ref: drag.ref,
    onMouseDown: drag.onMouseDown,
    onMouseMove: drag.onMouseMove,
    onMouseUp: drag.onMouseUp,
    onMouseLeave: drag.onMouseLeave,
    style: {
      display: 'flex',
      gap: Z.z('global.spacing.sm1'),
      overflowX: 'auto',
      scrollbarWidth: 'none',
      padding: '0 16px',
      cursor: 'grab'
    }
  }, cfg.addOns.map(function (addon) {
    var isAddonSelected = selectedAddOns[addon.id] === true;
    return React.createElement('div', {
      key: addon.id,
      onClick: function () {
        bumpSaved();
        setSelectedAddOns(function (prev) {
          var next = Object.assign({}, prev);
          next[addon.id] = !prev[addon.id];
          return next;
        });
      },
      style: {
        width: 136,
        minWidth: 136,
        flexShrink: 0,
        borderRadius: 12,
        overflow: 'hidden',
        border: isAddonSelected ? '1.5px solid ' + Z.z('alias.color.type.frg.base.strong') : '1.5px solid #E0E0E0',
        background: 'white',
        cursor: 'pointer',
        transition: 'border-color 0.2s ease'
      }
    },
    // Image container
    React.createElement('div', {
      style: {
        width: '100%',
        height: 100,
        position: 'relative',
        background: Z.z('alias.color.surface.filled.bcg'),
        overflow: 'hidden'
      }
    }, React.createElement('img', {
      src: addon.image,
      alt: addon.name,
      style: {
        width: '100%',
        height: '100%',
        objectFit: 'cover'
      },
      onError: function (e) {
        e.target.style.display = 'none';
      }
    }),
    // Checkbox overlay
    React.createElement('div', {
      style: {
        position: 'absolute',
        top: 8,
        right: 8,
        width: 22,
        height: 22,
        borderRadius: Z.z('global.borderRadius.sm'),
        border: isAddonSelected ? 'none' : '1.5px solid ' + Z.z('alias.color.type.frg.base.strong'),
        background: isAddonSelected ? Z.z('alias.color.type.frg.base.strong') : 'rgba(255,255,255,0.9)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, isAddonSelected && React.createElement('svg', {
      width: 14,
      height: 14,
      viewBox: '0 0 14 14',
      fill: 'none'
    }, React.createElement('path', {
      d: 'M3 7L6 10L11 4',
      stroke: 'white',
      strokeWidth: 2,
      strokeLinecap: 'round',
      strokeLinejoin: 'round'
    })))),
    // Card body
    React.createElement('div', {
      style: {
        padding: '10px 12px 12px'
      }
    }, React.createElement('div', {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: '13px',
        fontWeight: 'var(--fw-bold)',
        color: Z.z('alias.color.type.frg.base.strong'),
        marginBottom: Z.z('global.spacing.xxs')
      }
    }, addon.name), React.createElement('div', null, React.createElement('span', {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: '13px',
        fontWeight: 'var(--fw-bold)',
        color: Z.z('alias.color.type.frg.base.strong')
      }
    }, '+$' + addon.delta.toFixed(2)), React.createElement('span', {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: '11px',
        color: 'var(--color-neutral-fg-unselected)',
        marginLeft: 4
      }
    }, 'per serving'))));
  }))), effectiveCfg.addOns && effectiveCfg.addOns.length > 0 && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: Z.z('global.fontSize.body.bodyXs'),
      color: 'var(--color-neutral-fg-unselected)',
      margin: '0',
      padding: '0 ' + Z.z('global.spacing.sm2') + 'px ' + Z.z('global.spacing.sm2') + 'px',
      lineHeight: Z.z('global.lineHeight.md1') + 'px'
    }
  }, "You'll receive the right amount of this item to go with the recipe.")), !cfg && window.defaultAddOns && window.defaultAddOns.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: Z.z('global.spacing.md1')
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: Z.z('global.fontSize.body.bodyL'),
      fontWeight: 'var(--fw-bold)',
      color: Z.z('alias.color.type.frg.base.strong'),
      margin: '0 0 12px',
      padding: '0 16px'
    }
  }, "Tastes even better with"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: Z.z('global.spacing.sm1'),
      overflowX: 'auto',
      scrollbarWidth: 'none',
      padding: '0 16px'
    }
  }, window.defaultAddOns.map(function (addon) {
    var isChecked = selectedAddOns[addon.id] === true;
    return React.createElement('div', {
      key: addon.id,
      onClick: function () {
        bumpSaved();
        setSelectedAddOns(function (prev) {
          var next = Object.assign({}, prev);
          next[addon.id] = !prev[addon.id];
          return next;
        });
      },
      style: {
        width: 160,
        minWidth: 160,
        flexShrink: 0,
        borderRadius: 12,
        overflow: 'hidden',
        border: isChecked ? '1.5px solid ' + Z.z('alias.color.type.frg.base.strong') : '1.5px solid #E0E0E0',
        background: 'white',
        cursor: 'pointer',
        transition: 'border-color 0.2s ease'
      }
    }, React.createElement('div', {
      style: {
        width: '100%',
        height: 120,
        position: 'relative',
        background: Z.z('alias.color.surface.filled.bcg'),
        overflow: 'hidden'
      }
    }, React.createElement('img', {
      src: addon.image,
      alt: addon.name,
      style: {
        width: '100%',
        height: '100%',
        objectFit: 'cover'
      },
      onError: function (e) {
        e.target.style.display = 'none';
      }
    }), React.createElement('div', {
      style: {
        position: 'absolute',
        top: 8,
        right: 8,
        width: 22,
        height: 22,
        borderRadius: Z.z('global.borderRadius.sm'),
        border: isChecked ? 'none' : '1.5px solid ' + Z.z('alias.color.type.frg.base.strong'),
        background: isChecked ? Z.z('alias.color.type.frg.base.strong') : 'rgba(255,255,255,0.9)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, isChecked && React.createElement('svg', {
      width: 14,
      height: 14,
      viewBox: '0 0 14 14',
      fill: 'none'
    }, React.createElement('path', {
      d: 'M3 7L6 10L11 4',
      stroke: 'white',
      strokeWidth: 2,
      strokeLinecap: 'round',
      strokeLinejoin: 'round'
    })))), React.createElement('div', {
      style: {
        padding: '10px 12px 12px'
      }
    }, React.createElement('div', {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: '13px',
        fontWeight: 'var(--fw-bold)',
        color: Z.z('alias.color.type.frg.base.strong'),
        marginBottom: Z.z('global.spacing.xxs')
      }
    }, addon.name), React.createElement('div', null, React.createElement('span', {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: '13px',
        fontWeight: 'var(--fw-bold)',
        color: Z.z('alias.color.type.frg.base.strong')
      }
    }, '+$' + addon.delta.toFixed(2)), React.createElement('span', {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: '11px',
        color: 'var(--color-neutral-fg-unselected)',
        marginLeft: 4
      }
    }, 'per serving'))));
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 ' + Z.z('global.spacing.sm2') + 'px ' + Z.z('global.spacing.sm2') + 'px'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: Z.z('global.fontSize.body.bodyM'),
      lineHeight: Z.z('global.lineHeight.md2') + 'px',
      color: Z.z('alias.color.type.frg.base.strong'),
      margin: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 'var(--fw-bold)'
    }
  }, "Allergens:"), " Eggs \xB7 Soy \xB7 Wheat \xB7 Milk"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: Z.z('global.fontSize.body.bodyS'),
      lineHeight: Z.z('global.lineHeight.md1') + 'px',
      color: Z.z('alias.color.type.frg.base.strong'),
      marginTop: Z.z('global.spacing.sm2')
    }
  }, "Produced in a facility that processes milk, eggs, fish, shellfish, tree nuts, peanuts, wheat and soybeans.")), ['Ingredients', 'Nutrition Facts', 'Utensils'].map(function (section) {
    return React.createElement('div', {
      key: section,
      onClick: function () {
        toggleSection(section);
      },
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px',
        cursor: 'pointer',
        borderTop: '1px solid var(--color-divider)'
      }
    }, React.createElement('span', {
      style: {
        fontFamily: 'var(--font-headline)',
        fontSize: Z.z('global.fontSize.body.bodyL'),
        fontWeight: 'var(--fw-bold)',
        color: Z.z('alias.color.type.frg.base.strong')
      }
    }, section), React.createElement('svg', {
      width: 24,
      height: 24,
      viewBox: '0 0 24 24',
      fill: 'none',
      style: {
        transform: expandedSections[section] ? 'rotate(180deg)' : 'rotate(0deg)',
        transition: 'transform 0.2s ease'
      }
    }, React.createElement('path', {
      d: 'M6 9L12 15L18 9',
      stroke: Z.z('alias.color.type.frg.base.strong'),
      strokeWidth: 2,
      strokeLinecap: 'round'
    })));
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '16px 16px 32px',
      cursor: 'pointer',
      borderTop: '1px solid var(--color-divider)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: Z.z('global.fontSize.body.bodyL'),
      fontWeight: 'var(--fw-bold)',
      color: Z.z('alias.color.type.frg.base.strong')
    }
  }, "Cooking Steps"), Icons.chevronRight(24, Z.z('alias.color.type.frg.base.strong'))))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: 80,
      boxSizing: 'border-box',
      padding: Z.z('global.spacing.sm2') + 'px ' + Z.z('global.spacing.sm2') + 'px 0',
      background: Z.z('alias.color.surface.elevated.bcg')
    }
  }, (quantity || 0) === 0 ? /*#__PURE__*/React.createElement("button", {
    'data-pantry-pdp-action': !!meal.pantryProduct,
    onClick: function () {
      onAddToBox(meal);
    },
    "data-zest-component": "Button",
    "data-zest-props": "variant=\"primary\" size=\"sm\" fullWidth",
    className: 'rod-primary',
    "data-zest-tokens": "Applied: background=alias.color.buttons.base.primary.bcg.default; foreground=alias.color.buttons.base.primary.frg.default; radius=alias.borderRadius.buttons.square; padding=components.button.spacing.sm.*; text=body-md-bold.",
    style: {
      width: '100%',
      minHeight: 40,
      padding: Z.z('components.button.spacing.sm.paddingVertical') + 'px ' + Z.z('components.button.spacing.sm.paddingHorizontal') + 'px',
      border: 'none',
      borderRadius: Z.z('alias.borderRadius.buttons.square'),
      background: Z.z('alias.color.buttons.base.primary.bcg.default'),
      color: Z.z('alias.color.buttons.base.primary.frg.default'),
      fontFamily: 'var(--font-body)',
      fontSize: Z.z('global.fontSize.body.bodyM'),
      fontWeight: 'var(--fw-bold)',
      lineHeight: '24px',
      cursor: 'pointer'
    }
  }, "Add") : /*#__PURE__*/React.createElement("div", {
    "data-zest-component": "custom",
    "data-zest-note": "Custom full-width PDP quantity control. Canonical PlusOutline16 / MinusOutline16 icons; not a standard NumberStepper layout.",
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 40,
      background: Z.z('alias.color.surface.neutral.bcg.dark'),
      borderRadius: Z.z('global.borderRadius.md')
    }
  }, /*#__PURE__*/React.createElement("button", {
    'data-pantry-pdp-action': !!meal.pantryProduct,
    onClick: function () {
      if (onRemoveFromBox) onRemoveFromBox(meal);
    },
    "aria-label": "Remove one",
    "data-zest-component": "custom",
    "data-zest-note": "Decrement action of the custom PDP quantity control, not a whole NumberStepper.",
    "data-zest-icon": "MinusOutline16",
    style: {
      color: Z.z('alias.color.type.frg.inverse.strong'),
      width: 40,
      height: 40,
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, Z.stepIcon('MinusOutline16')), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 700,
      color: Z.z('alias.color.type.frg.inverse.strong')
    }
  }, quantity + ' in your box'), /*#__PURE__*/React.createElement("button", {
    'data-pantry-pdp-action': !!meal.pantryProduct,
    onClick: function () {
      onAddToBox(meal);
    },
    "aria-label": "Add one",
    "data-zest-component": "custom",
    "data-zest-note": "Increment action of the custom PDP quantity control, not a secondary Button.",
    "data-zest-icon": "PlusOutline16",
    style: {
      color: Z.z('alias.color.type.frg.inverse.strong'),
      width: 40,
      height: 40,
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, Z.stepIcon('PlusOutline16')))), React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 8,
      left: '50%',
      marginLeft: -67,
      width: 134,
      height: 5,
      borderRadius: 10,
      background: 'black',
      pointerEvents: 'none'
    }
  }), meal.pantryProduct && React.createElement(PantryOrderToast), savedVisible && React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 88,
      left: 16,
      right: 16,
      zIndex: 20,
      pointerEvents: 'none',
      animation: 'swapToastIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) both'
    }
  }, React.createElement("div", {
    style: {
      background: '#cbf5e7',
      color: Z.z('alias.color.type.frg.base.strong'),
      padding: '12px 16px',
      borderRadius: 12,
      fontFamily: 'var(--font-body)',
      fontSize: '13px',
      fontWeight: 700,
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none"
  }, React.createElement("circle", { cx: "12", cy: "12", r: "12", fill: "#067A46" }), React.createElement("path", {
    d: "M7 12.5L10.5 16L17 9",
    stroke: "white",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })), "Order saved")), showOrganicInfo && /*#__PURE__*/React.createElement("div", {
    className: "organic-drawer-enter",
    style: {
      position: 'absolute',
      inset: 0,
      background: 'var(--color-elevation-level-1)',
      zIndex: 20,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0,
      height: 220,
      background: 'var(--color-elevation-level-1)',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("video", {
    src: "https://c.stocksy.com/a/RQwG00/y2/4037839.mp4",
    autoPlay: true,
    loop: true,
    muted: true,
    playsInline: true,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: function () {
      setShowOrganicInfo(false);
    },
    style: {
      position: 'absolute',
      top: 50,
      left: 16,
      width: 40,
      height: 40,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'rgba(255,255,255,0.9)',
      border: 'none',
      borderRadius: '50%',
      cursor: 'pointer'
    }
  }, Icons.arrowLeft(20, 'black'))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      background: 'white',
      borderRadius: '24px 24px 0 0',
      marginTop: -24,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      position: 'relative',
      zIndex: 5
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "scroll-area",
    style: {
      flex: 1,
      overflowY: 'auto',
      padding: '16px 16px 100px'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 'var(--fs-xl)',
      fontWeight: 'var(--fw-bold)',
      lineHeight: 'var(--lh-lg)',
      color: 'var(--text-primary, #000000)',
      margin: '0 0 24px'
    }
  }, "The organic difference"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }), [{
    icon: React.createElement('svg', {
      width: 24,
      height: 24,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 2,
      strokeLinecap: 'round',
      strokeLinejoin: 'round'
    }, React.createElement('circle', {
      cx: 12,
      cy: 12,
      r: 10
    }), React.createElement('path', {
      d: 'M4.93 4.93l14.14 14.14'
    })),
    title: 'No hidden chemicals',
    desc: 'Raised without synthetic pesticides, GMOs, or routine antibiotics for a cleaner, safer meal.'
  }, {
    icon: React.createElement('svg', {
      width: 24,
      height: 24,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 2,
      strokeLinecap: 'round',
      strokeLinejoin: 'round'
    }, React.createElement('circle', {
      cx: 12,
      cy: 12,
      r: 10
    }), React.createElement('path', {
      d: 'M2 12h20'
    }), React.createElement('path', {
      d: 'M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z'
    })),
    title: 'Better for the planet',
    desc: 'Organic farming practices protect soil health and support local ecosystems.'
  }, {
    icon: React.createElement('svg', {
      width: 24,
      height: 24,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 2,
      strokeLinecap: 'round',
      strokeLinejoin: 'round'
    }, React.createElement('path', {
      d: 'M12 2L2 7l10 5 10-5-10-5z'
    }), React.createElement('path', {
      d: 'M2 17l10 5 10-5'
    }), React.createElement('path', {
      d: 'M2 12l10 5 10-5'
    })),
    title: 'Higher welfare standards',
    desc: 'Our birds have guaranteed outdoor access and more space to roam freely.'
  }, {
    icon: React.createElement('svg', {
      width: 24,
      height: 24,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 2,
      strokeLinecap: 'round',
      strokeLinejoin: 'round'
    }, React.createElement('path', {
      d: 'M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76z'
    }), React.createElement('path', {
      d: 'M9 12l2 2 4-4'
    })),
    title: 'More nutritious',
    desc: 'Typically contains higher levels of Omega-3 fatty acids and essential antioxidants.'
  }].map(function (benefit, i) {
    return React.createElement('div', {
      key: i,
      style: {
        display: 'flex',
        gap: 16,
        marginBottom: 24
      }
    }, React.createElement('div', {
      style: {
        flexShrink: 0,
        color: 'var(--text-primary, #000000)'
      }
    }, benefit.icon), React.createElement('div', null, React.createElement('div', {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--fs-sm)',
        fontWeight: 'var(--fw-bold)',
        color: 'var(--text-primary, #000000)',
        marginBottom: 4
      }
    }, benefit.title), React.createElement('div', {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--fs-sm)',
        color: 'var(--color-neutral-fg-unselected)',
        lineHeight: 'var(--lh-sm)'
      }
    }, benefit.desc)));
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      padding: '16px',
      paddingBottom: 8,
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function () {
      setShowOrganicInfo(false);
    },
    style: {
      width: '100%',
      padding: '12px 24px',
      border: 'none',
      borderRadius: 'var(--radius-button)',
      background: 'black',
      color: 'white',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-md)',
      fontWeight: 'var(--fw-bold)',
      cursor: 'pointer'
    }
  }, "Back to the product"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      paddingTop: 12,
      paddingBottom: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 134,
      height: 5,
      background: 'var(--color-neutral-fg-default)',
      borderRadius: 10
    }
  })))));
}

// === EXPOSE API ===
Object.assign(window, {
  ProductDetailsDrawer
});
