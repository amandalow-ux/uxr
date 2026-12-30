var {
  useState,
  useRef,
  useEffect
} = React;

// ========== SEARCH NESTED PAGE ==========
// Full-screen overlay triggered by the search icon on both Menu and Market tabs.
// Searches across all meals + add-ons, shows results with cross-domain upsell swimlane.
function SearchNestedPage({
  isOpen,
  onClose,
  cart,
  onAdd,
  onRemove,
  onCardClick,
  initialTab,
  weekLabel
}) {
  var [activeTab, setActiveTab] = useState(initialTab || 'meals');
  var [searchQuery, setSearchQuery] = useState('');
  var inputRef = useRef(null);
  var scrollAreaRef = useRef(null);
  var switchToTab = function (tab) {
    setActiveTab(tab);
    if (scrollAreaRef.current) scrollAreaRef.current.scrollTop = 0;
  };
  useEffect(function () {
    if (isOpen && inputRef.current) {
      setTimeout(function () {
        inputRef.current.focus();
      }, 350);
    }
  }, [isOpen]);
  useEffect(function () {
    if (isOpen) {
      setActiveTab(initialTab || 'meals');
      setSearchQuery('');
    }
  }, [isOpen, initialTab]);
  if (!isOpen) return null;

  // === SEARCH LOGIC ===
  var allMeals = [].concat(mealsData || [], internationalMeals || [], premiumMeals || [], familyFavouritesMeals || [], doubleProteinMeals || [], burgerRecipesMeals || [], yourTopRatedMeals || [], newMealsMeals || [], yourFavMeals || [], healthConsciousMeals || [], specialtiesMeals || [], kidFriendlyMeals || []);
  var seenMealIds = {};
  var uniqueMeals = allMeals.filter(function (m) {
    if (seenMealIds[m.id]) return false;
    seenMealIds[m.id] = true;
    return true;
  });
  var allAddOns = [].concat(marketProducts || [], marketReorderItems || []);
  var seenAddonIds = {};
  var uniqueAddOns = allAddOns.filter(function (item) {
    if (seenAddonIds[item.id]) return false;
    seenAddonIds[item.id] = true;
    return true;
  });
  var query = searchQuery.toLowerCase().trim();
  var mealResults = query.length === 0 ? [] : uniqueMeals.filter(function (m) {
    return m.name && m.name.toLowerCase().includes(query) || m.subtitle && m.subtitle.toLowerCase().includes(query) || m.tags && m.tags.some(function (t) {
      return t.toLowerCase().includes(query);
    });
  });
  var addonResults = query.length === 0 ? [] : uniqueAddOns.filter(function (item) {
    return item.name && item.name.toLowerCase().includes(query) || item.subtitle && item.subtitle.toLowerCase().includes(query) || item.category && item.category.toLowerCase().includes(query) || item.tags && item.tags.some(function (t) {
      return t.toLowerCase().includes(query);
    });
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 900,
      background: 'var(--color-page-bg)',
      display: 'flex',
      flexDirection: 'column',
      animation: 'slideInFromRight 0.3s ease-out forwards'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--color-brand-green-500)',
      padding: '48px 16px 14px',
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      background: 'none',
      border: 'none',
      padding: 0,
      width: 32,
      height: 32,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#FFFFFF',
      cursor: 'pointer',
      flexShrink: 0
    }
  }, Icons.arrowLeft(20, '#FFFFFF')), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontWeight: 'var(--fw-bold)',
      fontSize: 20,
      color: '#FFFFFF'
    }
  }, weekLabel || "Wed, Mar 1st")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 16px 8px',
      background: 'var(--color-page-bg)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '12px',
      background: 'var(--color-page-bg)',
      border: '1px solid #7d7561',
      borderRadius: 8,
      minHeight: 48
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M21 21L16.65 16.65M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z",
    stroke: "#232323",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })), /*#__PURE__*/React.createElement("input", {
    ref: inputRef,
    type: "text",
    value: searchQuery,
    onChange: function (e) {
      setSearchQuery(e.target.value);
    },
    placeholder: "Search meals or add-ons...",
    style: {
      flex: 1,
      border: 'none',
      outline: 'none',
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      color: '#242424',
      background: 'transparent'
    }
  }), searchQuery && /*#__PURE__*/React.createElement("button", {
    onClick: function () {
      setSearchQuery('');
    },
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      padding: 0
    }
  }, Icons.close(24, '#666')))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      background: 'var(--color-page-bg)',
      borderBottom: '1px solid #e5e5e5'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function () {
      switchToTab('meals');
    },
    style: {
      flex: 1,
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: '8px 16px 10px',
      textAlign: 'center',
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      fontWeight: activeTab === 'meals' ? 700 : 400,
      color: activeTab === 'meals' ? '#232323' : '#666',
      borderBottom: activeTab === 'meals' ? '2.5px solid #232323' : '2.5px solid transparent'
    }
  }, 'Meals (' + mealResults.length + ')'), /*#__PURE__*/React.createElement("button", {
    onClick: function () {
      switchToTab('addons');
    },
    style: {
      flex: 1,
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: '8px 16px 10px',
      textAlign: 'center',
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      fontWeight: activeTab === 'addons' ? 700 : 400,
      color: activeTab === 'addons' ? '#232323' : '#666',
      borderBottom: activeTab === 'addons' ? '2.5px solid #232323' : '2.5px solid transparent'
    }
  }, 'Add-Ons (' + addonResults.length + ')')), /*#__PURE__*/React.createElement("div", {
    ref: scrollAreaRef,
    className: "scroll-area",
    style: {
      flex: 1,
      overflowY: 'auto',
      paddingBottom: 100
    }
  }, activeTab === 'meals' ? /*#__PURE__*/React.createElement(MealsSearchResults, {
    query: query,
    results: mealResults,
    addonResults: addonResults,
    cart: cart,
    onAdd: onAdd,
    onRemove: onRemove,
    onCardClick: onCardClick,
    onSwitchTab: function () {
      switchToTab('addons');
    }
  }) : /*#__PURE__*/React.createElement(AddOnsSearchResults, {
    query: query,
    results: addonResults,
    mealResults: mealResults,
    cart: cart,
    onAdd: onAdd,
    onRemove: onRemove,
    onCardClick: onCardClick,
    onSwitchTab: function () {
      switchToTab('meals');
    }
  })));
}

