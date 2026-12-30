function _extends() {
  return _extends = Object.assign ? Object.assign.bind() : function (n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
    }
    return n;
  }, _extends.apply(null, arguments);
}
// ─── SHARED COMPONENTS FOR ITERATION 15.9 ─────────────────────────────────

// Empty Slot Card - Visual metaphor for "fill this slot"

// Meal Counter Badge - Progress indicator

// ─── BASELINE VARIANT COMPONENTS ───────────────────────────────────────────

// Variant 1 (Iteration 1): Empty Slot Visual Metaphor
// Shows empty slot cards when below plan size or minimum

// Legacy wrapper for backward compatibility

// Custom YourMealsSwimlane wrapper with Cart only (no Continue text)

// Custom YourMealsSwimlane wrapper with separate Cart + CTA buttons (Variant 3)

// Categories tabs: "This week's menu" | "HelloFresh Market"

// Filters row: Search, Filter icons + scrollable filter pills
function FiltersRow(props) {
  var filters = ['Sort', 'Protein', 'Diet', 'Exclude', 'Food type', 'Time'];
  var dragRef = React.useRef(null);
  var drag = useDragScroll ? useDragScroll() : {
    ref: dragRef
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      background: '#FAF8F3',
      padding: '8px 16px 12px',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    'data-store-search': true, 'aria-label': 'Search add-ons', onClick: props.onSearch,
    style: {
      width: 32,
      height: 32,
      padding: 4,
      border: '1px solid black',
      borderRadius: 8,
      background: 'transparent',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#232323",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M21 21l-4.35-4.35"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1,
      height: 24,
      background: '#C1C1C1',
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("button", {
    style: {
      width: 32,
      height: 32,
      padding: 4,
      border: '1px solid black',
      borderRadius: 8,
      background: 'transparent',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#232323",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "4",
    y1: "6",
    x2: "20",
    y2: "6"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "6",
    y1: "12",
    x2: "18",
    y2: "12"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "8",
    y1: "18",
    x2: "16",
    y2: "18"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1,
      height: 24,
      background: '#C1C1C1',
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    ref: drag.ref,
    onMouseDown: drag.onMouseDown,
    style: {
      display: 'flex',
      gap: 8,
      overflowX: 'auto',
      flex: 1,
      scrollbarWidth: 'none',
      msOverflowStyle: 'none'
    }
  }, filters.map(function (label) {
    return /*#__PURE__*/React.createElement("button", {
      key: label,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        padding: '4px 12px',
        border: '1px solid #7D7561',
        borderRadius: 999,
        background: '#FAF8F3',
        cursor: 'pointer',
        fontFamily: 'var(--font-body)',
        fontSize: 16,
        color: '#232323',
        whiteSpace: 'nowrap',
        flexShrink: 0
      }
    }, label, /*#__PURE__*/React.createElement("svg", {
      width: "16",
      height: "16",
      viewBox: "0 0 16 16",
      fill: "none"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M4 6L8 10L12 6",
      stroke: "#232323",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    })));
  })));
}

// Merged Cart+Continue button (for variants 0, A, B)

// Variant 1: Floating bar with mini empty slot indicator

// Variant 2: Floating bar with progress counter badge
function Variant1AFloatingActions({
  totalMeals,
  addonCount,
  planSize,
  onCartClick,
  onContinue,
  isVisible,
  isSkipped,
  onUnskip,
  hasUserEdited
}) {
  var targetPlanSize = planSize || 3;
  var isBelowMinimum = totalMeals < 2;
  var isBelowPlan = totalMeals === 2; // exactly 2 = below plan size of 3
  var isAtPlan = totalMeals >= targetPlanSize;
  var isDisabledV1 = totalMeals <= 1;
  // Button text logic for Experiment 1
  var getButtonTextV1Float = function () {
    if (isSkipped) return 'Unskip';
    if (totalMeals === 0) return '2 meals needed';
    if (totalMeals === 1) return '1 meal needed';
    if (totalMeals === 2) return 'Save meals';
    return 'Continue';
  };
  var buttonText = getButtonTextV1Float();
  var buttonBg = isSkipped ? 'var(--color-button-negative-bg)' : isDisabledV1 ? 'var(--color-interactive-disabled-bg)' : 'black';
  var buttonClick = isSkipped ? onUnskip : totalMeals >= 2 ? onContinue : onCartClick;

  // Guidance text
  var getGuidanceText = function () {
    if (isSkipped) return 'Unskip to enjoy';
    if (totalMeals === 0) return '2 more to meet minimum order size';
    if (totalMeals === 1) return '1 more to meet minimum order size';
    if (isBelowPlan) return '1 away from your plan size';
    return null;
  };



  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 100,
      left: 16,
      right: 16,
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'opacity 0.25s ease, transform 0.25s ease',
      pointerEvents: isVisible ? 'auto' : 'none',
      zIndex: 100
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-end',
      gap: 12,
      padding: 8,
      background: isSkipped ? '#EFE9DE' : '#067A46',
      borderRadius: 12,
      boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
      border: 'none'
    }
  }, getGuidanceText() && /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 13,
      fontWeight: 500,
      color: isSkipped ? '#111' : 'white',
      paddingLeft: 8
    }
  }, getGuidanceText()), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      flex: getGuidanceText() ? 'none' : 1
    }
  }, !isSkipped && /*#__PURE__*/React.createElement("button", {
    'data-control-cart-button': true,
    'aria-label': 'View cart',
    onClick: onCartClick,
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: 44,
      width: 44,
      border: '1.5px solid white',
      borderRadius: 8,
      background: 'transparent',
      cursor: 'pointer',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center'
    }
  }, Icons.cart(22, 'white'), totalMeals > 0 && /*#__PURE__*/React.createElement("span", {
    key: totalMeals,
    className: "badge-pulse",
    style: {
      position: 'absolute',
      top: -10,
      right: -14,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: 18,
      height: 18,
      padding: '0 5px',
      background: '#96DC14',
      color: 'black',
      borderRadius: 999,
      fontFamily: 'var(--font-body)',
      fontSize: 11,
      fontWeight: 'var(--fw-bold)'
    }
  }, totalMeals + (addonCount || 0)))), totalMeals >= 2 && /*#__PURE__*/React.createElement("button", {
    onClick: buttonClick,
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: 44,
      padding: '0 14px',
      border: 'none',
      borderRadius: 8,
      background: buttonBg,
      cursor: 'pointer',
      flex: getGuidanceText() ? 'none' : 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: 'white'
    }
  }, buttonText)))));
}

// Cart only button (for variant D/5)
function CartOnlyFloatingActions({
  totalMeals,
  onCartClick,
  onSaveSelection,
  isVisible,
  showSaveButton,
  isSkipped,
  onUnskip
}) {
  var showSave = showSaveButton && totalMeals === 2 && !isSkipped;

  // If skipped, show only the Unskip button
  if (isSkipped) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        bottom: 100,
        right: 16,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'opacity 0.25s ease, transform 0.25s ease',
        pointerEvents: isVisible ? 'auto' : 'none',
        zIndex: 100
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: onUnskip,
      style: {
        padding: 'var(--button-padding-y) var(--button-padding-x)',
        border: 'none',
        borderRadius: 'var(--button-radius)',
        background: 'var(--color-button-negative-bg)',
        color: 'white',
        fontFamily: 'var(--font-body)',
        fontSize: 16,
        fontWeight: 'var(--fw-bold)',
        lineHeight: '24px',
        cursor: 'pointer',
        boxShadow: '0 4px 12px rgba(0,0,0,0.25)'
      }
    }, "Unskip"));
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 100,
      right: 16,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'opacity 0.25s ease, transform 0.25s ease',
      pointerEvents: isVisible ? 'auto' : 'none',
      zIndex: 100
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onCartClick,
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 14,
      border: 'none',
      borderRadius: 999,
      background: 'black',
      cursor: 'pointer',
      boxShadow: '0 4px 12px rgba(0,0,0,0.25)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, Icons.cart(22, 'white'), totalMeals > 0 && /*#__PURE__*/React.createElement("span", {
    key: totalMeals,
    className: "badge-pulse",
    style: {
      position: 'absolute',
      top: -10,
      right: -16,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: 18,
      height: 18,
      padding: '0 5px',
      background: '#96DC14',
      color: 'black',
      borderRadius: 999,
      fontFamily: 'var(--font-body)',
      fontSize: 11,
      fontWeight: 'var(--fw-bold)'
    }
  }, totalMeals))), showSave && /*#__PURE__*/React.createElement("button", {
    key: "save-btn",
    onClick: onSaveSelection,
    style: {
      padding: '12px 20px',
      border: 'none',
      borderRadius: 999,
      background: '#96DC14',
      color: 'black',
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 700,
      cursor: 'pointer',
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      whiteSpace: 'nowrap',
      animation: 'slideInFromRight 0.3s ease-out'
    }
  }, "Save meals"));
}

// Separate Cart + CTA floating buttons (for variant 3)
function Variant3FloatingActions({
  totalMeals,
  onCartClick,
  onContinue,
  isVisible,
  disableWhenOne,
  isSkipped,
  onUnskip
}) {
  var isDisabled = disableWhenOne && totalMeals === 1 && !isSkipped;

  // Same CTA text logic as variant 1
  var buttonText = isSkipped ? 'Unskip' : totalMeals === 0 ? '2 meals needed' : totalMeals === 1 ? '1 meal needed' : totalMeals === 2 ? 'Save meals' : 'Review';
  var buttonBg = isSkipped ? 'var(--color-button-negative-bg)' : isDisabled ? 'var(--color-button-primary-bg-disabled)' : 'black';
  var buttonClick = isSkipped ? onUnskip : isDisabled ? undefined : totalMeals >= 2 ? onContinue : onCartClick;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 95,
      right: 16,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'opacity 0.25s ease, transform 0.25s ease',
      pointerEvents: isVisible ? 'auto' : 'none',
      zIndex: 100
    }
  }, !isSkipped && /*#__PURE__*/React.createElement("button", {
    onClick: onCartClick,
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 11,
      border: 'none',
      borderRadius: 999,
      background: '#067A46',
      cursor: 'pointer',
      boxShadow: '0 4px 12px rgba(0,0,0,0.25)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, Icons.cart(20, 'white'), totalMeals > 0 && /*#__PURE__*/React.createElement("span", {
    key: totalMeals,
    className: "badge-pulse",
    style: {
      position: 'absolute',
      top: -10,
      right: -16,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: 18,
      height: 18,
      padding: '0 5px',
      background: 'black',
      color: 'white',
      borderRadius: 999,
      fontFamily: 'var(--font-body)',
      fontSize: 11,
      fontWeight: 'var(--fw-bold)'
    }
  }, totalMeals))), (totalMeals !== 1 || isSkipped) && /*#__PURE__*/React.createElement("button", {
    key: buttonText,
    onClick: buttonClick,
    disabled: isDisabled,
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '12px 20px',
      border: 'none',
      borderRadius: 8,
      background: buttonBg,
      cursor: isDisabled ? 'not-allowed' : 'pointer',
      boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
      whiteSpace: 'nowrap',
      animation: 'ctaResize 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      fontWeight: 'var(--fw-bold)',
      color: 'white'
    }
  }, buttonText)));
}

