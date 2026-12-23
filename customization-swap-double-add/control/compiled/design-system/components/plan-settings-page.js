// PlanSettingsPage — edit subscription plan (people × meals)
// Usage: <PlanSettingsPage onBack={fn} />
// Requires: data/plan-settings.js, store.js (useCartContext), primitives.js (Dropdown), widgets.js (Toast)

var {
  useState,
  useRef,
  useEffect
} = React;

// ── Plan summary row ──────────────────────────────────────────────────────────
function PlanSummaryRow({
  label,
  value,
  highlight
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '11px 0',
      borderBottom: '1px solid var(--color-border-default, #E8E4DC)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--text-secondary, #6B6B6B)'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      fontWeight: 700,
      color: highlight ? 'var(--color-brand-default, #067A46)' : 'var(--text-primary, #000)'
    }
  }, value));
}

// ── Section card wrapper (reused from food-profile-page.js pattern) ───────────
function PSCard({
  icon,
  title,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 16,
      padding: '16px 16px 12px',
      margin: '0 16px 16px',
      boxShadow: '0 1px 4px rgba(0,0,0,0.06)'
    }
  }, (icon || title) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 14
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-brand-default, #067A46)'
    }
  }, icon), title && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 17,
      fontWeight: 700,
      color: 'var(--text-primary, #000)'
    }
  }, title)), children);
}

// ── Zest-spec dropdown: floating label inside bordered field ──────────────────
// Spec: border 1px #7D7561 (default) / 2px #4A463D (focused), radius 4px,
//       bg #FAF8F3, label 12px #656565 inside top, value 16px #242424 below
function PlanDropdown({
  label,
  options,
  value,
  onChange
}) {
  var _focusState = useState(false);
  var focused = _focusState[0];
  var setFocused = _focusState[1];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      background: '#FAF8F3',
      border: focused ? '2px solid #4A463D' : '1px solid #7D7561',
      borderRadius: 4,
      height: 56,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: focused ? '6px 11px 4px' : '7px 12px 5px',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      fontWeight: 400,
      color: '#656565',
      lineHeight: 1,
      pointerEvents: 'none',
      marginBottom: 3
    }
  }, label), /*#__PURE__*/React.createElement("select", {
    value: value,
    onChange: function (e) {
      onChange(Number(e.target.value));
    },
    onFocus: function () {
      setFocused(true);
    },
    onBlur: function () {
      setFocused(false);
    },
    style: {
      background: 'transparent',
      border: 'none',
      outline: 'none',
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      fontWeight: 400,
      color: '#242424',
      cursor: 'pointer',
      appearance: 'none',
      WebkitAppearance: 'none',
      padding: '0 28px 0 0',
      margin: 0,
      width: '100%'
    }
  }, options.map(function (opt) {
    return /*#__PURE__*/React.createElement("option", {
      key: opt.value,
      value: opt.value
    }, opt.label);
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      right: 12,
      top: '50%',
      transform: 'translateY(-50%)',
      pointerEvents: 'none',
      color: '#656565'
    }
  }, Icons.chevronDown(16, 'currentColor'))));
}