// ========== MEALS SEARCH RESULTS ==========
function MealsSearchResults({
  query,
  results,
  addonResults,
  cart,
  onAdd,
  onRemove,
  onCardClick,
  onSwitchTab
}) {
  if (!query) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '48px 16px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 16,
        color: '#999'
      }
    }, /*#__PURE__*/React.createElement("svg", {
      width: "48",
      height: "48",
      viewBox: "0 0 24 24",
      fill: "none",
      opacity: "0.3"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M21 21L16.65 16.65M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z",
      stroke: "#232323",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 14,
        color: '#999'
      }
    }, "Start typing to search meals"));
  }
  if (results.length === 0) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '32px 16px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 32
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 100,
        height: 100,
        background: '#f0ede6',
        borderRadius: 12,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement("svg", {
      width: "48",
      height: "48",
      viewBox: "0 0 24 24",
      fill: "none"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M3 6h18M3 12h18M3 18h18",
      stroke: "#bbb",
      strokeWidth: "2",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "10",
      stroke: "#ddd",
      strokeWidth: "1.5",
      fill: "none"
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-headline)',
        fontSize: 20,
        fontWeight: 'var(--fw-bold)',
        color: '#242424',
        marginBottom: 8
      }
    }, `No Meals for “${query}”`), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 14,
        color: '#666'
      }
    }, "That's not on the menu this week")), addonResults.length > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        width: '100%'
      }
    }, /*#__PURE__*/React.createElement(UpsellSwimlane, {
      title: 'Add-Ons (' + addonResults.length + ')',
      items: addonResults.slice(0, 6),
      type: "addons",
      cart: cart,
      onAdd: onAdd,
      onRemove: onRemove,
      onCardClick: onCardClick,
      onShowMore: onSwitchTab
    })));
  }
  var upsellIndex = Math.min(15, results.length);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 16px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, results.map(function (meal, index) {
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: meal.id
    }, index === upsellIndex && addonResults.length > 0 && /*#__PURE__*/React.createElement(UpsellSwimlane, {
      title: 'Add-Ons (' + addonResults.length + ')',
      items: addonResults.slice(0, 6),
      type: "addons",
      cart: cart,
      onAdd: onAdd,
      onRemove: onRemove,
      onCardClick: onCardClick,
      onShowMore: onSwitchTab
    }), /*#__PURE__*/React.createElement(TallCard, {
      meal: meal,
      quantity: cart[meal.id] || 0,
      onAdd: function () {
        onAdd(meal);
      },
      onRemove: function () {
        onRemove(meal.id);
      },
      onCardClick: onCardClick ? function () {
        onCardClick(meal);
      } : null
    }));
  }), upsellIndex === results.length && addonResults.length > 0 && /*#__PURE__*/React.createElement(UpsellSwimlane, {
    title: 'Add-Ons (' + addonResults.length + ')',
    items: addonResults.slice(0, 6),
    type: "addons",
    cart: cart,
    onAdd: onAdd,
    onRemove: onRemove,
    onCardClick: onCardClick,
    onShowMore: onSwitchTab
  })));
}

