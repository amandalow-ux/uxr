// ══════════════════════════════════════════════════════════════════
// cart-drawer.js — Shopping cart bottom-sheet (full-screen overlay)
//
// Props: { isOpen, onClose, onAllDone, cart, mealsData, onRemove, onAdd,
//          totals, planSize, ctaLabel? }
// onAllDone: called when user taps primary CTA (falls back to onClose)
// totals: from cartStore.getTotals(mealsData) — { pricePerServing, subtotal, total, ... }
// ctaLabel: overrides CTA text (default: "All Done")
// When data/checkout.js loaded: renders expanded pricing + loyalty banners
// ══════════════════════════════════════════════════════════════════
var {
  useState,
  useEffect,
  useRef
} = React;
var DEFAULT_ADDONS = [{
  id: 'addon1',
  name: 'Everything bagels 6 pack',
  price: 'FREE',
  originalPrice: '$9.99',
  badge: null,
  img: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=200&h=200&fit=crop'
}, {
  id: 'addon2',
  name: 'Garlic bread sticks',
  price: '$4.99',
  originalPrice: null,
  badge: 'Popular',
  img: 'https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?w=200&h=200&fit=crop'
}];
function parseSurcharge(val) {
  var raw = String(val || '').replace('$', '');
  return parseFloat(raw) || 0;
}
function CartDrawer({
  isOpen,
  onClose,
  cart,
  mealsData,
  onRemove,
  onAdd,
  totals,
  addOns,
  planSize,
  onAllDone,
  ctaLabel,
  showAddMorePrompt,
  onAddMoreClick,
  hideNudgeButton
}) {
  var resolvedAddOns = addOns || DEFAULT_ADDONS;
  var resolvedPlanSize = planSize || 6;
  var [addonQuantities, setAddonQuantities] = useState({});
  var drag = useDragScroll();
  useEffect(function () {
    var initial = {};
    resolvedAddOns.forEach(function (a) {
      initial[a.id] = 1;
    });
    setAddonQuantities(initial);
  }, []);
  if (!isOpen) return null;
  var cartItems = Object.entries(cart).map(function (entry) {
    var id = entry[0];
    var qty = entry[1];
    var meal = (mealsData || []).find(function (m) {
      return String(m.id) === String(id);
    });
    return meal ? Object.assign({}, meal, {
      quantity: qty
    }) : null;
  }).filter(Boolean);
  var totalMeals = Object.values(cart).reduce(function (sum, q) {
    return sum + q;
  }, 0);
  var people = totals && totals.people || 2;

  // Add-on totals
  var addonTotal = resolvedAddOns.reduce(function (sum, addon) {
    var qty = addonQuantities[addon.id] || 0;
    if (addon.price === 'FREE') return sum;
    var p = parseFloat(String(addon.price).replace('$', '')) || 0;
    return sum + p * qty;
  }, 0);
  var freeItemDiscount = resolvedAddOns.reduce(function (sum, addon) {
    var qty = addonQuantities[addon.id] || 0;
    if (addon.price === 'FREE' && addon.originalPrice && qty > 0) {
      return sum + (parseFloat(String(addon.originalPrice).replace('$', '')) || 0) * qty;
    }
    return sum;
  }, 0);
  var mealTotal = totals ? totals.total : totalMeals * 9.99 * people;
  var savings = freeItemDiscount;

  // Checkout config — gracefully absent when checkout.js not loaded
  var checkoutCfg = typeof CHECKOUT_CONFIG !== 'undefined' ? CHECKOUT_CONFIG : null;
  var taxAmount = totals ? (totals.subtotal + addonTotal) * (checkoutCfg ? checkoutCfg.taxRate : 0) : 0;
  var promoDiscount = checkoutCfg ? checkoutCfg.promoDiscount : 0;
  var promoCode = checkoutCfg ? checkoutCfg.promoCode : null;
  var savedAmount = checkoutCfg ? checkoutCfg.savedAmount : savings;
  var rewardsPoints = checkoutCfg ? checkoutCfg.rewardsPoints : 0;
  var grandTotal = mealTotal + addonTotal - freeItemDiscount + taxAmount - promoDiscount;

  // Top picks: items from mealsData not currently in cart (up to 6)
  var cartIds = Object.keys(cart);
  var topPickMeals = (mealsData || []).filter(function (m) {
    return cartIds.indexOf(String(m.id)) === -1;
  }).slice(0, 6);

  // Nudge: how many meals still needed
  var mealsNeeded = resolvedPlanSize - totalMeals;

  // Badge shared style
  var badgeStyle = {
    background: '#232323',
    color: '#fff',
    fontFamily: 'var(--font-body)',
    fontWeight: 700,
    fontSize: 12,
    minWidth: 22,
    height: 22,
    padding: '0 7px',
    borderRadius: 999,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0
  };
  var sectionTitleStyle = {
    fontFamily: 'var(--font-headline)',
    fontWeight: 700,
    fontSize: 20,
    color: '#232323',
    margin: 0
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 1000,
      background: '#FAF8F3',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#F5F5F0',
      padding: '48px 16px 12px',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Back",
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      padding: 4,
      flexShrink: 0
    }
  }, Icons.arrowLeft(24, '#232323')), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: sectionTitleStyle
  }, "Your cart"), /*#__PURE__*/React.createElement("span", {
    style: badgeStyle
  }, totalMeals)), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: '#676767',
      margin: 0,
      marginTop: 2
    }
  }, "Edit delivery by Wed, May 5")))), /*#__PURE__*/React.createElement("div", {
    className: "scroll-area",
    style: {
      flex: 1,
      overflowY: 'auto',
      paddingBottom: 100
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px',
      marginTop: 16
    }
  }, cartItems.map(function (item, index) {
    var surchargeVal = parseSurcharge(item.surcharge);
    var itemSurcharge = surchargeVal * people * item.quantity;
    var isLastItem = index === cartItems.length - 1;
    var hideBorder = isLastItem && showAddMorePrompt;
    return /*#__PURE__*/React.createElement("div", {
      key: item.id,
      style: {
        display: 'flex',
        gap: 12,
        padding: '12px 0',
        borderBottom: hideBorder ? 'none' : '1px solid #E5E5E5',
        alignItems: 'flex-start'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 72,
        height: 72,
        borderRadius: 8,
        overflow: 'hidden',
        background: '#F7F3EA'
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: item.img,
      loading: "lazy",
      alt: item.name,
      style: {
        width: '100%',
        height: '100%',
        objectFit: 'cover'
      }
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        fontSize: 11,
        color: '#676767'
      }
    }, Icons.person(12, '#676767'), people, " serv")), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-body)',
        fontWeight: 700,
        fontSize: 14,
        lineHeight: 1.3,
        color: '#232323'
      }
    }, item.name), surchargeVal > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        marginTop: 4
      }
    }, Icons.swap(12, '#676767'), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 12,
        color: '#676767',
        flex: 1
      }
    }, people, " x ", item.name.split(' ').slice(0, 2).join(' ')), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 12,
        color: '#676767',
        marginLeft: 'auto'
      }
    }, "+$", itemSurcharge.toFixed(2))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        height: 40,
        background: '#EFE9DE',
        border: '1px solid #232323',
        borderRadius: 8,
        marginTop: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function () {
        onRemove(item.id);
      },
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 40,
        height: 40,
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        color: '#232323'
      }
    }, Icons.minus(16, '#232323')), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-body)',
        fontWeight: 700,
        fontSize: 14,
        color: '#242424',
        background: '#FAF8F3',
        minWidth: 32,
        padding: '0 8px',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderLeft: '1px solid #232323',
        borderRight: '1px solid #232323'
      }
    }, item.quantity), /*#__PURE__*/React.createElement("button", {
      onClick: function () {
        onAdd(item.id);
      },
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 40,
        height: 40,
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        color: '#232323'
      }
    }, Icons.plus(16, '#232323')))));
  }), showAddMorePrompt && /*#__PURE__*/React.createElement("div", {
    onClick: onAddMoreClick,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      padding: '16px 0',
      borderBottom: '1px solid #E5E5E5',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "add-more-pulse",
    style: {
      width: 72,
      height: 72,
      borderRadius: 8,
      background: '#F5D5D5',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      animation: 'addMorePulse 0.6s ease-in-out forwards'
    }
  }, Icons.plus(28, '#232323')), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      color: '#232323',
      flex: 1
    }
  }, totalMeals === 0 ? 'Choose 2 meals to meet the minimum order size' : 'Choose 1 more to meet the minimum order size'), Icons.chevronRight(20, '#232323'))), mealsNeeded > 0 && !hideNudgeButton && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 16px 0'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      background: '#EFE9DE',
      padding: '12px 16px',
      borderRadius: 8,
      width: '100%',
      minHeight: 64,
      border: 'none',
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      cursor: 'pointer',
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 24,
      height: 24,
      flexShrink: 0
    }
  }, Icons.plus(24, '#232323')), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: '#232323',
      lineHeight: 1.35,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("strong", null, "Add ", mealsNeeded > 1 ? 'a ' + mealsNeeded + 'th' : 'your last', " meal"), " for only", ' ', /*#__PURE__*/React.createElement("span", {
    style: {
      textDecoration: 'line-through',
      color: '#676767'
    }
  }, "$11.82"), ' ', /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#C11A2B',
      fontWeight: 700
    }
  }, "$9.59")), Icons.chevronRight(20, '#232323'))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '24px 16px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: sectionTitleStyle
  }, "Add-ons"), /*#__PURE__*/React.createElement("span", {
    style: badgeStyle
  }, Object.values(addonQuantities).reduce(function (s, q) {
    return s + q;
  }, 0))), resolvedAddOns.map(function (addon) {
    return /*#__PURE__*/React.createElement("div", {
      key: addon.id,
      style: {
        display: 'flex',
        gap: 12,
        padding: '12px 0',
        borderBottom: '1px solid #E5E5E5',
        alignItems: 'flex-start'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 72,
        height: 72,
        borderRadius: 8,
        overflow: 'hidden',
        background: '#F7F3EA',
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: addon.img,
      loading: "lazy",
      alt: addon.name,
      style: {
        width: '100%',
        height: '100%',
        objectFit: 'cover'
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-body)',
        fontWeight: 700,
        fontSize: 14,
        color: '#232323',
        lineHeight: 1.3
      }
    }, addon.name), addon.badge && /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'inline-block',
        padding: '2px 8px',
        background: '#CBF5E7',
        borderRadius: 4,
        fontFamily: 'var(--font-body)',
        fontSize: 11,
        color: '#067a46',
        fontWeight: 700,
        marginTop: 4
      }
    }, addon.badge), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 4,
        display: 'flex',
        alignItems: 'center',
        gap: 4
      }
    }, addon.originalPrice && /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 14,
        color: '#676767',
        textDecoration: 'line-through'
      }
    }, addon.originalPrice), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 14,
        fontWeight: 700,
        color: addon.price === 'FREE' ? '#C11A2B' : '#232323'
      }
    }, addon.price))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        height: 40,
        background: '#EFE9DE',
        border: '1px solid #232323',
        borderRadius: 8,
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function () {
        setAddonQuantities(function (prev) {
          return Object.assign({}, prev, {
            [addon.id]: Math.max(0, (prev[addon.id] || 1) - 1)
          });
        });
      },
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 40,
        height: 40,
        background: 'transparent',
        border: 'none',
        cursor: 'pointer'
      }
    }, Icons.minus(16, '#232323')), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-body)',
        fontWeight: 700,
        fontSize: 14,
        color: '#242424',
        background: '#FAF8F3',
        minWidth: 32,
        padding: '0 8px',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderLeft: '1px solid #232323',
        borderRight: '1px solid #232323'
      }
    }, addonQuantities[addon.id] || 0), /*#__PURE__*/React.createElement("button", {
      onClick: function () {
        setAddonQuantities(function (prev) {
          return Object.assign({}, prev, {
            [addon.id]: (prev[addon.id] || 0) + 1
          });
        });
      },
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 40,
        height: 40,
        background: 'transparent',
        border: 'none',
        cursor: 'pointer'
      }
    }, Icons.plus(16, '#232323'))));
  })), topPickMeals.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0 16px',
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: sectionTitleStyle
  }, "Top picks"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      fontFamily: 'var(--font-headline)',
      fontWeight: 700,
      fontSize: 14,
      textDecoration: 'underline',
      color: '#232323',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: 0
    }
  }, "Browse all")), /*#__PURE__*/React.createElement("div", {
    ref: drag.ref,
    onMouseDown: drag.onMouseDown,
    onMouseLeave: drag.onMouseLeave,
    onMouseUp: drag.onMouseUp,
    onMouseMove: drag.onMouseMove,
    style: {
      display: 'flex',
      gap: 8,
      overflowX: 'auto',
      scrollSnapType: 'x mandatory',
      padding: '0 16px 16px',
      WebkitOverflowScrolling: 'touch',
      cursor: 'grab'
    },
    className: "h-scroll"
  }, topPickMeals.map(function (meal) {
    return /*#__PURE__*/React.createElement("button", {
      key: meal.id,
      onClick: function () {
        onAdd(meal.id);
      },
      style: {
        width: 180,
        flexShrink: 0,
        background: '#FAF8F3',
        borderRadius: 10,
        border: 'none',
        cursor: 'pointer',
        textAlign: 'left',
        padding: 0,
        scrollSnapAlign: 'start'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 180,
        height: 180,
        borderRadius: 10,
        overflow: 'hidden',
        position: 'relative',
        background: '#e8dcd0'
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: meal.img,
      alt: meal.name,
      style: {
        width: '100%',
        height: '100%',
        objectFit: 'cover'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        bottom: 8,
        right: 8,
        width: 32,
        height: 32,
        borderRadius: 8,
        background: '#FAF8F3',
        border: '1px solid #000',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, Icons.plus(14, '#000'))), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '10px 10px 12px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-headline)',
        fontWeight: 700,
        fontSize: 16,
        lineHeight: 1.25,
        color: '#111',
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        minHeight: 40
      }
    }, meal.name), meal.time && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 4,
        fontFamily: 'var(--font-body)',
        fontSize: 12,
        color: '#6b6b6b'
      }
    }, meal.time, " \xB7 ", meal.kcal)));
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px',
      marginTop: 24
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: Object.assign({}, sectionTitleStyle, {
      marginBottom: 8
    })
  }, "Ordering & delivery"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      lineHeight: 1.4,
      color: '#232323',
      margin: '0 0 12px'
    }
  }, "Your order will be placed on ", /*#__PURE__*/React.createElement("strong", null, "Wednesday, May 7 11:59 PM")), /*#__PURE__*/React.createElement("button", {
    style: {
      display: 'flex',
      gap: 12,
      padding: '12px 16px',
      background: '#EFE9DE',
      border: 'none',
      borderRadius: 8,
      width: '100%',
      alignItems: 'center',
      cursor: 'pointer',
      textAlign: 'left',
      boxSizing: 'border-box'
    }
  }, Icons.truck(24, '#232323'), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: '#232323'
    }
  }, "Delivery window"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 700,
      color: '#232323'
    }
  }, "Sat, May 10, 8:00 AM - 12:00 PM")), Icons.chevronRight(20, '#232323'))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px',
      marginTop: 24,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: Object.assign({}, sectionTitleStyle, {
      marginBottom: 4
    })
  }, "Order total"), savedAmount > 0 && /*#__PURE__*/React.createElement("button", {
    style: {
      background: 'var(--color-benefits)',
      padding: '4px 8px',
      minHeight: 56,
      borderRadius: '16px 0 16px 16px',
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      width: '100%',
      border: 'none',
      cursor: 'pointer',
      marginBottom: 12,
      boxSizing: 'border-box'
    }
  }, Icons.checkCircle(24, 'var(--text-primary)'), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      color: 'var(--text-primary)',
      flex: 1,
      textAlign: 'left'
    }
  }, "$", savedAmount.toFixed(2), " saved!"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      textDecoration: 'underline',
      color: 'var(--text-primary)',
      padding: '0 8px',
      flexShrink: 0
    }
  }, "Check benefits")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, totals && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--text-secondary)'
    }
  }, totalMeals, " Meal", totalMeals !== 1 ? 's' : '', " for ", people, " people"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--text-primary)'
    }
  }, "$", totals.basePrice.toFixed(2))), savings > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--text-secondary)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 24,
      height: 24,
      borderRadius: '50%',
      background: '#4B1F7D',
      color: '#fff',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, Icons.gift(14, '#fff')), "1 Benefit"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--color-error-default, #C11A2B)'
    }
  }, "-$", savings.toFixed(2))), totals && totals.surchargeTotal > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--text-secondary)'
    }
  }, "Premium upgrade or custom"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--text-primary)'
    }
  }, "+$", totals.surchargeTotal.toFixed(2))), addonTotal > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--text-secondary)'
    }
  }, "Add-Ons"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--text-primary)'
    }
  }, "$", addonTotal.toFixed(2))), freeItemDiscount > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--color-error-default, #C11A2B)'
    }
  }, "Free item"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--color-error-default, #C11A2B)'
    }
  }, "-$", freeItemDiscount.toFixed(2))), promoCode && promoDiscount > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--text-secondary)'
    }
  }, "Promo code (", promoCode, ")"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--color-error-default, #C11A2B)'
    }
  }, "-$", promoDiscount.toFixed(2))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--text-secondary)'
    }
  }, "Shipping"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 700,
      color: totals && totals.shipping > 0 ? 'var(--text-primary)' : 'var(--color-brand-default)'
    }
  }, totals && totals.shipping > 0 ? '$' + totals.shipping.toFixed(2) : 'FREE')), taxAmount > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--text-secondary)'
    }
  }, "Tax"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--text-primary)'
    }
  }, "$", taxAmount.toFixed(2))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: 4,
      paddingTop: 8,
      borderTop: '1px solid var(--color-neutral-border-subtle, #E5E5E5)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontWeight: 700,
      fontSize: 16,
      color: 'var(--text-primary)'
    }
  }, "Total"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontWeight: 700,
      fontSize: 16,
      color: 'var(--text-primary)'
    }
  }, "$", grandTotal.toFixed(2))), rewardsPoints > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--color-purple-100)',
      borderRadius: 'var(--radius-lg)',
      padding: '10px 12px',
      display: 'flex',
      alignItems: 'flex-start',
      gap: 8,
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 24,
      height: 24,
      borderRadius: '50%',
      background: '#4B1F7D',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
    fill: "#fff"
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: '#3D1A6E',
      lineHeight: 1.4,
      fontFamily: 'var(--font-body)'
    }
  }, "This order earns you ", /*#__PURE__*/React.createElement("strong", null, rewardsPoints.toLocaleString(), " points"), " toward rewards.", ' ', /*#__PURE__*/React.createElement("span", {
    style: {
      textDecoration: 'underline',
      cursor: 'pointer',
      fontWeight: 600
    }
  }, "View Rewards")))))), /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0,
      background: '#E0D9CB',
      padding: '16px 16px 24px',
      borderTop: '1px solid #E5E5E5',
      zIndex: 20
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onAllDone || onClose,
    disabled: totalMeals < 2,
    style: {
      width: '100%',
      padding: '14px 24px',
      borderRadius: 4,
      border: 'none',
      background: totalMeals < 2 ? '#E5E5E5' : '#000000',
      color: totalMeals < 2 ? '#999' : '#fff',
      fontFamily: 'var(--font-headline)',
      fontWeight: 700,
      fontSize: 16,
      cursor: totalMeals < 2 ? 'default' : 'pointer'
    }
  }, ctaLabel || 'Done')));
}
Object.assign(window, {
  CartDrawer
});