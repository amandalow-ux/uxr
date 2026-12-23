var {
  useState,
  useEffect,
  useRef
} = React;

// ========== BENEFITS WIDGET ==========
function BenefitsWidget() {
  const drag = useDragScroll();
  const benefitsData = [{
    discount: '$10 off',
    category: 'Specialties',
    bg: 'var(--color-purple-100)',
    hasIcon: true,
    status: 'available'
  }, {
    discount: 'FREE',
    category: 'Desert',
    bg: 'var(--color-benefits)',
    hasIcon: false,
    status: 'available'
  }, {
    discount: '$5 off',
    category: 'Add-ons',
    bg: 'var(--color-purple-100)',
    hasIcon: true,
    status: 'available'
  }, {
    discount: '$30 off',
    category: 'Meals',
    bg: 'var(--color-benefits)',
    hasIcon: false,
    status: 'applied'
  }];
  const RewardsIcon = () => /*#__PURE__*/React.createElement("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M17.1514 9.58105C17.0652 10.5054 16.8305 11.127 16.5146 11.5713C16.253 11.9392 15.9133 12.214 15.4961 12.4404L15.9473 9.58105H17.1514Z",
    fill: "#531976"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8.79297 12.416C8.39605 12.1942 8.07163 11.9261 7.81934 11.5713C7.50339 11.127 7.26878 10.5055 7.18262 9.58105H8.34668L8.79297 12.416Z",
    fill: "#531976"
  }), /*#__PURE__*/React.createElement("path", {
    fillRule: "evenodd",
    clipRule: "evenodd",
    d: "M12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2ZM8.18457 8.54883H6.16699L6.18262 9.08105C6.22235 10.4461 6.51616 11.4479 7.04688 12.1943C7.57689 12.9397 8.30041 13.37 9.08203 13.6777L9.16309 13.709H9.17676C9.57064 14.4098 10.2817 14.9485 11.1475 15.1885V17.2744C11.1474 17.278 11.1465 17.2815 11.1465 17.2852C11.1465 18.008 9.27637 17.8291 9.27637 17.8291V19L12.082 18.9932L14.8887 19V17.8291C14.8887 17.8291 13.0186 18.008 13.0186 17.2852C13.0186 17.2815 13.0176 17.278 13.0176 17.2744V15.2256C13.9481 15.0076 14.7155 14.4474 15.1309 13.708L15.1758 13.707L15.252 13.6777C16.0336 13.37 16.7561 12.9397 17.2861 12.1943C17.8169 11.4478 18.1116 10.4462 18.1514 9.08105L18.167 8.54883H16.1094L16.3535 7H7.94043L8.18457 8.54883Z",
    fill: "#531976"
  }));
  const CheckIcon = () => /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    fill: "none"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "8",
    cy: "8",
    r: "8",
    fill: "white"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M5 8l2 2 4-4",
    stroke: "var(--color-brand-bg)",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--swimlane-gap)',
      marginBottom: 'var(--swimlane-gap)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0 var(--container-padding)',
      marginBottom: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 'var(--fs-lg)',
      fontWeight: 'var(--fw-bold)',
      color: 'var(--text-primary, #000000)',
      margin: 0
    }
  }, "This week's benefits"), /*#__PURE__*/React.createElement("button", {
    style: {
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      padding: '4px 0'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-sm)',
      fontWeight: 'var(--fw-bold)',
      color: 'var(--text-primary, #000000)',
      textDecoration: 'underline'
    }
  }, "More"))), /*#__PURE__*/React.createElement("div", {
    ref: drag.ref,
    onMouseDown: drag.onMouseDown,
    onMouseLeave: drag.onMouseLeave,
    onMouseUp: drag.onMouseUp,
    onMouseMove: drag.onMouseMove,
    style: {
      display: 'flex',
      gap: 16,
      overflowX: 'auto',
      paddingLeft: 'var(--container-padding)',
      paddingRight: 'var(--container-padding)',
      paddingBottom: 'var(--space-2)',
      cursor: 'grab'
    },
    className: "h-scroll"
  }, benefitsData.map((item, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flexShrink: 0,
      width: 264,
      height: 76,
      background: item.bg,
      borderRadius: '32px 0 32px 0',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '12px 16px',
      height: '100%',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, item.hasIcon && /*#__PURE__*/React.createElement(RewardsIcon, null), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 20,
      fontWeight: 'var(--fw-bold)',
      lineHeight: 1.2,
      color: '#000'
    }
  }, item.discount), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 'var(--fw-bold)',
      lineHeight: 1.3,
      color: '#000'
    }
  }, item.category))), item.status === 'available' ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-sm)',
      fontWeight: 'var(--fw-bold)',
      textDecoration: 'underline',
      cursor: 'pointer',
      whiteSpace: 'nowrap'
    }
  }, "Select \u203A") : /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      background: 'var(--color-brand-bg)',
      color: '#fff',
      borderRadius: 999,
      padding: '4px 10px',
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      fontWeight: 'var(--fw-bold)',
      whiteSpace: 'nowrap'
    }
  }, /*#__PURE__*/React.createElement(CheckIcon, null), " Applied")))), /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0,
      width: 264,
      height: 76,
      background: 'var(--background-elevated)',
      borderRadius: 12,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 16px',
      cursor: 'pointer',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 'var(--fw-bold)',
      color: '#000'
    }
  }, "Swap Benefits"), /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 3l5 5-5 5",
    stroke: "#000",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })))));
}

