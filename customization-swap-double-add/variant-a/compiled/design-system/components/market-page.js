var {
  useState,
  useRef
} = React;

// ========== MARKET CATEGORY CHIPS ==========
// INDEPENDENT from menu filters (FilterTagsRow in filters.js) — different data, different state, different page.
// Visual language only is shared: same icon buttons, pill borders, active colors, typography tokens.
// Data source: MARKET_CATEGORIES, MARKET_SORT_OPTIONS, MARKET_TAG_OPTIONS (data/market.js).
// Search: icon opens unified SearchNestedPage via onSearchClick prop. Toggle: click active pill to deselect.
function MarketCategoryChips({
  activeCategory,
  setActiveCategory,
  onOpenFilter,
  onSearchClick
}) {
  var drag = useDragScroll();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '14px 0 16px 16px',
      overflowX: 'auto'
    },
    className: "h-scroll"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onSearchClick,
    style: {
      flexShrink: 0,
      width: 32,
      height: 32,
      borderRadius: 8,
      background: 'var(--color-elevation-level-1)',
      border: '1px solid #232323',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M21 21L16.65 16.65M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z",
    stroke: "#232323",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), /*#__PURE__*/React.createElement("button", {
    onClick: onOpenFilter,
    style: {
      position: 'relative',
      flexShrink: 0,
      width: 32,
      height: 32,
      borderRadius: 8,
      background: 'var(--color-elevation-level-1)',
      border: '1px solid #232323',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer'
    }
  }, Icons.sort(24, '#232323')), /*#__PURE__*/React.createElement("div", {
    ref: drag.ref,
    onMouseDown: drag.onMouseDown,
    onMouseLeave: drag.onMouseLeave,
    onMouseUp: drag.onMouseUp,
    onMouseMove: drag.onMouseMove,
    className: "h-scroll",
    style: {
      display: 'flex',
      gap: 8,
      overflowX: 'auto',
      flex: 1,
      cursor: 'grab',
      minWidth: 0,
      paddingRight: 16
    }
  }, MARKET_CATEGORIES.map(function (cat) {
    var isActive = activeCategory === cat;
    return /*#__PURE__*/React.createElement("button", {
      key: cat,
      onClick: function () {
        setActiveCategory(activeCategory === cat ? null : cat);
      },
      style: {
        flexShrink: 0,
        padding: '6px 12px',
        borderRadius: 999,
        background: isActive ? 'var(--color-brand-primary)' : 'var(--color-elevation-level-1)',
        color: isActive ? 'var(--color-neutral-fg-default)' : '#232323',
        border: '1px solid #7d7561',
        fontFamily: 'var(--font-body)',
        fontWeight: 'var(--fw-regular)',
        fontSize: 'var(--fs-sm)',
        lineHeight: 'var(--lh-sm)',
        cursor: 'pointer',
        whiteSpace: 'nowrap'
      }
    }, cat);
  })));
}

// ========== MARKET SORT & FILTER DRAWER ==========
// INDEPENDENT from menu SortFilterDrawer (filters.js) — market-specific options only.
// Uses DrawerShell (primitives.js) for animated bottom-sheet scaffolding.
function MarketSortFilterDrawer({
  sortBy,
  onSortChange,
  selectedTags,
  onToggleTag,
  onClose
}) {
  var handleClearAll = function () {
    onSortChange('Recommended');
    selectedTags.forEach(function (tag) {
      onToggleTag(tag);
    });
  };
  return /*#__PURE__*/React.createElement(DrawerShell, {
    onClose: onClose,
    maxHeight: "calc(100% - 160px)"
  }, function (handleClose) {
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '8px 16px 12px',
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-headline)',
        fontSize: 20,
        fontWeight: 'var(--fw-bold)',
        color: 'var(--color-neutral-fg-default)'
      }
    }, "Sort & Filter"), /*#__PURE__*/React.createElement("button", {
      onClick: handleClose,
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 32,
        height: 32,
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        padding: 0
      }
    }, Icons.close(24, 'var(--color-neutral-fg-default)'))), /*#__PURE__*/React.createElement("div", {
      className: "scroll-area",
      style: {
        overflowY: 'auto',
        flex: 1,
        padding: '0 16px'
      }
    }, /*#__PURE__*/React.createElement(FilterSection, {
      title: "Sort by",
      options: MARKET_SORT_OPTIONS,
      selected: sortBy,
      onToggle: onSortChange,
      single: true
    }), /*#__PURE__*/React.createElement(FilterSection, {
      title: "Dietary",
      options: MARKET_TAG_OPTIONS,
      selected: selectedTags,
      onToggle: onToggleTag,
      single: false
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 12,
        padding: '12px 16px',
        background: 'var(--color-page-bg)',
        borderTop: '1px solid var(--color-divider)',
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement(SecondaryButton, {
      onClick: handleClearAll,
      style: {
        flex: 1
      }
    }, "Clear All"), /*#__PURE__*/React.createElement("button", {
      onClick: handleClose,
      style: {
        flex: 2,
        padding: '12px',
        border: 'none',
        borderRadius: 8,
        background: 'var(--color-neutral-fg-default)',
        color: 'var(--color-neutral-fg-inverse)',
        fontSize: 14,
        fontFamily: 'var(--font-body)',
        fontWeight: 'var(--fw-semibold)',
        cursor: 'pointer'
      }
    }, "Apply")));
  });
}