// Variant 1A-specific Your Meals section (green background, smaller cards)

// Display titles for the Your meals cards: name plus a short "with" part so every title wraps to two lines
var YOUR_MEALS_TITLES = {
  "1": "Cheesy Meatballs with Roasted Potatoes",
  "2": "Avocado Chicken Salad with Green Goddess",
  "3": "Garlic Herb Butter Steak with Roasted Potatoes",
  "4": "Buffalo Chicken Bowl with Avocado Ranch",
  "5": "Grilled Chicken Salad with Jalapeños",
  "6": "Shrimp Po'Boy with Crispy Fries",
  "7": "Crispy Chicken Schnitzel with Slaw",
  "8": "Roasted Lamb Chops with Herb Sauce",
  "9": "Spicy Chicken Salad with Avocado",
  "10": "Mediterranean Chicken Bowl with Couscous",
  "11": "Creamy Tomato Soup with Garlic Croutons",
  "12": "Herb Butter Steak with Broccoli",
  "13": "Creamy Mushroom Ravioli with Parmesan",
  "14": "Loaded Nachos with Pulled Pork",
  "15": "Crispy Chicken with Creamy Mash",
  "16": "Shrimp & Chickpea Curry with Zucchini",
  "17": "Sweet Potato Fritters with Purple Cabbage",
  "18": "Crispy Chicken Rice Bowl with Cucumber",
  "19": "Garlic Shrimp Rice Bowl with Carrots",
  "20": "Beef Udon Noodles with Mushrooms",
  "21": "Teriyaki Salmon Bowl with Jasmine Rice",
  "30": "Mediterranean Grain Bowl with Hummus",
  "31": "Korean BBQ Beef Bowl with Sesame Rice",
  "ym-1": "Crispy Cayenne Chicken Cutlets with Zucchini",
  "ym-2": "Firecracker Meatballs with Green Beans",
  "ym-3": "Paprika Chicken & Green Olive Couscous"
};
function yourMealsTitle(meal, quantity) {
  if (String(meal.id) === '2') return ControlState.selectedTitle(quantity);
  return YOUR_MEALS_TITLES[String(meal.id)] || meal.name;
}
function YourMealsSwimlane1A({
  cart,
  onAdd,
  onRemove,
  onClear,
  onRemix,
  onCardClick,
  onCartClick,
  onContinue,
  onFoodProfileClick,
  onEmptySlotClick,
  totalMeals,
  addonCount,
  planSize,
  hasUserEdited,
  disableWhenOne,
  subtitle,
  isSkipped,
  onUnskip,
  slotOrder,
  editBy
}) {
  var scrollRef = React.useRef(null);
  var [canScrollLeft, setCanScrollLeft] = React.useState(false);
  var [canScrollRight, setCanScrollRight] = React.useState(true);
  var [shufflePhase, setShufflePhase] = React.useState(null); // null, 'out', 'in'

  var orderedIds = slotOrder ? slotOrder.filter(function (id) {
    return cart[id] !== undefined;
  }).concat(Object.keys(cart).filter(function (id) {
    return slotOrder.indexOf(id) === -1;
  })) : Object.keys(cart);
  var yourMealsItems = orderedIds.map(function (id) {
    return findMealById(id);
  }).filter(Boolean);
  var isEmpty = yourMealsItems.length === 0;
  var handleRemix = function () {
    setShufflePhase('out');
    setTimeout(function () {
      onRemix();
      setShufflePhase('in');
      setTimeout(function () {
        setShufflePhase(null);
      }, 250);
    }, 200);
  };

  // When totalMeals === 1, show only cart button (no disabled state)
  var showCartOnly = false; // Always show View cart text

  // Determine button text and style based on skipped state
  var isDisabledV1 = totalMeals <= 1;
  // For Experiment 1 (separateCartButton): Use case 5 = hasUserEdited && 3+ items => "Shop Add-ons"
  var getButtonTextV1 = function () {
    if (isSkipped) return 'Unskip';
    if (totalMeals === 0) return '2 meals needed';
    if (totalMeals === 1) return '1 meal needed';
    if (totalMeals === 2) return 'Save meals';
    return 'Continue';
  };
  var buttonText = getButtonTextV1();
  var buttonBg = isSkipped ? 'var(--color-button-negative-bg)' : isDisabledV1 ? 'var(--color-interactive-disabled-bg)' : 'black';
  var buttonClick = isSkipped ? onUnskip : yourMealsItems.length >= 2 ? onContinue : onCartClick;

  // Animation class based on state
  var animationClass = showCartOnly ? 'cart-button-shrink' : 'cart-button-expand';
  var checkScroll = function () {
    if (scrollRef.current) {
      var el = scrollRef.current;
      setCanScrollLeft(el.scrollLeft > 10);
      setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
    }
  };
  var scrollBy = function (direction) {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction * 180,
        behavior: 'smooth'
      });
    }
  };
  React.useEffect(function () {
    checkScroll();
  }, [yourMealsItems.length]);

  // Progress counter logic
  var targetPlanSize = planSize || 3;
  var isBelowMinimum = totalMeals < 2;
  var isBelowPlan = totalMeals < targetPlanSize && totalMeals >= 2;
  var isAtPlan = totalMeals >= targetPlanSize;
  var slotsNeeded = totalMeals === 0 ? 2 : totalMeals < 3 ? 1 : 0; // Show empty slot for 1-2 meals

  // Get contextual subtitle based on state
  var getSubtitle1A = function () {
    if (subtitle) return subtitle;
    if (isEmpty) return 'Choose 2 meals to meet the minimum order size';
    if (isBelowMinimum) return 'Choose 1 more to meet the minimum order size';
    if (isBelowPlan) return 'Choose 1 more to reach your plan size';
    // Once the user has edited a full order, the meals are theirs
    if (hasUserEdited && totalMeals >= 3) return 'Picked by you. Add desserts, sides, and more.';
    // Use case 1: Default state with 3 items
    if (!hasUserEdited) return /*#__PURE__*/React.createElement("span", null, "Picked for you based on your preferences and ", /*#__PURE__*/React.createElement("span", {
      onClick: onFoodProfileClick,
      style: {
        textDecoration: 'underline',
        cursor: 'pointer'
      }
    }, "food profile"), ".");
    return null;
  };

  // Highlight section when below minimum
  var sectionBorder = isBelowMinimum && !isEmpty ? '2px solid rgba(179, 0, 0, 0.3)' : 'none';
  return /*#__PURE__*/React.createElement(React.Fragment, null, isSkipped && /*#__PURE__*/React.createElement("div", {
    className: "cutoff-banner-animate",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      padding: '6px 16px',
      margin: '16px 16px 0',
      background: '#f8e0e0',
      borderRadius: '8px 8px 0 0',
      border: '1px solid #e0b3b3',
      borderBottom: 'none'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    className: "clock-wiggle",
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#B30000",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "12 6 12 12 16 14"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      fontWeight: 600,
      color: '#B30000'
    }
  }, "Unskip by Wed, Jun 28")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: isSkipped ? '16px 0 0' : '0 0 0',
      overflow: 'hidden',
      background: isSkipped ? 'transparent' : '#067A46',
      borderRadius: isSkipped ? '0 0 8px 8px' : 8,
      margin: isSkipped ? '0 16px 0' : '16px 16px 0',
      border: isSkipped ? '1px solid #e0b3b3' : sectionBorder,
      borderTop: isSkipped ? 'none' : undefined,
      transition: 'border 0.3s ease, background-color 0.35s ease'
    }
  }, !isSkipped && /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#A3DC45',
      padding: '10px 16px',
      marginBottom: 16,
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      fontWeight: 700,
      lineHeight: '20px',
      color: '#242424'
    }
  }, "Edit by " + (editBy || 'Sat, June 28')), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingLeft: 16,
      paddingRight: 16,
      marginBottom: 4,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 20,
      fontWeight: 'var(--fw-bold)',
      color: isSkipped ? '#111' : 'white',
      lineHeight: 1
    }
  }, "Your meals")))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 400,
      color: isSkipped ? '#111' : 'white',
      margin: 0,
      lineHeight: '20px',
      paddingRight: 0,
      transition: 'opacity 0.25s ease'
    }
  }, getSubtitle1A())), isEmpty && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      paddingLeft: 16,
      paddingRight: 16,
      paddingTop: 12,
      paddingBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: onEmptySlotClick,
    style: {
      flex: '0 0 160px',
      minWidth: 160,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 160,
      height: 160,
      borderRadius: 8,
      border: '2px dashed rgba(255,255,255,0.5)',
      background: 'rgba(255,255,255,0.1)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 40,
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.2)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 24,
      fontWeight: 300,
      color: 'rgba(255,255,255,0.8)'
    }
  }, "+")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'rgba(255,255,255,0.8)',
      textAlign: 'center',
      padding: '0 12px'
    }
  }, "Add meal"))), /*#__PURE__*/React.createElement("div", {
    onClick: onEmptySlotClick,
    style: {
      flex: '0 0 160px',
      minWidth: 160,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 160,
      height: 160,
      borderRadius: 8,
      border: '2px dashed rgba(255,255,255,0.5)',
      background: 'rgba(255,255,255,0.1)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 40,
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.2)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 24,
      fontWeight: 300,
      color: 'rgba(255,255,255,0.8)'
    }
  }, "+")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'rgba(255,255,255,0.8)',
      textAlign: 'center',
      padding: '0 12px'
    }
  }, "Add meal")))), !isEmpty && /*#__PURE__*/React.createElement("div", {
    ref: scrollRef,
    onScroll: checkScroll,
    className: shufflePhase === 'out' ? 'shuffle-out' : shufflePhase === 'in' ? 'shuffle-in' : '',
    style: {
      display: 'flex',
      gap: 16,
      overflowX: 'auto',
      paddingLeft: 16,
      paddingRight: 16,
      paddingTop: 12,
      paddingBottom: 16,
      scrollbarWidth: 'none',
      cursor: 'grab'
    }
  }, yourMealsItems.map(function (m, slotIndex) {
    var qty = cart[m.id] || 0;
    var mid = String(m.id);
    return /*#__PURE__*/React.createElement("div", {
      key: 'slot-' + slotIndex,
      style: {
        flex: '0 0 160px',
        minWidth: 160,
        display: 'flex',
        flexDirection: 'column'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        width: 160,
        height: 160,
        flexShrink: 0,
        borderRadius: 8,
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: m.img,
      alt: m.name,
      onClick: function () {
        onCardClick && onCardClick(m);
      },
      style: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        borderRadius: 8,
        cursor: 'pointer',
        opacity: isSkipped ? 0.5 : 1,
        filter: isSkipped ? 'grayscale(20%)' : 'none',
        transition: 'opacity 0.35s ease, filter 0.3s ease, transform 0.35s ease'
      }
    }), React.createElement("div", { style: { position: 'absolute', top: 8, left: 8, zIndex: 2, background: '#141414', color: 'white', fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 700, lineHeight: '16px', padding: '0 4px', borderRadius: 4, whiteSpace: 'nowrap', pointerEvents: 'none' } }, slotIndex % 2 === 0 ? 'New' : 'Bestseller'), mid === '2' && ControlState.hasCustomization(qty) && React.createElement('span', { 'data-control-customized-badge': '', role: 'img', 'aria-label': 'Customized', style: { position: 'absolute', top: 8, right: 8, zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px', background: '#EFE9DE', borderRadius: 4, height: 16 } }, React.createElement('img', { src: 'assets/icons/customized_filled_16.svg', width: 16, height: 16, alt: '' })), !isSkipped && /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        bottom: 8,
        right: 8,
        display: 'flex',
        alignItems: 'center',
        background: '#EFE9DE',
        border: '1px solid #232323',
        borderRadius: 8,
        overflow: 'hidden',
        transition: 'opacity 0.3s ease, transform 0.3s ease'
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function (e) {
        e.stopPropagation();
        onRemove(m.id);
      },
      style: {
        width: 32,
        height: 32,
        border: 'none',
        borderRight: '1px solid #232323',
        background: 'transparent',
        fontSize: 16,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#232323'
      }
    }, "\u2212"), /*#__PURE__*/React.createElement("span", {
      style: {
        width: 32,
        height: 32,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 14,
        fontWeight: 700,
        color: '#242424',
        background: '#FAF8F3',
        borderRight: '1px solid #232323'
      }
    }, qty), /*#__PURE__*/React.createElement("button", {
      onClick: function (e) {
        e.stopPropagation();
        onAdd(m);
      },
      style: {
        width: 32,
        height: 32,
        border: 'none',
        background: 'transparent',
        fontSize: 16,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#232323'
      }
    }, "+"))), /*#__PURE__*/React.createElement("div", {
      style: {
        paddingTop: 8,
        flex: 1,
        display: 'flex',
        flexDirection: 'column'
      }
    }, /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 14,
        fontWeight: 700,
        color: isSkipped ? '#111' : 'white',
        margin: '0 0 4px',
        lineHeight: '20px',
        minHeight: 40,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical'
      }
    }, yourMealsTitle(m, qty)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        fontSize: 12,
        color: isSkipped ? 'rgba(0,0,0,0.7)' : 'rgba(255,255,255,0.85)',
        marginBottom: 8,
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }
    }, /*#__PURE__*/React.createElement("span", null, m.time), /*#__PURE__*/React.createElement("span", null, "\u2022"), /*#__PURE__*/React.createElement("span", null, m.kcal), /*#__PURE__*/React.createElement("span", null, "\u2022"), /*#__PURE__*/React.createElement("span", null, m.protein))));
  }), slotsNeeded > 0 && Array.from({
    length: slotsNeeded
  }).map(function (_, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: 'slot-' + i,
      onClick: onEmptySlotClick,
      style: {
        flex: '0 0 160px',
        minWidth: 160,
        cursor: 'pointer'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 160,
        height: 160,
        borderRadius: 8,
        border: '2px dashed rgba(255,255,255,0.5)',
        background: 'rgba(255,255,255,0.1)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 40,
        height: 40,
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 24,
        fontWeight: 300,
        color: 'rgba(255,255,255,0.8)'
      }
    }, "+")), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13,
        fontWeight: 600,
        color: 'rgba(255,255,255,0.8)',
        textAlign: 'center',
        padding: '0 12px'
      }
    }, "Add meal")));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '0 16px 16px',
      height: 60,
      boxSizing: 'border-box',
      transition: 'height 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease, padding 0.3s ease'
    }
  }, /*#__PURE__*/React.createElement(React.Fragment, null, !isSkipped && /*#__PURE__*/React.createElement("button", {
    'data-control-cart-button': true,
    'aria-label': 'View cart',
    onClick: onCartClick,
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 44,
      height: 44,
      border: '1.5px solid white',
      borderRadius: 8,
      background: 'transparent',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, Icons.cart(22, 'white'), /*#__PURE__*/React.createElement("span", {
    key: totalMeals,
    className: "badge-pulse",
    style: {
      position: 'absolute',
      top: -10,
      right: -14,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: 18,
      height: 18,
      padding: '0 5px',
      background: '#96DC14',
      color: 'black',
      borderRadius: 999,
      fontFamily: 'var(--font-body)',
      fontSize: 11,
      fontWeight: 'var(--fw-bold)'
    }
  }, totalMeals + (addonCount || 0)))), /*#__PURE__*/React.createElement("button", {
    onClick: isDisabledV1 ? undefined : buttonClick,
    disabled: isDisabledV1,
    className: animationClass,
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 1,
      height: 44,
      padding: '0 20px',
      border: 'none',
      borderRadius: 8,
      background: buttonBg,
      cursor: isDisabledV1 ? 'default' : 'pointer'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 'var(--fw-bold)',
      color: 'white'
    }
  }, buttonText))))));
}

