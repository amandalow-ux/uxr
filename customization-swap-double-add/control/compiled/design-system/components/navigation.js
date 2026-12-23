var {
  useState,
  useEffect,
  useRef
} = React;

// ========== WEEK NAVIGATION ==========
// Weeks the prototype can show. "editBy" is always 4 days before the delivery date.
var PROTOTYPE_WEEKS = [{
  title: 'July 2nd',
  editBy: 'Sat, June 28'
}, {
  title: 'July 9th',
  editBy: 'Sat, July 5'
}, {
  title: 'July 16th',
  editBy: 'Sat, July 12'
}, {
  title: 'July 23rd',
  editBy: 'Sat, July 19'
}, {
  title: 'July 30th',
  editBy: 'Sat, July 26'
}, {
  title: 'August 6th',
  editBy: 'Sat, August 2'
}];
function WeekNavigation({
  selectedIndex = 0,
  onSelect
}) {
  const drag = useDragScroll();
  const downX = useRef(0);
  const dragDistance = useRef(0);
  const weeks = [{
    dayLabel: 'Past\nDeliveries',
    isPast: true
  }].concat(PROTOTYPE_WEEKS.map(function (w, idx) {
    return {
      dayLabel: 'Wed',
      title: w.title,
      weekIndex: idx,
      selected: idx === selectedIndex
    };
  }));
  return /*#__PURE__*/React.createElement("div", {
    ref: drag.ref,
    onMouseDown: function (e) {
      downX.current = e.pageX;
      dragDistance.current = 0;
      drag.onMouseDown(e);
    },
    onMouseLeave: drag.onMouseLeave,
    onMouseUp: drag.onMouseUp,
    onMouseMove: function (e) {
      dragDistance.current = Math.max(dragDistance.current, Math.abs(e.pageX - downX.current));
      drag.onMouseMove(e);
    },
    style: {
      background: 'var(--color-brand-green-500)',
      padding: '10px 16px 10px',
      display: 'flex',
      gap: 8,
      overflowX: 'auto',
      alignItems: 'center',
      cursor: 'grab'
    },
    className: "h-scroll"
  }, weeks.map((w, i) => {
    if (w.isPast) {
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          flexShrink: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '4px 0',
          width: 68,
          height: 49,
          cursor: 'pointer'
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--fs-xs)',
          lineHeight: 'var(--lh-xs)',
          color: 'var(--color-neutral-fg-inverse)',
          textDecoration: 'underline',
          textAlign: 'center',
          whiteSpace: 'pre-line'
        }
      }, "Past", '\n', "Deliveries"));
    }
    const isSelected = w.selected;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      role: "button",
      tabIndex: 0,
      "aria-pressed": isSelected,
      onClick: function () {
        if (onSelect && dragDistance.current < 6) onSelect(w.weekIndex);
      },
      onKeyDown: function (e) {
        if ((e.key === 'Enter' || e.key === ' ') && onSelect) {
          e.preventDefault();
          onSelect(w.weekIndex);
        }
      },
      style: {
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4px 0',
        width: 120,
        height: 49,
        boxSizing: 'border-box',
        borderRadius: 'var(--radius-md)',
        background: isSelected ? 'var(--color-selected-bg-primary)' : 'transparent',
        border: !isSelected ? '1px solid var(--color-brand-border-subtle)' : 'none',
        cursor: 'pointer'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--fs-xs)',
        lineHeight: '16px',
        color: isSelected ? 'var(--color-neutral-fg-darkest)' : 'var(--color-neutral-fg-inverse)',
        textAlign: 'center'
      }
    }, w.dayLabel), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--fs-sm)',
        fontWeight: 'var(--fw-semibold)',
        lineHeight: '20px',
        color: isSelected ? 'var(--color-neutral-fg-darkest)' : 'var(--color-neutral-fg-inverse)',
        textAlign: 'center',
        whiteSpace: 'nowrap'
      }
    }, w.title));
  }));
}

// ========== CATEGORY TAB SECTION ==========
function CategoriesRow({
  activeCategory,
  setActiveCategory
}) {
  const categories = ["This Week's Menu", 'HelloFresh Market'];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      padding: '8px 0',
      background: 'var(--color-page-bg)'
    }
  }, categories.map(cat => /*#__PURE__*/React.createElement("button", {
    key: cat,
    onClick: () => setActiveCategory(cat),
    style: {
      background: 'transparent',
      border: 'none',
      padding: '4px 16px',
      cursor: 'pointer',
      flex: 1,
      textAlign: 'center',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-sm)',
      fontWeight: activeCategory === cat ? 'var(--fw-semibold)' : 'var(--fw-regular)',
      color: '#232323',
      borderBottom: activeCategory === cat ? '2px solid #232323' : '2px solid transparent'
    }
  }, cat)));
}

// ========== VISION NAVIGATION (Floating pill — concept prototypes) ==========
function VisionNavigation({
  onNavClick,
  activePage = 'menu',
  isHidden = false
}) {
  const items = [{
    icon: 'today',
    label: 'Today',
    page: 'today'
  }, {
    icon: 'cookbook',
    label: 'Cookbook',
    page: 'cookbook'
  }, {
    icon: 'store',
    label: 'Store',
    page: 'menu'
  }, {
    icon: 'orders',
    label: 'Orders',
    page: 'orders'
  }, {
    icon: 'profile',
    label: 'Profile',
    page: 'profile'
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 12,
      left: 8,
      right: 8,
      zIndex: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-around',
      alignItems: 'center',
      height: 56,
      background: '#EFE9DE',
      borderRadius: 28,
      border: '1px solid rgba(0,0,0,0.06)',
      boxShadow: '0 8px 32px rgba(0,0,0,0.08)'
    }
  }, items.map(item => {
    const isActive = item.page === activePage;
    return /*#__PURE__*/React.createElement("div", {
      key: item.label,
      onClick: () => !isActive && onNavClick && onNavClick(item.label),
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '8px 0',
        gap: 4,
        cursor: isActive ? 'default' : 'pointer',
        flex: 1
      }
    }, Icons[item.icon](24, isActive ? 'var(--text-primary, #000000)' : '#666666'), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        fontWeight: isActive ? 'var(--fw-semibold)' : 'var(--fw-medium)',
        color: isActive ? 'var(--text-primary, #000000)' : '#666666',
        textAlign: 'center'
      }
    }, item.label));
  })));
}

// ========== BAU NAVIGATION (Production HelloFresh) ==========
function BAUNavigation({
  onNavClick,
  activePage = 'home',
  isHidden = false
}) {
  const items = [{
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
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 20,
      opacity: isHidden ? 0 : 1,
      transform: isHidden ? 'translateY(100%)' : 'translateY(0)',
      transition: 'opacity 0.25s ease, transform 0.25s ease',
      pointerEvents: isHidden ? 'none' : 'auto'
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
  }, items.map(item => {
    const isActive = item.page === activePage;
    return /*#__PURE__*/React.createElement("div", {
      key: item.label,
      onClick: () => !isActive && onNavClick && onNavClick(item.label),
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
  })));
}

// ========== BOTTOM NAVIGATION (Meta — delegates to variant) ==========
function BottomNavigation({
  variant = 'bau',
  ...props
}) {
  if (variant === 'vision') return /*#__PURE__*/React.createElement(VisionNavigation, props);
  return /*#__PURE__*/React.createElement(BAUNavigation, props);
}

// === EXPOSE API ===
Object.assign(window, {
  WeekNavigation,
  CategoriesRow,
  VisionNavigation,
  BAUNavigation,
  BottomNavigation
});