// ── Main PlanSettingsPage ─────────────────────────────────────────────────────
function PlanSettingsPage({
  onBack
}) {
  var cartCtx = useCartContext();

  // Local form state — only committed on Save
  var [localPeople, setLocalPeople] = useState(cartCtx.people);
  var [localMeals, setLocalMeals] = useState(cartCtx.planSize);
  var [hasChanges, setHasChanges] = useState(false);
  var [showToast, setShowToast] = useState(false);
  var toastTimer = useRef(null);

  // When people changes, clamp meals to valid options for that people count
  useEffect(function () {
    var validMeals = getMealsOptions(localPeople).map(function (o) {
      return o.value;
    });
    if (validMeals.indexOf(localMeals) === -1) {
      setLocalMeals(validMeals[0]);
    }
  }, [localPeople]);
  function handlePeopleChange(val) {
    setLocalPeople(val);
    setHasChanges(true);
  }
  function handleMealsChange(val) {
    setLocalMeals(val);
    setHasChanges(true);
  }
  function handleSave() {
    var newPrice = getPlanPrice(localPeople, localMeals);
    cartCtx.setPlanConfig({
      planSize: localMeals,
      people: localPeople,
      pricePerServing: newPrice,
      shippingFee: cartCtx.getTotals([]).shipping || 0
    });
    setHasChanges(false);
    setShowToast(true);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(function () {
      setShowToast(false);
    }, 3000);
  }
  var summary = getPlanSummary(localPeople, localMeals, cartCtx.getTotals([]).shipping || 0);
  var currentPrice = cartCtx.pricePerServing;
  var newPriceIsLower = summary.pricePerServing < currentPrice;
  var mealsOpts = getMealsOptions(localPeople);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--color-page-bg, #F5F5F0)',
      overflow: 'hidden',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(StatusBar, null), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--color-brand-default, #067A46)',
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      padding: '12px 16px 16px',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    style: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: 4,
      marginLeft: -4
    }
  }, Icons.chevronLeft(28, '#fff')), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      textAlign: 'center',
      fontFamily: 'var(--font-headline)',
      fontSize: 18,
      fontWeight: 700,
      color: '#fff',
      marginRight: 32
    }
  }, "Plan settings")), /*#__PURE__*/React.createElement(Toast, {
    message: "Plan settings updated.",
    isVisible: showToast
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      WebkitOverflowScrolling: 'touch',
      paddingBottom: hasChanges ? 96 : 24
    },
    className: "scroll-area"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 16px 4px'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 22,
      fontWeight: 700,
      color: 'var(--text-primary, #000)',
      margin: '0 0 8px'
    }
  }, "Customize your plan"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--text-secondary, #6B6B6B)',
      margin: '0 0 20px',
      lineHeight: 1.5
    }
  }, "Choose how many people you're cooking for and how many meals you'd like each week.")), /*#__PURE__*/React.createElement(PSCard, {
    icon: Icons.planSettings(22, 'var(--color-brand-default, #067A46)'),
    title: "Your plan"
  }, /*#__PURE__*/React.createElement(PlanDropdown, {
    label: "Number of people",
    options: PLAN_PEOPLE_OPTIONS,
    value: localPeople,
    onChange: handlePeopleChange
  }), /*#__PURE__*/React.createElement(PlanDropdown, {
    label: "Meals per week",
    options: mealsOpts,
    value: localMeals,
    onChange: handleMealsChange
  })), /*#__PURE__*/React.createElement(PSCard, {
    icon: Icons.orderHistory(22, 'var(--color-brand-default, #067A46)'),
    title: "Plan summary"
  }, /*#__PURE__*/React.createElement(PlanSummaryRow, {
    label: "Servings per week",
    value: summary.servingsPerWeek + ' servings'
  }), /*#__PURE__*/React.createElement(PlanSummaryRow, {
    label: "Price per serving",
    value: '$' + summary.pricePerServing.toFixed(2),
    highlight: newPriceIsLower && hasChanges
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '11px 0'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--text-secondary, #6B6B6B)'
    }
  }, "Est. weekly total"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 17,
      fontWeight: 700,
      color: 'var(--text-primary, #000)'
    }
  }, "$", summary.weeklyTotal.toFixed(2)))), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '0 16px 24px',
      background: '#EEF8F3',
      borderRadius: 12,
      padding: '12px 14px',
      display: 'flex',
      alignItems: 'flex-start',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flexShrink: 0,
      marginTop: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 18 18",
    fill: "none"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "9",
    cy: "9",
    r: "8.5",
    stroke: "#067A46",
    strokeWidth: "1.2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 8v5",
    stroke: "#067A46",
    strokeWidth: "1.5",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "9",
    cy: "5.5",
    r: "0.8",
    fill: "#067A46"
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      color: '#067A46',
      lineHeight: 1.5
    }
  }, "Changes apply to your next upcoming delivery."))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      background: '#fff',
      borderTop: '1px solid var(--color-border-default, #E8E4DC)',
      padding: '12px 16px',
      paddingBottom: 'calc(12px + env(safe-area-inset-bottom, 0px))',
      transform: hasChanges ? 'translateY(0)' : 'translateY(100%)',
      transition: 'transform 0.3s cubic-bezier(0.16,1,0.3,1)',
      zIndex: 100,
      boxShadow: '0 -4px 16px rgba(0,0,0,0.08)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: handleSave,
    style: {
      width: '100%',
      height: 48,
      background: '#232323',
      color: '#fff',
      border: 'none',
      borderRadius: 8,
      fontFamily: 'var(--font-headline)',
      fontSize: 16,
      fontWeight: 700,
      cursor: 'pointer',
      letterSpacing: '0.02em'
    }
  }, "Save changes")));
}
Object.assign(window, {
  PlanSettingsPage: PlanSettingsPage
});