// Notification bar for variant 5 (Only cart) - shows when below plan size or order saved
function Variant5Notification({
  totalMeals,
  planSize,
  isVisible,
  showOrderSaved,
  showAutoSaveInline
}) {
  var message = null;
  var isSuccess = showOrderSaved || showAutoSaveInline;
  // Auto-save inline takes priority (for scrolling state when going from 3 to 2)
  if (showAutoSaveInline) {
    message = "Order saved";
  } else if (showOrderSaved) {
    message = "Order saved";
  } else if (totalMeals === 2) {
    message = "1 away from your plan size";
  } else if (totalMeals === 1) {
    message = "1 more to meet minimum order size";
  } else if (totalMeals === 0) {
    message = "2 more to meet minimum order size";
  }
  if (!message) return null;
  var CheckmarkIcon = function () {
    return /*#__PURE__*/React.createElement("svg", {
      width: "20",
      height: "20",
      viewBox: "0 0 24 24",
      fill: "none"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "12",
      fill: "#067A46"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M7 12.5L10.5 16L17 9",
      stroke: "white",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }));
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 100,
      left: 0,
      right: 72,
      height: 50,
      display: 'flex',
      justifyContent: 'flex-end',
      alignItems: 'center',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateX(0)' : 'translateX(20px)',
      transition: 'opacity 0.25s ease, transform 0.25s ease',
      pointerEvents: isVisible ? 'auto' : 'none',
      zIndex: 100
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: isSuccess ? '#cbf5e7' : '#1D1D1D',
      color: isSuccess ? '#232323' : 'white',
      padding: '8px 12px',
      borderRadius: 8,
      fontSize: '13px',
      fontWeight: isSuccess ? 700 : 400,
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      whiteSpace: 'nowrap',
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, isSuccess && /*#__PURE__*/React.createElement(CheckmarkIcon, null), message));
}

// "Need fewer meals" dialog for variant 1 when saving with 2 items
function FewerMealsDialog({
  isOpen,
  onClose,
  onKeepTwo,
  onAddMore
}) {
  if (!isOpen) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 1300,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(0,0,0,0.4)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      background: '#faf8f3',
      borderRadius: 8,
      padding: 24,
      width: '100%',
      maxWidth: 340,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 16,
      boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      position: 'absolute',
      top: 16,
      right: 16,
      width: 40,
      height: 40,
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 24,
      color: '#242424'
    }
  }, "\xD7"), /*#__PURE__*/React.createElement("img", {
    src: "https://www.figma.com/api/mcp/asset/5bb5757e-c138-4e35-b656-a5cbb6442679.svg",
    alt: "Box",
    style: {
      width: 104,
      height: 104
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'Agrandir, sans-serif',
      fontSize: 20,
      fontWeight: 700,
      color: '#242424',
      margin: '0 0 4px 0',
      lineHeight: '24px'
    }
  }, "Need fewer meals this week?"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      fontWeight: 400,
      color: '#242424',
      margin: 0,
      lineHeight: '24px'
    }
  }, "We'll adjust this week's box size for you. Add more meals to your order to keep your regular plan.")), /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onKeepTwo,
    style: {
      width: '100%',
      padding: '8px 24px',
      background: '#232323',
      color: 'white',
      border: 'none',
      borderRadius: 8,
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      fontWeight: 700,
      lineHeight: '24px',
      cursor: 'pointer'
    }
  }, "Keep 2 meals for this week"), /*#__PURE__*/React.createElement("button", {
    onClick: onAddMore,
    style: {
      width: '100%',
      padding: '8px 24px',
      background: 'transparent',
      color: '#232323',
      border: '1px solid #232323',
      borderRadius: 8,
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      fontWeight: 700,
      lineHeight: '24px',
      cursor: 'pointer'
    }
  }, "Add more meals"))));
}

// "You have meals to choose" dialog for when user has 0-1 items and tries to navigate away or clicks CTA
function OneMealDialog({
  isOpen,
  onClose,
  onSelectMore,
  onDiscard,
  mealsNeeded
}) {
  var needed = mealsNeeded || 1;
  if (!isOpen) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 1300,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(0,0,0,0.4)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      background: 'white',
      borderRadius: 16,
      padding: 24,
      width: '100%',
      maxWidth: 350,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 16,
      boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 20,
      fontWeight: 700,
      color: 'black',
      margin: '0 0 8px 0',
      lineHeight: '32px'
    }
  }, "You have meals to choose!"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 400,
      color: 'black',
      margin: 0,
      lineHeight: '20px'
    }
  }, "If you don't choose any more meals, we'll select the best meals for you.")), /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onSelectMore,
    style: {
      width: '100%',
      padding: '12px 24px',
      background: '#232323',
      color: 'white',
      border: 'none',
      borderRadius: 8,
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      fontWeight: 700,
      lineHeight: '24px',
      cursor: 'pointer'
    }
  }, 'Choose ' + needed + ' more'), /*#__PURE__*/React.createElement("button", {
    onClick: onDiscard,
    style: {
      width: '100%',
      padding: '12px 24px',
      background: 'transparent',
      color: '#232323',
      border: '1px solid #232323',
      borderRadius: 8,
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      fontWeight: 700,
      lineHeight: '24px',
      cursor: 'pointer'
    }
  }, "Discard my selection"))));
}