// ========== ADD ON CARD (2-col market grid) ==========
// Wraps ProductCard with variant="addon" — same UI, macros/tags hidden.
function AddOnCard({
  item,
  quantity,
  onAdd,
  onRemove,
  onCardClick
}) {
  var priceStr = typeof item.price === 'number' ? '$' + item.price.toFixed(2) : item.price;
  var meal = {
    id: item.id,
    name: item.name,
    subtitle: item.subtitle,
    img: item.img,
    price: priceStr,
    label: item.discount ? 'SALE' : item.label,
    time: item.time,
    tags: item.tags,
    originalPrice: item.originalPrice,
    discount: item.discount
  };
  return /*#__PURE__*/React.createElement(ProductCard, {
    meal: meal,
    quantity: quantity,
    onAdd: onAdd,
    onRemove: onRemove,
    onCardClick: onCardClick,
    variant: "addon"
  });
}

// ========== MARKET CONTENT (shared body) ==========
function MarketContent({
  cart,
  onAdd,
  onRemove,
  onCardClick,
  layout,
  activeMarketCategory,
  setActiveMarketCategory,
  onSearchClick
}) {
  var [showMarketFilter, setShowMarketFilter] = useState(false);
  var [marketSortBy, setMarketSortBy] = useState('Recommended');
  var [marketSelectedTags, setMarketSelectedTags] = useState([]);
  var toggleMarketTag = function (tag) {
    setMarketSelectedTags(function (prev) {
      return prev.includes(tag) ? prev.filter(function (t) {
        return t !== tag;
      }) : prev.concat([tag]);
    });
  };
  var filteredProducts = marketProducts.filter(function (item) {
    if (activeMarketCategory && item.category !== activeMarketCategory) return false;
    if (marketSelectedTags.length > 0) {
      var hasMatchingTag = marketSelectedTags.some(function (tag) {
        return item.tags && item.tags.includes(tag);
      });
      if (!hasMatchingTag) return false;
    }
    return true;
  });
  if (marketSortBy === 'Price: Low to High') {
    filteredProducts.sort(function (a, b) {
      return a.price - b.price;
    });
  } else if (marketSortBy === 'Price: High to Low') {
    filteredProducts.sort(function (a, b) {
      return b.price - a.price;
    });
  }
  var filteredReorderItems = marketReorderItems;
  if (layout === 'grid') {
    return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(MarketCategoryChips, {
      activeCategory: activeMarketCategory,
      setActiveCategory: setActiveMarketCategory,
      onOpenFilter: function () {
        setShowMarketFilter(true);
      },
      onSearchClick: onSearchClick
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '8px 16px 0'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 4
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
      style: {
        fontFamily: 'var(--font-headline)',
        fontSize: 20,
        fontWeight: 'var(--fw-bold)',
        color: '#232323',
        margin: 0,
        lineHeight: 1.3
      }
    }, "Order it again this week"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 13,
        color: '#666'
      }
    }, "Based on your past orders")), /*#__PURE__*/React.createElement("button", {
      style: {
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: '4px 0',
        fontFamily: 'var(--font-body)',
        fontSize: 14,
        fontWeight: 'var(--fw-regular)',
        color: '#232323',
        textDecoration: 'underline',
        textUnderlineOffset: 2,
        whiteSpace: 'nowrap'
      }
    }, "Show more"))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 12,
        padding: '12px 16px 24px'
      }
    }, filteredReorderItems.map(function (item) {
      return /*#__PURE__*/React.createElement(AddOnCard, {
        key: item.id,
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
      });
    })), filteredProducts.length > 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '0 16px',
        marginBottom: 4
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start'
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
      style: {
        fontFamily: 'var(--font-headline)',
        fontSize: 20,
        fontWeight: 'var(--fw-bold)',
        color: '#232323',
        margin: 0,
        lineHeight: 1.3
      }
    }, activeMarketCategory ? activeMarketCategory : 'All Add-ons'), !activeMarketCategory && /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 13,
        color: '#666'
      }
    }, "Browse our full selection")), /*#__PURE__*/React.createElement("button", {
      style: {
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: '4px 0',
        fontFamily: 'var(--font-body)',
        fontSize: 14,
        fontWeight: 'var(--fw-regular)',
        color: '#232323',
        textDecoration: 'underline',
        textUnderlineOffset: 2,
        whiteSpace: 'nowrap'
      }
    }, "Show more"))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 12,
        padding: '12px 16px 24px'
      }
    }, filteredProducts.map(function (item) {
      return /*#__PURE__*/React.createElement(AddOnCard, {
        key: item.id,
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
      });
    }))), showMarketFilter && /*#__PURE__*/React.createElement(MarketSortFilterDrawer, {
      sortBy: marketSortBy,
      onSortChange: setMarketSortBy,
      selectedTags: marketSelectedTags,
      onToggleTag: toggleMarketTag,
      onClose: function () {
        setShowMarketFilter(false);
      }
    }));
  }

  // layout === 'feed' — ProductCard single-column
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(MarketCategoryChips, {
    activeCategory: activeMarketCategory,
    setActiveCategory: setActiveMarketCategory,
    onOpenFilter: function () {
      setShowMarketFilter(true);
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      padding: '8px 16px 24px'
    }
  }, filteredProducts.map(function (item) {
    var tallMeal = {
      id: item.id,
      name: item.name,
      subtitle: item.subtitle,
      img: item.img,
      surcharge: '$' + item.price.toFixed(2),
      time: item.time,
      tags: item.tags,
      label: item.label,
      labelColor: item.labelColor
    };
    return /*#__PURE__*/React.createElement(ProductCard, {
      key: item.id,
      meal: tallMeal,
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
    });
  })), showMarketFilter && /*#__PURE__*/React.createElement(MarketSortFilterDrawer, {
    sortBy: marketSortBy,
    onSortChange: setMarketSortBy,
    selectedTags: marketSelectedTags,
    onToggleTag: toggleMarketTag,
    onClose: function () {
      setShowMarketFilter(false);
    }
  }));
}