// ========== MEAL SELECTION GUIDANCE ==========
function MealSelectionGuidance({
  totalItems,
  planSize = 6,
  pricePerServing,
  discountPrice,
  onCartClick,
  onContinue,
  isHidden,
  buttonText,
  mealsNeeded
}) {
  const effectivePlanSize = planSize || mealsNeeded || 6;
  const remaining = Math.max(0, effectivePlanSize - totalItems);
  const isComplete = remaining === 0;
  const nextMealNumber = totalItems + 1;
  const [isAnimating, setIsAnimating] = useState(false);
  const prevTotalRef = useRef(totalItems);
  useEffect(() => {
    if (prevTotalRef.current !== totalItems) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 400);
      prevTotalRef.current = totalItems;
      return () => clearTimeout(timer);
    }
  }, [totalItems]);
  const getOrdinal = n => {
    const s = ['th', 'st', 'nd', 'rd'];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  };
  const showGuidance = totalItems > 0 && !isComplete && (pricePerServing || discountPrice);
  const ctaText = buttonText || 'Continue';
  const isDisabled = totalItems === 0;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 91,
      left: 8,
      right: 8,
      background: 'var(--color-elevation-level-2)',
      borderRadius: 'var(--radius-md)',
      padding: 8,
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      zIndex: 10,
      opacity: isHidden ? 0 : 1,
      transform: isHidden ? 'translateY(20px)' : 'translateY(0)',
      transition: 'opacity 0.2s ease, transform 0.2s ease',
      pointerEvents: isHidden ? 'none' : 'auto'
    }
  }, showGuidance && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '4px 8px 0',
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      lineHeight: 1.35,
      color: 'var(--text-primary)'
    }
  }, /*#__PURE__*/React.createElement("strong", null, "Add a ", getOrdinal(nextMealNumber), " meal"), " for only", ' ', discountPrice && pricePerServing && /*#__PURE__*/React.createElement("span", {
    style: {
      textDecoration: 'line-through',
      color: 'var(--text-secondary)'
    }
  }, "$", pricePerServing.toFixed(2)), ' ', /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-promo-foreground)',
      fontWeight: 'var(--fw-bold)'
    }
  }, "$", (discountPrice || pricePerServing || 0).toFixed(2)), ' ', "per serving!"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'stretch'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onCartClick,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '8px 24px',
      border: '1px solid black',
      borderRadius: 'var(--radius-md)',
      background: 'var(--color-elevation-level-1)',
      cursor: 'pointer',
      position: 'relative',
      flexShrink: 0
    }
  }, Icons.cart(24, 'black'), totalItems > 0 && /*#__PURE__*/React.createElement("span", {
    className: isAnimating ? 'badge-pulse' : '',
    style: {
      position: 'absolute',
      top: 0,
      left: 35,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: 20,
      height: 20,
      padding: '0 6px',
      background: 'var(--color-badge-positive-bg)',
      color: 'var(--color-badge-fg)',
      borderRadius: 999,
      border: '2px solid var(--color-elevation-level-2)',
      fontFamily: 'var(--font-body)',
      fontSize: 11,
      fontWeight: 'var(--fw-bold)'
    }
  }, totalItems)), /*#__PURE__*/React.createElement("button", {
    onClick: onContinue,
    disabled: isDisabled,
    style: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      padding: '8px 24px',
      minWidth: 88,
      border: 'none',
      borderRadius: 'var(--radius-md)',
      background: isDisabled ? '#999' : 'black',
      color: 'white',
      cursor: isDisabled ? 'default' : 'pointer',
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      fontWeight: 'var(--fw-bold)',
      lineHeight: '24px',
      opacity: isDisabled ? 0.6 : 1
    }
  }, ctaText)));
}

// ── Toast notification ────────────────────────────────────────────────────────
// Usage: <Toast message="Saved!" isVisible={show} />
// Auto-hides after 3s — parent controls isVisible state
function Toast({
  message,
  isVisible
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 72,
      left: '50%',
      transform: isVisible ? 'translateX(-50%) translateY(0)' : 'translateX(-50%) translateY(-8px)',
      opacity: isVisible ? 1 : 0,
      transition: 'opacity 0.28s ease, transform 0.28s ease',
      pointerEvents: 'none',
      zIndex: 2000,
      background: '#1A1A1A',
      color: '#fff',
      borderRadius: 99,
      padding: '10px 20px',
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 500,
      whiteSpace: 'nowrap',
      boxShadow: '0 4px 16px rgba(0,0,0,0.24)'
    },
    role: "status",
    "aria-live": "polite"
  }, message);
}

// === EXPOSE API ===
Object.assign(window, {
  BenefitsWidget,
  MealSelectionGuidance,
  Toast
});