// Food Profile drawer - shows user's food preferences
function FoodProfileDrawer({
  isOpen,
  onClose
}) {
  var ProfileRow = function ({
    label,
    tags,
    showTellMore
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: 12,
        minHeight: 28
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 95,
        flexShrink: 0,
        fontFamily: 'var(--font-body)',
        fontSize: 14,
        fontWeight: 700,
        color: '#242424',
        paddingTop: 4
      }
    }, label), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 8,
        flex: 1
      }
    }, showTellMore ? /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 12,
        color: '#656565',
        paddingTop: 4
      }
    }, "Tell us more") : tags.map(function (tag, i) {
      var isOverflow = tag.startsWith('+');
      return /*#__PURE__*/React.createElement("span", {
        key: i,
        style: {
          background: isOverflow ? '#efe9de' : '#bbf06a',
          color: '#232323',
          fontSize: 14,
          fontWeight: 700,
          padding: '4px 8px',
          borderRadius: 4,
          whiteSpace: 'nowrap'
        }
      }, tag);
    })));
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 1300,
      pointerEvents: isOpen ? 'auto' : 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(0,0,0,0.4)',
      opacity: isOpen ? 1 : 0,
      transition: 'opacity 0.3s ease'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      background: '#faf8f3',
      borderRadius: '16px 16px 0 0',
      padding: '24px',
      transform: isOpen ? 'translateY(0)' : 'translateY(100%)',
      transition: 'transform 0.35s cubic-bezier(0.32, 0.72, 0, 1)',
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      boxShadow: '0 -4px 20px rgba(0,0,0,0.15)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 20,
      fontWeight: 700,
      color: '#242424',
      margin: 0,
      lineHeight: '32px'
    }
  }, "Your food profile"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      width: 40,
      height: 40,
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: -8,
      marginRight: -8
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#242424",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "18",
    y1: "6",
    x2: "6",
    y2: "18"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "6",
    y1: "6",
    x2: "18",
    y2: "18"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(ProfileRow, {
    label: "Diet type",
    tags: ['Vegetarian']
  }), /*#__PURE__*/React.createElement(ProfileRow, {
    label: "Exclude",
    showTellMore: true
  }), /*#__PURE__*/React.createElement(ProfileRow, {
    label: "Proteins",
    tags: ['Tofu', 'Pork', 'Legumes', '+2']
  }), /*#__PURE__*/React.createElement(ProfileRow, {
    label: "Nutrition",
    tags: ['Low sugar', 'Low fat']
  }), /*#__PURE__*/React.createElement(ProfileRow, {
    label: "Cuisine",
    tags: ['Mediterranean', '+1']
  }), /*#__PURE__*/React.createElement(ProfileRow, {
    label: "Dish type",
    tags: ['Pizza', 'Pasta', 'Bowls', '+1']
  }), /*#__PURE__*/React.createElement(ProfileRow, {
    label: "Cooking style",
    tags: ['Pizza', 'Pasta', '+1']
  })), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      width: '100%',
      padding: '8px 24px',
      background: '#232323',
      color: 'white',
      border: 'none',
      borderRadius: 8,
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      fontWeight: 700,
      lineHeight: '24px',
      cursor: 'pointer',
      height: 40
    }
  }, "Edit food profile")));
}

// Confirmation drawer for variant 5
function Variant5ConfirmationDrawer({
  isOpen,
  onClose,
  onNextWeek,
  deliveryDate,
  cutoffDate
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 1200,
      pointerEvents: isOpen ? 'auto' : 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(0,0,0,0.4)',
      opacity: isOpen ? 1 : 0,
      transition: 'opacity 0.3s ease'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      background: '#faf8f3',
      borderRadius: '16px 16px 0 0',
      padding: '24px',
      transform: isOpen ? 'translateY(0)' : 'translateY(100%)',
      transition: 'transform 0.35s cubic-bezier(0.32, 0.72, 0, 1)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 6,
      background: '#e0e0e0',
      borderRadius: 4
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 16,
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 120,
      height: 120,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "store-assets/images/Celebration Animation.gif",
    alt: "Success",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'contain'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      color: '#242424'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'Agrandir, sans-serif',
      fontSize: 24,
      fontWeight: 700,
      lineHeight: '32px',
      margin: '0 0 8px 0'
    }
  }, "Your order is confirmed!"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      lineHeight: '24px',
      margin: 0
    }
  }, "Your delivery is scheduled for ", /*#__PURE__*/React.createElement("strong", null, deliveryDate)), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      lineHeight: '24px',
      margin: 0
    }
  }, "You can still make changes until ", /*#__PURE__*/React.createElement("strong", null, cutoffDate)))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#f7e9ff',
      borderRadius: '16px 0 16px 0',
      padding: '12px 16px',
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      width: '100%',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "./assets/images/recipes/HelloFresh Main High (1).jpg",
    alt: "",
    style: {
      position: 'absolute',
      left: -53,
      top: -114,
      width: 162,
      height: 162,
      objectFit: 'cover',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 24,
      height: 24,
      opacity: 0
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      lineHeight: '24px',
      margin: 0,
      flex: 1
    }
  }, "Wow! You're saving ", /*#__PURE__*/React.createElement("strong", null, "$6.99"), " with ", /*#__PURE__*/React.createElement("strong", null, "HelloFresh Rewards"))), /*#__PURE__*/React.createElement("button", {
    onClick: onNextWeek,
    style: {
      width: '100%',
      padding: '8px 24px',
      background: '#232323',
      color: 'white',
      border: 'none',
      borderRadius: 8,
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      fontWeight: 700,
      lineHeight: '24px',
      cursor: 'pointer'
    }
  }, "Select next week's meals")));
}

// Separate Cart + Continue buttons (for variant C)

// ─── VARIANT COMPONENTS ────────────────────────────────────────────────────

// VARIANT A: Progress Bar — Visual progress toward plan minimum

// VARIANT B: Confidence Builder — Order summary always visible

// VARIANT C: Editorial/Poster — Full HF26 brand expression

// VARIANT D: Guided Steps — Task-oriented with step indicator

// ─── OPTIMIZED VARIANT B+ COMPONENTS ───────────────────────────────────────

// Optimized B+ Header: Combines B's context + A's progress + D's journey

// Optimized B+ Guidance: Lean version - no redundant progress at rest

// ─── VARIANT-SPECIFIC GUIDANCE BARS ────────────────────────────────────────

// ─── MAIN APP ──────────────────────────────────────────────────────────────