// ========== ADD-ONS SEARCH RESULTS ==========
function AddOnsSearchResults({
  query,
  results,
  mealResults,
  cart,
  onAdd,
  onRemove,
  onCardClick,
  onSwitchTab
}) {
  if (!query) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '48px 16px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 16,
        color: '#999'
      }
    }, /*#__PURE__*/React.createElement("svg", {
      width: "48",
      height: "48",
      viewBox: "0 0 24 24",
      fill: "none",
      opacity: "0.3"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M21 21L16.65 16.65M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z",
      stroke: "#232323",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 14,
        color: '#999'
      }
    }, "Start typing to search add-ons"));
  }
  if (results.length === 0) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '32px 16px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 32
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 100,
        height: 100,
        background: '#f0ede6',
        borderRadius: 12,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement("svg", {
      width: "48",
      height: "48",
      viewBox: "0 0 24 24",
      fill: "none"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M3 6h18M3 12h18M3 18h18",
      stroke: "#bbb",
      strokeWidth: "2",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "10",
      stroke: "#ddd",
      strokeWidth: "1.5",
      fill: "none"
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-headline)',
        fontSize: 20,
        fontWeight: 'var(--fw-bold)',
        color: '#242424',
        marginBottom: 8
      }
    }, `No Add-Ons for “${query}”`), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 14,
        color: '#666'
      }
    }, "That's not on the menu this week")), mealResults.length > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        width: '100%'
      }
    }, /*#__PURE__*/React.createElement(UpsellSwimlane, {
      title: 'Meals (' + mealResults.length + ')',
      items: mealResults.slice(0, 6),
      type: "meals",
      cart: cart,
      onAdd: onAdd,
      onRemove: onRemove,
      onCardClick: onCardClick,
      onShowMore: onSwitchTab
    })));
  }
  var upsellIndex = Math.min(15, results.length);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 16px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 12
    }
  }, results.map(function (item, index) {
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: item.id
    }, index === upsellIndex && mealResults.length > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        gridColumn: '1 / -1'
      }
    }, /*#__PURE__*/React.createElement(UpsellSwimlane, {
      title: 'Meals (' + mealResults.length + ')',
      items: mealResults.slice(0, 6),
      type: "meals",
      cart: cart,
      onAdd: onAdd,
      onRemove: onRemove,
      onCardClick: onCardClick,
      onShowMore: onSwitchTab
    })), /*#__PURE__*/React.createElement(MarketGridCard, {
      item: item,
      quantity: cart[item.id] || 0,
      onAdd: function () {
        onAdd(item);
      },
      onRemove: function () {
        onRemove(item.id);
      },
      onCardClick: onCardClick ? function () {
        onCardClick(item);
      } : null
    }));
  }), upsellIndex === results.length && mealResults.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1 / -1'
    }
  }, /*#__PURE__*/React.createElement(UpsellSwimlane, {
    title: 'Meals (' + mealResults.length + ')',
    items: mealResults.slice(0, 6),
    type: "meals",
    cart: cart,
    onAdd: onAdd,
    onRemove: onRemove,
    onCardClick: onCardClick,
    onShowMore: onSwitchTab
  }))));
}

// ========== UPSELL SWIMLANE ==========
function UpsellSwimlane({
  title,
  items,
  type,
  cart,
  onAdd,
  onRemove,
  onCardClick,
  onShowMore
}) {
  var drag = useDragScroll();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '8px 0 24px',
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 20,
      fontWeight: 'var(--fw-bold)',
      color: '#232323'
    }
  }, title), /*#__PURE__*/React.createElement("button", {
    onClick: onShowMore,
    style: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: '4px 0',
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 'var(--fw-bold)',
      color: '#232323',
      textDecoration: 'underline',
      textUnderlineOffset: 2
    }
  }, "Show More")), /*#__PURE__*/React.createElement("div", {
    ref: drag.ref,
    onMouseDown: drag.onMouseDown,
    onMouseLeave: drag.onMouseLeave,
    onMouseUp: drag.onMouseUp,
    onMouseMove: drag.onMouseMove,
    className: "h-scroll",
    style: {
      display: 'flex',
      gap: 12,
      overflowX: 'auto',
      cursor: 'grab',
      marginLeft: -16,
      marginRight: -16,
      paddingLeft: 16,
      paddingRight: 16
    }
  }, items.map(function (item) {
    if (type === 'meals') {
      return /*#__PURE__*/React.createElement("div", {
        key: item.id,
        style: {
          minWidth: 180,
          maxWidth: 180,
          flexShrink: 0
        }
      }, /*#__PURE__*/React.createElement(FamilyFavouritesCard, {
        meal: item,
        quantity: cart[item.id] || 0,
        onAdd: function () {
          onAdd(item);
        },
        onRemove: function () {
          onRemove(item.id);
        },
        onCardClick: onCardClick ? function () {
          onCardClick(item);
        } : null
      }));
    } else {
      return /*#__PURE__*/React.createElement("div", {
        key: item.id,
        style: {
          minWidth: 160,
          maxWidth: 160,
          flexShrink: 0
        }
      }, /*#__PURE__*/React.createElement(MarketGridCard, {
        item: item,
        quantity: cart[item.id] || 0,
        onAdd: function () {
          onAdd(item);
        },
        onRemove: function () {
          onRemove(item.id);
        },
        onCardClick: onCardClick ? function () {
          onCardClick(item);
        } : null
      }));
    }
  })));
}
Object.assign(window, {
  SearchNestedPage
});