// ========== MARKET NESTED PAGE (full-screen overlay) ==========
function MarketNestedPage({
  isOpen,
  onClose,
  cart,
  onAdd,
  onRemove,
  onCartClick,
  totalItems,
  onSearchClick
}) {
  var [activeMarketCategory, setActiveMarketCategory] = useState(null);
  if (!isOpen) return null;
  var totalCartCount = totalItems;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'var(--color-page-bg)',
      zIndex: 1000,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--color-brand-green-500)',
      padding: '50px 16px 14px',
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
      color: '#FFFFFF',
      flex: 1,
      textAlign: 'center',
      paddingRight: 32
    }
  }, "Shop Add-ons")), /*#__PURE__*/React.createElement("div", {
    className: "scroll-area",
    style: {
      flex: 1,
      overflowY: 'auto',
      paddingBottom: 160
    }
  }, /*#__PURE__*/React.createElement(MarketContent, {
    cart: cart,
    onAdd: onAdd,
    onRemove: onRemove,
    layout: "grid",
    activeMarketCategory: activeMarketCategory,
    setActiveMarketCategory: setActiveMarketCategory,
    onSearchClick: onSearchClick
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 91,
      left: 8,
      right: 8,
      background: 'var(--color-elevation-level-2)',
      borderRadius: 'var(--radius-md)',
      padding: 8,
      boxShadow: 'var(--shadow-md)',
      zIndex: 1050
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onCartClick || onClose,
    style: {
      width: '100%',
      height: 48,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      background: 'transparent',
      color: 'var(--text-primary)',
      border: '1.5px solid var(--text-primary)',
      borderRadius: 'var(--radius-md)',
      fontFamily: 'var(--font-body)',
      fontWeight: 'var(--fw-bold)',
      fontSize: 16,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, Icons.cart(22, 'var(--text-primary)'), totalCartCount > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: -6,
      right: -10,
      minWidth: 18,
      height: 18,
      padding: '0 5px',
      background: 'var(--color-brand-green-500)',
      color: '#FFFFFF',
      borderRadius: 999,
      fontFamily: 'var(--font-body)',
      fontSize: 11,
      fontWeight: 'var(--fw-bold)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, totalCartCount)), /*#__PURE__*/React.createElement("span", null, "Review Order"))));
}
Object.assign(window, {
  MarketCategoryChips,
  MarketSortFilterDrawer,
  MarketContent,
  MarketNestedPage,
  AddOnCard
});