function App({
  weekIndex,
  savedWeek,
  onWeekChange,
  onSelectWeek
}) {
  var cartFromAddons = new URLSearchParams(window.location.search).get('cart') === 'addons';
  var [step, setStep] = React.useState(cartFromAddons ? 'cart' : 'menu');
  var [history, setHistory] = React.useState([]);
  var ctaVariant = 'show-all';
  var [openCategory, setOpenCategory] = React.useState(null);
  var [marketMode, setMarketMode] = React.useState('banner');
  var [addons, setAddons] = React.useState(function () { return ControlState.readAddons(); });
  var addonCount = Object.values(addons).reduce(function (sum, item) { return sum + item.quantity; }, 0);
  React.useEffect(function () {
    function update(event) { setAddons(event.detail); }
    function fromMarket(event) {
      var frame = document.querySelector('[data-pantry-frame]');
      if (!frame || event.source !== frame.contentWindow || !event.data) return;
      if (event.data.type === 'pantry-cart') { setHistory(function (h) { return h.concat('pantry-category'); }); setStep('cart'); }
      if (event.data.type === 'pantry-ready') frame.contentWindow.postMessage({ type: 'pantry-order', items: ControlState.readAddons() }, '*');
      if (event.data.type === 'pantry-quantity') {
        var item = event.data.product;
        var existing = ControlState.readAddons()[item.id];
        var delta = event.data.quantity - (existing ? existing.quantity : 0);
        if (delta) { ControlState.changeAddon(item, delta); frame.contentWindow.postMessage({ type: 'pantry-saved' }, '*'); }
        frame.contentWindow.postMessage({ type: 'pantry-order', items: ControlState.readAddons() }, '*');
      }
    }
    window.addEventListener('pantry-order-change', update);
    window.addEventListener('message', fromMarket);
    return function () { window.removeEventListener('pantry-order-change', update); window.removeEventListener('message', fromMarket); };
  }, []);
  function changeAddon(product, delta) { ControlState.changeAddon(product, delta); }
  function openMarket(mode) { savePantryScroll(); setOpenCategory(null); setMarketMode(mode); goTo('pantry-category'); }
  var pantryReturnScroll = React.useRef(null);
  function savePantryScroll() {
    var container = document.querySelector('[data-scroll-container]');
    var carousel = document.querySelector('[data-rod-carousel]');
    if (container) pantryReturnScroll.current = { top: container.scrollTop, left: carousel ? carousel.scrollLeft : 0 };
  }
  React.useLayoutEffect(function () {
    if (step !== 'menu' || !pantryReturnScroll.current) return;
    var container = document.querySelector('[data-scroll-container]');
    var carousel = document.querySelector('[data-rod-carousel]');
    if (!container) return;
    container.scrollTop = pantryReturnScroll.current.top;
    if (carousel) carousel.scrollLeft = pantryReturnScroll.current.left;
    pantryReturnScroll.current = null;
  }, [step]);
  React.useEffect(function () {
    if (step !== 'menu' || !openCategory) return;
    var category = openCategory;
    var frame = requestAnimationFrame(function () {
      var card = Array.prototype.find.call(document.querySelectorAll('[data-category-card]'), function (item) { return item.getAttribute('data-category-card') === category; });
      if (card) card.focus({ preventScroll: true });
      setOpenCategory(null);
    });
    return function () { cancelAnimationFrame(frame); };
  }, [step, openCategory]);
  var [seenAddOns, setSeenAddOns] = React.useState(false);
  var [currentPage, setCurrentPage] = React.useState('menu');
  var [activeCategory, setActiveCategory] = React.useState('For You');
  var [isScrolling, setIsScrolling] = React.useState(false);
  var [scrollDirection, setScrollDirection] = React.useState('up');
  var [yourMealsVisible, setYourMealsVisible] = React.useState(true);
  var lastScrollTop = React.useRef(0);
  var scrollTimeout = React.useRef(null);
  var [showPdp, setShowPdp] = React.useState(null);
  // upselling-q4 copy: Round out dinner nested page (Browse).
  var [showRoundOutDinner, setShowRoundOutDinner] = React.useState(false);
  var [showQ4Browse, setShowQ4Browse] = React.useState(false);
  var showQ4Banner = new URLSearchParams(window.location.search).get('showMakeItAMeal') === '1';
  var initialTheme = new URLSearchParams(window.location.search).get('theme');
  var [pantryThemeKey, setPantryThemeKey] = React.useState(Object.prototype.hasOwnProperty.call(pantryThemes, initialTheme) ? initialTheme : 'pantry');
  React.useEffect(function () {
    function onThemeMessage(event) {
      if (event.source !== window.parent || !event.data || event.data.type !== 'pantry-theme') return;
      if (Object.prototype.hasOwnProperty.call(pantryThemes, event.data.theme)) {
        setPantryThemeKey(event.data.theme);
        setShowPdp(null);
      }
    }
    window.addEventListener('message', onThemeMessage);
    return function () { window.removeEventListener('message', onThemeMessage); };
  }, []);
  var pantryTheme = pantryThemes[pantryThemeKey];
  var [showCustomize, setShowCustomize] = React.useState(null);
  var [hasUserEdited, setHasUserEdited] = React.useState(savedWeek && savedWeek.hasUserEdited || false);
  var isMarketPage = new URLSearchParams(window.location.search).has('marketPage');
  var isMarketQ1 = isMarketPage && new URLSearchParams(window.location.search).get('marketVariant') === 'q1';
  var startOnMarket = isMarketPage || new URLSearchParams(window.location.search).get('screen') === 'market';
  var [menuTab, setMenuTab] = React.useState(startOnMarket ? 'market' : 'menu');
  var [marketVisited, setMarketVisited] = React.useState(startOnMarket);
  var tabsRef = React.useRef(null);
  function selectMenuTab(tab) {
    if (tab === 'market' && !startOnMarket) { openMarket('market'); return; }
    if ((!startOnMarket && tab === 'market') || (isMarketPage && tab === 'menu')) {
      var destination = tab === 'market' ? '../../hellofresh-market/index.html' : '../index.html';
      if (window.self !== window.top) window.top.location.href = new URL(destination, window.location.href).href;
      else window.location.href = new URL(destination, window.location.href).href;
      return;
    }
    if (tab === 'market') setMarketVisited(true);
    setMenuTab(tab);
  }
  React.useEffect(function () {
    function forwardMarketJump(event) {
      if (!startOnMarket || !event.data || event.data.type !== 'market-widget-jump') return;
      setMarketVisited(true);
      setMenuTab('market');
      var scrollContainer = document.querySelector('[data-scroll-container]');
      if (scrollContainer) scrollContainer.scrollTop = 0;
      var frame = document.querySelector('.market-baseline-frame');
      if (frame && frame.contentWindow) frame.contentWindow.postMessage(event.data, '*');
    }
    window.addEventListener('message', forwardMarketJump);
    return function () { window.removeEventListener('message', forwardMarketJump); };
  }, [startOnMarket]);
  var [showAddOnsOverlay, setShowAddOnsOverlay] = React.useState(false);
  var [hasSeenAddOnsOverlay, setHasSeenAddOnsOverlay] = React.useState(false);
  var [showAddOnsSavedNotification, setShowAddOnsSavedNotification] = React.useState(false);
  var [showVariant5Confirmation, setShowVariant5Confirmation] = React.useState(false);
  var [showOrderSavedNotification, setShowOrderSavedNotification] = React.useState(false);
  var [orderSavedVersion, setOrderSavedVersion] = React.useState(0);
  var [showAutoSaveAtBottom, setShowAutoSaveAtBottom] = React.useState(false);
  var [showAutoSaveInline, setShowAutoSaveInline] = React.useState(false);
  var [showFewerMealsDialog, setShowFewerMealsDialog] = React.useState(false);
  var [showNavFewerMealsDialog, setShowNavFewerMealsDialog] = React.useState(false);
  var [showOneMealDialog, setShowOneMealDialog] = React.useState(false);
  var [pendingNavDestination, setPendingNavDestination] = React.useState(null);
  var [hasConfirmedOrder, setHasConfirmedOrder] = React.useState(false);
  var [isOrderSkipped, setIsOrderSkipped] = React.useState(false);
  var [variant3ShowUpsell, setVariant3ShowUpsell] = React.useState(false);
  var [showFoodProfileDrawer, setShowFoodProfileDrawer] = React.useState(false);

  // Auto-hide order saved notification after 3 seconds
  React.useEffect(function () {
    if (showOrderSavedNotification) {
      var timer = setTimeout(function () {
        setShowOrderSavedNotification(false);
      }, 3000);
      return function () {
        clearTimeout(timer);
      };
    }
  }, [showOrderSavedNotification, orderSavedVersion]);
  function notifyOrderSaved() {
    setOrderSavedVersion(function (version) { return version + 1; });
    setShowOrderSavedNotification(true);
  }

  // Auto-hide bottom auto-save notification after 3 seconds
  React.useEffect(function () {
    if (showAutoSaveAtBottom) {
      var timer = setTimeout(function () {
        setShowAutoSaveAtBottom(false);
      }, 3000);
      return function () {
        clearTimeout(timer);
      };
    }
  }, [showAutoSaveAtBottom]);

  // For scrolling state: show auto-save first, then after delay show "select 1 more"
  React.useEffect(function () {
    if (showAutoSaveInline) {
      var timer = setTimeout(function () {
        setShowAutoSaveInline(false);
      }, 2000);
      return function () {
        clearTimeout(timer);
      };
    }
  }, [showAutoSaveInline]);
  var cartStore = useCartContext();
  var cart = cartStore.items;

  React.useEffect(function () {
    if (onWeekChange) onWeekChange(weekIndex, {
      cart: cartStore.items,
      hasUserEdited: hasUserEdited,
      slotOrder: slotOrder
    });
  }, [cartStore.items, hasUserEdited, slotOrder]);

  var [slotOrder, setSlotOrder] = React.useState(savedWeek && savedWeek.slotOrder || null); // card order (object keys reorder numeric ids)


  // Auto-show add-ons overlay after 1 second when in cart for variant 3 when CTA clicked
  React.useEffect(function () {
    if (step === 'cart' && false && variant3ShowUpsell) {
      var timer = setTimeout(function () {
        setShowAddOnsOverlay(true);
      }, 1000);
      return function () {
        clearTimeout(timer);
      };
    } else if (step !== 'menu') {
      // Don't auto-hide when on menu (for variants 1/1A flow)
      setShowAddOnsOverlay(false);
    }
  }, [step, "ii", variant3ShowUpsell, cartStore.totalMeals]);
  var addToCart = cartStore.addMeal;
  var removeFromCart = function (id) {
    setHasUserEdited(true);
    var currentTotal = cartStore.totalMeals;
    if (String(id) === '2' && (cart[String(id)] || 0) > 0) {
      ControlState.removeLastChoice();
      notifyOrderSaved();
    }
    cartStore.removeMeal(id);
    // Variant 5: when going from 3 to 2 items, show auto-save notification
  };
  var totals = cartStore.getTotals(MEAL_DATA_REGISTRY.flat()) || {};
  var grandTotal = totals.grandTotal || 0;
  var handleAddMeal = function (meal) {
    var mealObj = typeof meal === 'object' ? meal : null;
    var mealId = mealObj ? String(mealObj.id) : String(meal);
    var currentQty = cart[mealId] || 0;
    setHasUserEdited(true);
    var hasThreeOrMore = cartStore.totalMeals >= 3;
    cartStore.addMeal(mealId);
    if (hasThreeOrMore) {
      setTimeout(function () {
        notifyOrderSaved();
      }, 300);
    }
  };
  var getContentConfig = function (cat) {
    switch (cat) {
      case 'For You':
        return {
          showFamilyFavourites: true,
          showTopRated: true,
          showNewMeals: true,
          showYourFavourites: true,
          showHealthConscious: true,
          showSpecialties: true,
          showKidFriendly: true,
          showTallCardGrid: true
        };
      case 'All Meals':
        return {
          showTallCardGrid: true
        };
      case 'Market':
        return {
          showMarketContent: true
        };
      default:
        return {};
    }
  };
  var goTo = function (nextStep) {
    if (nextStep === 'add-ons') return;
    setHistory(function (h) {
      return h.concat(step);
    });
    setStep(nextStep);
  };
  var goBack = function () {
    if (cartFromAddons) { window.location.href = 'addons/index.html'; return; }
    setHistory(function (h) {
      var prev = h[h.length - 1];
      setStep(prev || 'menu');
      return h.slice(0, -1);
    });
  };
  var handleNavClick = function (label) {
    // Intercept navigation when on menu with 0 or 1 items
    if (currentPage === 'menu' && cartStore.totalMeals <= 1 && label !== 'Menu') {
      setPendingNavDestination(label);
      (function () {})();
      return;
    }

    // Intercept navigation when on menu with 2 items (below plan)
    if (currentPage === 'menu' && cartStore.totalMeals === 2 && label !== 'Menu') {
      setPendingNavDestination(label);
      setShowNavFewerMealsDialog(true);
      return;
    }
    if (label === 'Home') {
      setStep('menu');
      setHistory([]);
      setCurrentPage('home');
      setSeenAddOns(false);
    } else if (label === 'Menu') {
      setStep('menu');
      setHistory([]);
      setCurrentPage('menu');
      setSeenAddOns(false);
    } else if (label === 'HelloFriends') {
      setStep('menu');
      setHistory([]);
      setCurrentPage('hellofriends');
      setSeenAddOns(false);
    } else if (label === 'Cookbook') {
      setStep('menu');
      setHistory([]);
      setCurrentPage('cookbook');
      setSeenAddOns(false);
    } else if (label === 'Profile') {
      setStep('menu');
      setHistory([]);
      setCurrentPage('profile');
      setSeenAddOns(false);
    }
  };
  var heroMeal = mealsData[0];
  var cutoffDate = 'Wed 12pm';
  var deliveryDate = 'Saturday';
  var renderVariantHeader = function () {
    // All variants use the same header (none - handled by MenuCategoriesTabs)
    return null;
  };
  var renderVariantGuidance = function () {
    // All variants use the same guidance (none - handled by BaselineFloatingActions)
    return null;
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null /*#__PURE__*/, /*#__PURE__*/React.createElement("div", {
    className: "phone-bezel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "phone-notch"
  }), /*#__PURE__*/React.createElement("div", {
    className: "phone-frame"
  }, step === 'menu' && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: '100%'
    }
  }, currentPage === 'home' ? /*#__PURE__*/React.createElement(HomePage, {
    onNavigateToMenu: function () {
      setCurrentPage('menu');
    },
    onSkipOrder: function () {
      setIsOrderSkipped(true);
    },
    onUnskipOrder: function () {
      setIsOrderSkipped(false);
    },
    isOrderSkipped: isOrderSkipped
  }) : currentPage === 'profile' ? /*#__PURE__*/React.createElement(ProfilePage, {
    onOpenFoodProfile: function () {
      setCurrentPage('food-profile');
    },
    onOpenPlanSettings: function () {
      setCurrentPage('plan-settings');
    }
  }) : currentPage === 'food-profile' ? /*#__PURE__*/React.createElement(FoodProfilePage, {
    onBack: function () {
      setCurrentPage('profile');
    }
  }) : currentPage === 'plan-settings' ? /*#__PURE__*/React.createElement(PlanSettingsPage, {
    onBack: function () {
      setCurrentPage('profile');
    }
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(StatusBar, null)), /*#__PURE__*/React.createElement("div", {
    "data-scroll-container": true,
    style: {
      flex: 1,
      overflowY: 'auto',
      paddingBottom: '160px'
    },
    onScroll: function (e) {
      var scrollTop = e.target.scrollTop;
      var delta = scrollTop - lastScrollTop.current;

      // Detect scroll direction
      if (delta > 5) {
        setScrollDirection('down');
      } else if (delta < -5) {
        setScrollDirection('up');
      }
      lastScrollTop.current = scrollTop;
      setIsScrolling(true);

      // Clear existing timeout
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }

      // Track if YourMealsSwimlane is visible (roughly 350px height)
      setYourMealsVisible(scrollTop < 300);

      // Set scrolling to false after scroll stops
      scrollTimeout.current = setTimeout(function () {
        setIsScrolling(false);
      }, 150);
    }
  }, /*#__PURE__*/
  /* The meal selection scrolls above the sticky menu tabs and filters. */
  React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(WeekNavigation, {
    selectedIndex: weekIndex,
    onSelect: onSelectWeek
  }), menuTab === 'menu' && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(YourMealsSwimlane1A, {
    addonCount: addonCount,
    cart: cart,
    onAdd: handleAddMeal,
    onRemove: removeFromCart,
    onClear: function () {
      cartStore.clearCart();
    },
    onRemix: function () {
      cartStore.clearCart();
      var allMeals = MEAL_DATA_REGISTRY.flat();
      var shuffled = allMeals.sort(function () {
        return 0.5 - Math.random();
      });
      shuffled.slice(0, 3).forEach(function (meal) {
        cartStore.addMeal(meal);
      });
    },
    onCardClick: function (meal) {
      setShowPdp(meal);
    },
    onCartClick: function () {
      goTo('cart');
    },
    onContinue: function () {
      if (cartStore.totalMeals <= 1) {
        (function () {})();
      } else {
        if (cartStore.totalMeals === 1) {
          (function () {})();
        } else if (cartStore.totalMeals === 2) {
          (function () {})();
        } else {
          setSeenAddOns(true);
          goTo('add-ons');
        }
      }
    },
    onFoodProfileClick: function () {
      setShowFoodProfileDrawer(true);
    },
    onEmptySlotClick: function () {
      var scrollContainer = document.querySelector('[data-scroll-container]');
      if (scrollContainer) scrollContainer.scrollTo({
        top: 500,
        behavior: 'smooth'
      });
    },
    totalMeals: cartStore.totalMeals,
    planSize: cartStore.planSize,
    hasUserEdited: hasUserEdited,
    disableWhenOne: true,
    isSkipped: isOrderSkipped,
    onUnskip: function () {
      setIsOrderSkipped(false);
    },
    slotOrder: slotOrder,
    editBy: PROTOTYPE_WEEKS[weekIndex].editBy,
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: '#FAF8F3'
    }
  }, /*#__PURE__*/React.createElement("div", {
    ref: tabsRef,
    role: 'tablist',
    'aria-label': 'Menu sections',
    className: 'menu-market-tabs',
    onKeyDown: function (event) {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      var next = menuTab === 'menu' ? 'market' : 'menu';
      selectMenuTab(next);
      event.currentTarget.querySelector('[data-tab="' + next + '"]').focus();
    }
  }, [{ id: 'menu', label: "This Week's Menu" }, { id: 'market', label: 'HelloFresh Market' }].map(function (tab) {
    return /*#__PURE__*/React.createElement('button', {
      key: tab.id,
      type: 'button',
      role: 'tab',
      'data-mg-live': true,
      id: 'tab-' + tab.id,
      'data-tab': tab.id,
      'aria-selected': menuTab === tab.id,
      'aria-controls': 'panel-' + tab.id,
      tabIndex: menuTab === tab.id ? 0 : -1,
      onClick: function () {
        selectMenuTab(tab.id);
      }
  }, tab.label);
  })), menuTab === 'menu' && /*#__PURE__*/React.createElement(FiltersRow, { onSearch: function () { openMarket('search'); } })), /*#__PURE__*/React.createElement('div', {
    role: 'tabpanel', id: 'panel-market', 'aria-labelledby': 'tab-market', hidden: menuTab !== 'market'
  }, marketVisited && /*#__PURE__*/React.createElement('iframe', {
    title: 'HelloFresh Market',
    className: 'market-baseline-frame',
    src: isMarketPage ? '../../hellofresh-market/market-screen/index.html?marketWidgets=1' + (isMarketQ1 ? '&variant=q1' : '') : '../../merch-premium-widgets-for-add-ons/screen/index.html?marketWidgets=1'
  })), /*#__PURE__*/React.createElement('div', {
    role: 'tabpanel', id: 'panel-menu', 'aria-labelledby': 'tab-menu', hidden: menuTab !== 'menu'
  }, getContentConfig(activeCategory).showFamilyFavourites && /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 8
    }
  }, /*#__PURE__*/React.createElement(BenefitsWidget, null), false && showQ4Banner && /*#__PURE__*/React.createElement(Q4MakeItAMealBanner, {
    nextBannerGap: 16,
    products: q4DinnerProducts,
    meal: q4DinnerMeal,
    onBrowse: function () { setShowQ4Browse(true); },
    onOpenProduct: function (p) { setShowPdp(p); },
    onOpenMeal: function () { setShowPdp(q4DinnerMeal); }
  }), /*#__PURE__*/React.createElement(MakeItAMealBanner, {
    theme: pantryTheme,
    addons: addons, onChangeAddon: changeAddon,
    ctaVariant: ctaVariant,
    // upselling-q4 copy: "Round out dinner", Figma Upselling-Q4-2026 node
    // 4622-98569. Replaces the flat banner PNG. Components in
    // design-system/components/make-it-a-meal-banner.js, data in data/make-it-a-meal-banner.js.
    products: pantryTheme.products,
    meal: roundOutDinnerMeal,
    onOpenCategory: function (category) { savePantryScroll(); setMarketMode('banner'); setOpenCategory(category); goTo('pantry-category'); },
    onBrowse: function () {
      if (ctaVariant === 'show-all') { openMarket('banner'); }
      else setShowRoundOutDinner(true);
    },
    onOpenProduct: function (p) {
      setShowPdp(p);
    },
    onOpenMeal: function () {
      setShowPdp(roundOutDinnerMeal);
    }
  }), /*#__PURE__*/React.createElement(Swimlane, _extends({}, SWIMLANE_CONFIGS.familyFavourites, {
    cart: cart,
    onAdd: isOrderSkipped ? undefined : handleAddMeal,
    onRemove: removeFromCart,
    onCardClick: function (meal) {
      setShowPdp(meal);
    }
  }))), getContentConfig(activeCategory).showTopRated && /*#__PURE__*/React.createElement(Swimlane, _extends({}, SWIMLANE_CONFIGS.topRated, {
    cart: cart,
    onAdd: isOrderSkipped ? undefined : handleAddMeal,
    onRemove: removeFromCart,
    onCardClick: function (meal) {
      setShowPdp(meal);
    }
  })), getContentConfig(activeCategory).showNewMeals && /*#__PURE__*/React.createElement(Swimlane, _extends({}, SWIMLANE_CONFIGS.newMeals, {
    cart: cart,
    onAdd: isOrderSkipped ? undefined : handleAddMeal,
    onRemove: removeFromCart,
    onCardClick: function (meal) {
      setShowPdp(meal);
    }
  })), getContentConfig(activeCategory).showTallCardGrid && /*#__PURE__*/React.createElement(TallCardGrid, {
    title: "All meals",
    meals: mealsData,
    cart: cart,
    onAdd: isOrderSkipped ? undefined : handleAddMeal,
    onRemove: removeFromCart,
    onCardClick: function (meal) {
      setShowPdp(meal);
    }
  }))))), currentPage !== 'food-profile' && currentPage !== 'plan-settings' && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 20,
      opacity: scrollDirection === 'up' || !isScrolling ? 1 : 0,
      transform: scrollDirection === 'up' || !isScrolling ? 'translateY(0)' : 'translateY(20px)',
      transition: 'opacity 0.25s ease, transform 0.25s ease',
      pointerEvents: scrollDirection === 'up' || !isScrolling ? 'auto' : 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-around',
      alignItems: 'center',
      height: 83,
      paddingTop: 8,
      paddingBottom: 16,
      background: 'var(--color-bottom-nav-bg)',
      borderTop: '1px solid rgba(0,0,0,0.06)'
    }
  }, [{
    icon: 'homeStore',
    label: 'Home',
    page: 'home'
  }, {
    icon: 'menuStore',
    label: 'Menu',
    page: 'menu'
  }, {
    icon: 'helloFriends',
    label: 'HelloFriends',
    page: 'hellofriends'
  }, {
    icon: 'bookmarkOutline',
    label: 'Cookbook',
    page: 'cookbook'
  }, {
    icon: 'settings',
    label: 'Profile',
    page: 'profile'
  }].map(function (item) {
    var isActive = item.page === currentPage;
    return /*#__PURE__*/React.createElement("div", {
      key: item.label,
      onClick: function () {
        !isActive && handleNavClick(item.label);
      },
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4px 0',
        gap: 2,
        cursor: isActive ? 'default' : 'pointer',
        flex: 1
      }
    }, Icons[item.icon](24, isActive ? 'var(--color-bottom-nav-fg-selected-store)' : 'var(--color-bottom-nav-fg-unselected-store)'), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        fontWeight: isActive ? 'var(--fw-semibold)' : 'var(--fw-medium)',
        color: isActive ? 'var(--color-bottom-nav-fg-selected-store)' : 'var(--color-bottom-nav-fg-unselected-store)',
        textAlign: 'center'
      }
    }, item.label));
  }))), currentPage === 'menu' && renderVariantGuidance(), currentPage === 'menu' && false && /*#__PURE__*/React.createElement(MealSelectionGuidance, {
    totalItems: cartStore.totalMeals,
    planSize: cartStore.planSize,
    pricePerServing: 11.82,
    discountPrice: 9.59,
    onCartClick: function () {
      goTo('cart');
    },
    onContinue: function () {
      goTo('add-ons');
    },
    isHidden: isScrolling && scrollDirection !== 'up',
    buttonText: "Continue"
  }), currentPage === 'menu' && false && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(CartOnlyFloatingActions, {
    totalMeals: cartStore.totalMeals,
    onCartClick: function () {
      goTo('cart');
    },
    isVisible: (!isScrolling || scrollDirection === 'up') && !yourMealsVisible,
    isSkipped: isOrderSkipped,
    onUnskip: function () {
      setIsOrderSkipped(false);
    }
  }), /*#__PURE__*/React.createElement(Variant5Notification, {
    totalMeals: cartStore.totalMeals,
    planSize: cartStore.planSize,
    isVisible: (!isScrolling || scrollDirection === 'up') && !yourMealsVisible || showOrderSavedNotification || showAutoSaveInline,
    showOrderSaved: showOrderSavedNotification,
    showAutoSaveInline: showAutoSaveInline
  }), showAutoSaveAtBottom && yourMealsVisible && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 90,
      left: 0,
      right: 0,
      zIndex: 100,
      display: 'flex',
      justifyContent: 'center',
      animation: 'slideInFromRight 0.3s ease-out'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#cbf5e7',
      color: '#232323',
      padding: '10px 14px',
      borderRadius: 8,
      fontSize: '13px',
      fontWeight: 700,
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      whiteSpace: 'nowrap'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "12",
    fill: "#067A46"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 12.5L10.5 16L17 9",
    stroke: "white",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })), "Order saved"))), currentPage === 'menu' && /*#__PURE__*/React.createElement(React.Fragment, null, showOrderSavedNotification && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: ((!isScrolling || scrollDirection === 'up') && !yourMealsVisible) ? 168 : 80,
      left: 16,
      right: 16,
      opacity: 1,
      transform: 'translateY(0)',
      animation: 'swapToastIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) both',
      transition: 'opacity 0.25s ease, transform 0.25s ease',
      pointerEvents: 'none',
      zIndex: 99
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#cbf5e7',
      color: '#232323',
      padding: '12px 16px',
      borderRadius: 12,
      fontSize: '13px',
      fontWeight: 700,
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "none",
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "12",
    fill: "#067A46"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 12.5L10.5 16L17 9",
    stroke: "white",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })), "Order saved")), /*#__PURE__*/React.createElement(Variant1AFloatingActions, {
    addonCount: addonCount,
    totalMeals: cartStore.totalMeals,
    planSize: cartStore.planSize,
    onCartClick: function () {
      // Experiment 1: cart button always goes to cart (no modal)

      goTo('cart');
    },
    onContinue: function () {
      // Experiment 1: CTA shows modal when 0 or 1 items
      if (cartStore.totalMeals <= 1) {
        (function () {})();
      } else {
        if (cartStore.totalMeals <= 1) {
          (function () {})();
        } else if (cartStore.totalMeals === 2) {
          (function () {})();
        } else {
          setSeenAddOns(true);
          goTo('add-ons');
        }
      }
    },
    isVisible: (!isScrolling || scrollDirection === 'up') && !yourMealsVisible,
    isSkipped: isOrderSkipped,
    onUnskip: function () {
      setIsOrderSkipped(false);
    },
    hasUserEdited: hasUserEdited
  })), currentPage === 'menu' && false && /*#__PURE__*/React.createElement(React.Fragment, null, showOrderSavedNotification && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 147,
      right: 16,
      opacity: !yourMealsVisible && (scrollDirection === 'up' || !isScrolling) ? 1 : 0,
      transform: !yourMealsVisible && (scrollDirection === 'up' || !isScrolling) ? 'translateY(0)' : 'translateY(20px)',
      transition: 'opacity 0.25s ease, transform 0.25s ease',
      pointerEvents: 'none',
      zIndex: 99
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--color-page-bg)',
      color: 'black',
      padding: '10px 14px',
      borderRadius: 999,
      fontSize: '13px',
      fontWeight: 400,
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      whiteSpace: 'nowrap',
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "12",
    fill: "#067A46"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 12.5L10.5 16L17 9",
    stroke: "white",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })), "Order saved")), !showOrderSavedNotification && (cartStore.totalMeals === 1 || cartStore.totalMeals === 2) && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 147,
      right: 16,
      opacity: !yourMealsVisible && (scrollDirection === 'up' || !isScrolling) ? 1 : 0,
      transform: !yourMealsVisible && (scrollDirection === 'up' || !isScrolling) ? 'translateY(0)' : 'translateY(20px)',
      transition: 'opacity 0.25s ease, transform 0.25s ease',
      pointerEvents: 'none',
      zIndex: 99
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--color-page-bg)',
      color: 'black',
      padding: '10px 14px',
      borderRadius: 999,
      fontSize: '13px',
      fontWeight: 400,
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      whiteSpace: 'nowrap'
    }
  }, cartStore.totalMeals === 2 ? 'Choose 1 more to reach your plan size' : 'Choose 1 more to meet the minimum order size')), /*#__PURE__*/React.createElement(Variant3FloatingActions, {
    totalMeals: cartStore.totalMeals,
    onCartClick: function () {
      setVariant3ShowUpsell(false);
      goTo('cart');
    },
    onContinue: function () {
      if (cartStore.totalMeals === 2) {
        (function () {})();
      } else {
        setVariant3ShowUpsell(true);
        goTo('cart');
      }
    },
    isVisible: !yourMealsVisible && (scrollDirection === 'up' || !isScrolling),
    disableWhenOne: true,
    isSkipped: isOrderSkipped,
    onUnskip: function () {
      setIsOrderSkipped(false);
    }
  })), showCustomize && /*#__PURE__*/React.createElement(CustomizationDrawer, {
    meal: showCustomize,
    isOpen: true,
    onClose: function () {
      setShowCustomize(null);
    },
    onAdd: function () {
      cartStore.addMeal(String(showCustomize.id));
      setShowCustomize(null);
    }
  }), showQ4Browse && /*#__PURE__*/React.createElement(Q4MakeItAMealPage, {
    products: q4DinnerProducts,
    onClose: function () { setShowQ4Browse(false); },
    onOpenProduct: function (p) { setShowPdp(p); }
  }), showRoundOutDinner && /*#__PURE__*/React.createElement(MakeItAMealPage, {
    theme: pantryTheme,
    addons: addons, onChangeAddon: changeAddon,
    onViewCart: function () { goTo('cart'); },
    // upselling-q4 copy: zIndex 1000, under the PDP's 1500, so a product opened
    // from here stacks on top and its back returns to this page.
    products: pantryTheme.products,
    onClose: function () {
      setShowRoundOutDinner(false);
    },
    onOpenProduct: function (p) {
      setShowPdp(p);
    }
  }), showPdp && /*#__PURE__*/React.createElement(ProductDetailsDrawer, {
    meal: showPdp,
    isOpen: true,
    onClose: function () {
      setShowPdp(null);
    },
    // upselling-q4 copy: the Round out dinner meal is already in the box.
    quantity: showPdp.inBox ? 1 : showPdp.pantryProduct ? (addons[showPdp.id] ? addons[showPdp.id].quantity : 0) : cart[String(showPdp.id)] || 0,
    onAddToBox: function (meal) {
      if (meal.pantryProduct) changeAddon(meal, 1); else handleAddMeal(meal);
    },
    onRemoveFromBox: function (meal) {
      if (meal.pantryProduct) changeAddon(meal, -1); else removeFromCart(String(meal.id));
    }
  }), /*#__PURE__*/React.createElement(Variant5ConfirmationDrawer, {
    isOpen: showVariant5Confirmation,
    onClose: function () {
      setShowVariant5Confirmation(false);
      setHasConfirmedOrder(true);
    },
    onNextWeek: function () {
      setShowVariant5Confirmation(false);
      setHasConfirmedOrder(true);
    },
    deliveryDate: "Sat, Nov 2",
    cutoffDate: "Wed, Oct 30"
  }), /*#__PURE__*/React.createElement(FewerMealsDialog, {
    isOpen: showFewerMealsDialog,
    onClose: function () {
      setShowFewerMealsDialog(false);
    },
    onKeepTwo: function () {
      setShowFewerMealsDialog(false);
      goTo('cart');
    },
    onAddMore: function () {
      setShowFewerMealsDialog(false);
    }
  }), /*#__PURE__*/React.createElement(FewerMealsDialog, {
    isOpen: showNavFewerMealsDialog,
    onClose: function () {
      setShowNavFewerMealsDialog(false);
      setPendingNavDestination(null);
    },
    onKeepTwo: function () {
      setShowNavFewerMealsDialog(false);
      var dest = pendingNavDestination;
      setPendingNavDestination(null);
      if (dest === 'Home') {
        setStep('menu');
        setHistory([]);
        setCurrentPage('home');
        setSeenAddOns(false);
      } else if (dest === 'HelloFriends') {
        setStep('menu');
        setHistory([]);
        setCurrentPage('hellofriends');
        setSeenAddOns(false);
      } else if (dest === 'Cookbook') {
        setStep('menu');
        setHistory([]);
        setCurrentPage('cookbook');
        setSeenAddOns(false);
      } else if (dest === 'Profile') {
        setStep('menu');
        setHistory([]);
        setCurrentPage('profile');
        setSeenAddOns(false);
      }
    },
    onAddMore: function () {
      setShowNavFewerMealsDialog(false);
      setPendingNavDestination(null);
    }
  }), /*#__PURE__*/React.createElement(OneMealDialog, {
    isOpen: showOneMealDialog,
    onClose: function () {
      setShowOneMealDialog(false);
      setPendingNavDestination(null);
    },
    onSelectMore: function () {
      setShowOneMealDialog(false);
      setPendingNavDestination(null);
    },
    onDiscard: function () {
      setShowOneMealDialog(false);
      var dest = pendingNavDestination;
      setPendingNavDestination(null);
      cartStore.clearCart();
      if (dest === 'Home') {
        setStep('menu');
        setHistory([]);
        setCurrentPage('home');
        setSeenAddOns(false);
      } else if (dest === 'HelloFriends') {
        setStep('menu');
        setHistory([]);
        setCurrentPage('hellofriends');
        setSeenAddOns(false);
      } else if (dest === 'Cookbook') {
        setStep('menu');
        setHistory([]);
        setCurrentPage('cookbook');
        setSeenAddOns(false);
      } else if (dest === 'Profile') {
        setStep('menu');
        setHistory([]);
        setCurrentPage('profile');
        setSeenAddOns(false);
      }
    },
    mealsNeeded: 2 - cartStore.totalMeals
  }), /*#__PURE__*/React.createElement(FoodProfileDrawer, {
    isOpen: showFoodProfileDrawer,
    onClose: function () {
      setShowFoodProfileDrawer(false);
    }
  }), showAddOnsOverlay && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 1100
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: function () {
      setShowAddOnsOverlay(false);
      setShowVariant5Confirmation(true);
    },
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(0,0,0,0.4)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: '90%',
      background: 'var(--color-page-bg)',
      borderRadius: '16px 16px 0 0',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      padding: '12px 0 4px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 4,
      background: '#c1c1c1',
      borderRadius: 999
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 16px 12px',
      borderBottom: '1px solid #E5E0D5',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '18px',
      fontWeight: 700,
      fontFamily: 'var(--font-headline)'
    }
  }, "Shop Add-ons"), /*#__PURE__*/React.createElement("button", {
    onClick: function () {
      setShowAddOnsOverlay(false);
      setShowVariant5Confirmation(true);
    },
    style: {
      background: 'none',
      border: 'none',
      fontSize: '24px',
      cursor: 'pointer',
      padding: '4px'
    }
  }, "\xD7")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto'
    }
  }, /*#__PURE__*/React.createElement(MarketContent, {
    cart: cart,
    onAdd: function (item) {
      addToCart(item);
      setShowAddOnsSavedNotification(true);
      setTimeout(function () {
        setShowAddOnsSavedNotification(false);
      }, 3000);
    },
    onRemove: removeFromCart,
    onCardClick: function () {},
    layout: "grid",
    activeMarketCategory: "Top Hits",
    setActiveMarketCategory: function () {}
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px',
      marginBottom: showAddOnsSavedNotification ? 8 : 0,
      maxHeight: showAddOnsSavedNotification ? 50 : 0,
      opacity: showAddOnsSavedNotification ? 1 : 0,
      overflow: 'hidden',
      transition: 'all 0.3s ease'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '12px 16px',
      background: '#cbf5e7',
      borderRadius: 12,
      fontSize: '13px',
      fontWeight: 700,
      color: '#232323'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "none",
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "12",
    fill: "#067A46"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 12.5L10.5 16L17 9",
    stroke: "white",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })), "Your order was saved.")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 16px 24px',
      borderTop: '1px solid #E5E0D5',
      background: '#EFE9DE',
      display: 'flex',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function () {
      setShowAddOnsOverlay(false);
      setHasSeenAddOnsOverlay(true);
      goTo('cart');
    },
    style: {
      flex: '1 1 0',
      width: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      padding: '12px 16px',
      background: 'transparent',
      color: 'black',
      border: '1.5px solid black',
      borderRadius: 8,
      fontSize: '16px',
      fontWeight: 600,
      fontFamily: 'var(--font-body)',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center'
    }
  }, Icons.cart(20, 'black'), cartStore.totalMeals > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: -6,
      right: -10,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: 16,
      height: 16,
      padding: '0 4px',
      background: '#96DC14',
      color: 'black',
      borderRadius: 999,
      fontFamily: 'var(--font-body)',
      fontSize: 10,
      fontWeight: 700
    }
  }, cartStore.totalMeals)), /*#__PURE__*/React.createElement("span", null, "View Cart")), /*#__PURE__*/React.createElement("button", {
    onClick: function () {
      setShowAddOnsOverlay(false);
      setShowVariant5Confirmation(true);
    },
    style: {
      flex: '1 1 0',
      width: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '12px 16px',
      background: 'black',
      color: 'white',
      border: 'none',
      borderRadius: 8,
      fontSize: '16px',
      fontWeight: 600,
      fontFamily: 'var(--font-body)',
      cursor: 'pointer'
    }
  }, "All Done"))))), step === 'pantry-category' && /*#__PURE__*/React.createElement("div", {
    'data-pantry-category': true,
    style: { height: '100%', display: 'flex', flexDirection: 'column', background: '#FAF8F3' }
  }, /*#__PURE__*/React.createElement(StatusBar, null), /*#__PURE__*/React.createElement("div", {
    style: { display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: '#FAF8F3' }
  }, /*#__PURE__*/React.createElement("button", {
    type: 'button', onClick: goBack, 'aria-label': 'Back to store',
    style: { display: 'flex', alignItems: 'center', justifyContent: 'center', border: 0, padding: 4, background: 'transparent', cursor: 'pointer' }
  }, Icons.arrowLeft(24, '#232323')), /*#__PURE__*/React.createElement("h1", {
    style: { margin: 0, fontFamily: 'var(--font-headline)', fontSize: 20, color: '#232323' }
  }, 'HelloFresh Market'), /*#__PURE__*/React.createElement('button', {
    type: 'button', onClick: function () { goTo('cart'); }, 'aria-label': 'View cart',
    style: { marginLeft: 'auto', border: 0, background: 'transparent', cursor: 'pointer', fontWeight: 700 }
  }, 'Cart ', cartStore.totalMeals + addonCount)), /*#__PURE__*/React.createElement(WeekNavigation, {
    selectedIndex: weekIndex, onSelect: onSelectWeek
  }), /*#__PURE__*/React.createElement('div', {
    className: 'menu-market-tabs', role: 'tablist', 'aria-label': 'Menu sections'
  }, /*#__PURE__*/React.createElement('button', {
    type: 'button', role: 'tab', 'aria-selected': false,
    onClick: function () { pantryReturnScroll.current = null; setOpenCategory(null); setMenuTab('menu'); window.__rodAutoscrolled = true; goBack(); }
  }, "This Week's Menu"), /*#__PURE__*/React.createElement('button', {
    type: 'button', role: 'tab', 'aria-selected': true
  }, 'HelloFresh Market')), /*#__PURE__*/React.createElement("iframe", {
    title: openCategory ? openCategory + ' add-ons' : 'HelloFresh Market',
    'data-pantry-frame': true,
    src: 'pantry-market/index.html?marketWidgets=1&pantryMarket=1' + (marketMode !== 'banner' ? '&categories=grocery' : '') + (marketMode === 'search' ? '&search=1' : '') + (openCategory ? '&readonlyCategory=' + encodeURIComponent(openCategory) : ''),
    style: { flex: 1, width: '100%', minHeight: 0, border: 0 }
  })), step === 'cart' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ControlCart, {
    isOpen: true,
    onClose: goBack,
    onAllDone: function () {
      // Experiment 1: depends on whether user has seen add-ons
      if (seenAddOns) {
        // Already seen add-ons, show confirmation drawer
        setStep('menu');
        setHistory([]);
        setShowVariant5Confirmation(true);
      } else {
        // First time from cart, go to add-ons
        setSeenAddOns(true);
        goTo('add-ons');
      }
    },
    ctaLabel: seenAddOns ? 'Done' : 'Continue',
    cart: cart,
    addons: addons, onChangeAddon: changeAddon,
    mealsData: MEAL_DATA_REGISTRY.flat(),
    onRemove: removeFromCart,
    onAdd: addToCart,
    totals: totals,
    planSize: cartStore.planSize,
    showAddMorePrompt: cartStore.totalMeals <= 1,
    hideNudgeButton: true,
    onAddMoreClick: function () {
      goBack();
    }
  })), step === 'add-ons' && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement(MarketNestedPage, {
    isOpen: true,
    onClose: goBack,
    cart: cart,
    onAdd: addToCart,
    onRemove: removeFromCart,
    onCartClick: function () {
      setSeenAddOns(true);
      goTo('cart');
    },
    totalItems: cartStore.totalMeals
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 90,
      left: 0,
      right: 0,
      zIndex: 1100,
      background: '#EFE9DE',
      padding: '12px 16px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function () {
      setSeenAddOns(true);
      goTo('cart');
    },
    style: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      background: 'transparent',
      border: '1.5px solid #232323',
      borderRadius: 8,
      padding: '10px 24px',
      cursor: 'pointer',
      fontFamily: 'var(--font-body)',
      fontSize: '16px',
      fontWeight: 600,
      color: '#232323'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "9",
    cy: "21",
    r: "1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "20",
    cy: "21",
    r: "1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: -8,
      right: -12,
      background: '#96DC14',
      color: 'black',
      fontSize: '11px',
      fontWeight: 700,
      borderRadius: '50%',
      width: 18,
      height: 18,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, cartStore.totalMeals)), /*#__PURE__*/React.createElement("span", null, "Review Order"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 1100
    }
  }, /*#__PURE__*/React.createElement(BottomNavigation, {
    onNavClick: handleNavClick,
    activePage: "menu",
    isHidden: false
  }))), step === 'confirmed' && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement(StatusBar, null), /*#__PURE__*/React.createElement(WeekNavigation, {
    selectedIndex: weekIndex,
    onSelect: onSelectWeek
  }), renderVariantHeader(), /*#__PURE__*/React.createElement(CategoriesRow, {
    activeCategory: activeCategory,
    setActiveCategory: setActiveCategory
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      paddingBottom: '80px'
    }
  }, /*#__PURE__*/React.createElement(YourMealsSwimlane, {
    cart: cart,
    onAdd: handleAddMeal,
    onRemove: removeFromCart,
    onCardClick: function (meal) {
      setShowPdp(meal);
    }
  }))), /*#__PURE__*/React.createElement(OrderConfirmDrawer, {
    isOpen: true,
    onClose: function () {
      setStep('menu');
      setCurrentPage('menu');
    },
    onBrowseNextWeek: function () {
      setStep('menu');
      setCurrentPage('menu');
    },
    onGoHome: function () {
      setStep('menu');
      setCurrentPage('home');
    },
    deliveryDate: USER_ORDER_CONTEXT.deliveryDate,
    cutoffDate: USER_ORDER_CONTEXT.cutoffDate
  })))));
}
// Every week starts from the same three meals and keeps its own changes
function PrototypeRoot() {
  var [weekIndex, setWeekIndex] = React.useState(0);
  var weekData = React.useRef({});
  var saved = weekData.current[weekIndex];
  return /*#__PURE__*/React.createElement(CartProvider, {
    key: weekIndex,
    initialCart: saved && saved.cart || {
      'ym-1': 1,
      'ym-2': 1,
      'ym-3': 1
    },
    planSize: 3,
    people: 2,
    pricePerServing: 9.99
  }, /*#__PURE__*/React.createElement(App, {
    weekIndex: weekIndex,
    savedWeek: saved,
    onWeekChange: function (idx, data) {
      weekData.current[idx] = data;
    },
    onSelectWeek: function () {}
  }));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(ErrorBoundary, null, /*#__PURE__*/React.createElement(PrototypeRoot, null)));
