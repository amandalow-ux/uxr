var {
  useState,
  useEffect,
  useRef
} = React;

// ========== FILTER DROPDOWN COMPONENTS ==========
function FilterDropdown({
  section,
  selectedFilters,
  onToggleFilter,
  onOpenDrawer,
  sortBy,
  onSortChange
}) {
  // Handle sortBy filter - now opens drawer like other filters
  if (section.key === 'sortBy') {
    const isActive = sortBy !== 'Recommended';
    const displayText = isActive ? sortBy : section.shortTitle;
    return /*#__PURE__*/React.createElement("button", {
      onClick: () => onOpenDrawer(section),
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: isActive ? '6px 8px 6px 12px' : '6px 12px',
        background: isActive ? 'var(--color-brand-primary)' : 'var(--color-elevation-level-1)',
        border: '1px solid #7d7561',
        borderRadius: 999,
        cursor: 'pointer',
        whiteSpace: 'nowrap',
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--fs-sm)',
        fontWeight: 'var(--fw-regular)',
        lineHeight: 'var(--lh-sm)',
        color: isActive ? 'var(--color-neutral-fg-default)' : '#232323',
        flexShrink: 0,
        minWidth: 'fit-content',
        maxWidth: '150px',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }
    }, displayText, isActive && /*#__PURE__*/React.createElement("div", {
      style: {
        marginLeft: '4px',
        background: 'var(--color-neutral-fg-default)',
        borderRadius: '50%',
        width: '16px',
        height: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--color-neutral-fg-inverse)',
        fontSize: '10px',
        lineHeight: 1,
        fontWeight: 'var(--fw-semibold)'
      }
    }, "1")), /*#__PURE__*/React.createElement("svg", {
      width: "8",
      height: "8",
      viewBox: "0 0 8 8",
      style: {
        opacity: 0.7,
        marginLeft: '4px'
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: "M2 3L4 5L6 3",
      stroke: "currentColor",
      strokeWidth: "1",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      fill: "none"
    })));
  }

  // Count selected filters — for dishType pill, also count cuisine selections
  const cuisineSection = section.key === 'dishType' ? FILTER_SECTIONS.find(s => s.key === 'cuisine') : null;
  const selectedCount = [...section.options.filter(option => selectedFilters.includes(option)), ...(cuisineSection ? cuisineSection.options.filter(option => selectedFilters.includes(option)) : [])].length;
  const isActive = selectedCount > 0;
  return /*#__PURE__*/React.createElement("button", {
    onClick: () => onOpenDrawer(section),
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: isActive ? '6px 8px 6px 12px' : '6px 12px',
      background: isActive ? 'var(--color-brand-primary)' : 'var(--color-elevation-level-1)',
      border: '1px solid #7d7561',
      borderRadius: 999,
      cursor: 'pointer',
      whiteSpace: 'nowrap',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-sm)',
      fontWeight: 'var(--fw-regular)',
      lineHeight: 'var(--lh-sm)',
      color: isActive ? 'var(--color-neutral-fg-default)' : '#232323',
      flexShrink: 0,
      gap: 4,
      minWidth: 'fit-content'
    }
  }, section.shortTitle, isActive && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 16,
      height: 16,
      background: 'var(--color-badge-positive-bg)',
      color: 'var(--color-badge-fg)',
      borderRadius: '50%',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-xs)',
      fontWeight: 'var(--fw-bold)',
      lineHeight: 1,
      marginLeft: 4
    }
  }, selectedCount), /*#__PURE__*/React.createElement("svg", {
    width: "8",
    height: "8",
    viewBox: "0 0 8 8",
    style: {
      opacity: 0.7
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2 3L4 5L6 3",
    stroke: "currentColor",
    strokeWidth: "1",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none"
  })));
}

// ========== SORT & FILTER DRAWER ==========
function FilterSection({
  title,
  options,
  selected,
  onToggle,
  single
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 12
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      fontWeight: 'var(--fw-bold)',
      color: 'var(--color-neutral-fg-default)',
      marginBottom: 12
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 8
    }
  }, options.map(opt => {
    const isSelected = single ? selected === opt : selected.includes(opt);
    return /*#__PURE__*/React.createElement("button", {
      key: opt,
      onClick: () => onToggle(opt),
      style: {
        background: isSelected ? 'var(--color-brand-primary)' : 'transparent',
        color: isSelected ? 'var(--color-neutral-fg-default)' : 'var(--color-neutral-fg-default)',
        border: '1px solid var(--color-neutral-fg-default)',
        borderRadius: 999,
        padding: '8px 14px',
        fontSize: 14,
        fontFamily: 'var(--font-body)',
        cursor: 'pointer',
        lineHeight: 1.2
      }
    }, opt);
  })));
}

// ========== SORT DRAWER ==========
function SortDrawer({
  section,
  sortBy,
  onSortChange,
  onClose
}) {
  const handleReset = () => onSortChange('Recommended');
  return /*#__PURE__*/React.createElement(DrawerShell, {
    onClose: onClose
  }, handleClose => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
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
  }, section.title), /*#__PURE__*/React.createElement("button", {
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
    options: section.options,
    selected: sortBy,
    onToggle: onSortChange,
    single: true
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--color-divider)',
      padding: '12px 16px',
      display: 'flex',
      gap: 12,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: handleReset,
    style: {
      flex: 1,
      padding: '12px 16px',
      background: 'transparent',
      border: '1px solid var(--color-neutral-fg-default)',
      borderRadius: 8,
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 'var(--fw-semibold)',
      color: 'var(--color-neutral-fg-default)',
      cursor: 'pointer'
    }
  }, "Reset sort"), /*#__PURE__*/React.createElement("button", {
    onClick: handleClose,
    style: {
      flex: 1,
      padding: '12px 16px',
      background: 'var(--color-neutral-fg-default)',
      border: 'none',
      borderRadius: 8,
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 'var(--fw-semibold)',
      color: 'var(--color-neutral-fg-inverse)',
      cursor: 'pointer'
    }
  }, "Apply"))));
}

// ========== CATEGORY FILTER DRAWER (REUSES SortFilterDrawer PATTERN) ==========
function CategoryFilterDrawer({
  section,
  selectedFilters,
  onToggleFilter,
  onClose
}) {
  const handleClearSection = () => {
    section.options.forEach(option => {
      if (selectedFilters.includes(option)) onToggleFilter(option);
    });
  };
  return /*#__PURE__*/React.createElement(DrawerShell, {
    onClose: onClose
  }, handleClose => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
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
  }, section.title), /*#__PURE__*/React.createElement("button", {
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
      padding: 0,
      transition: 'transform 150ms var(--ease-ios-standard)'
    },
    onMouseDown: e => e.target.style.transform = 'scale(0.95)',
    onMouseUp: e => e.target.style.transform = 'scale(1)',
    onMouseLeave: e => e.target.style.transform = 'scale(1)'
  }, Icons.close(24, 'var(--color-neutral-fg-default)'))), /*#__PURE__*/React.createElement("div", {
    className: "scroll-area",
    style: {
      overflowY: 'auto',
      flex: '0 1 auto',
      padding: '0 16px'
    }
  }, /*#__PURE__*/React.createElement(FilterSection, {
    options: section.options,
    selected: selectedFilters,
    onToggle: onToggleFilter,
    single: false
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      color: '#666',
      lineHeight: 1.5,
      marginBottom: 4
    }
  }, "Please be aware that some of the recipes and ingredients may contain allergens. Please refer to the product packaging for the most up-to-date information on allergens and traces of allergens.")), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--color-divider)',
      padding: '12px 16px',
      display: 'flex',
      gap: 12,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(SecondaryButton, {
    onClick: handleClearSection,
    style: {
      flex: 1
    }
  }, "Reset filters"), /*#__PURE__*/React.createElement("button", {
    onClick: handleClose,
    style: {
      flex: 1,
      padding: '12px 16px',
      background: 'var(--color-neutral-fg-default)',
      border: 'none',
      borderRadius: 8,
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 'var(--fw-semibold)',
      color: 'var(--color-neutral-fg-inverse)',
      cursor: 'pointer'
    }
  }, "Apply"))));
}

// ========== FOOD TYPE FILTER DRAWER (COMBINES DISH TYPE AND CUISINE) ==========
function FoodTypeFilterDrawer({
  selectedFilters,
  onToggleFilter,
  onClose
}) {
  const cuisineSection = FILTER_SECTIONS.find(section => section.key === 'cuisine');
  const dishTypeSection = FILTER_SECTIONS.find(section => section.key === 'dishType');
  const handleClearBothSections = () => {
    [...cuisineSection.options, ...dishTypeSection.options].forEach(option => {
      if (selectedFilters.includes(option)) onToggleFilter(option);
    });
  };
  return /*#__PURE__*/React.createElement(DrawerShell, {
    onClose: onClose
  }, handleClose => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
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
  }, "Food Type"), /*#__PURE__*/React.createElement("button", {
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
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 16,
      fontWeight: 'var(--fw-semibold)',
      color: 'var(--color-neutral-fg-default)',
      margin: '0 0 12px 0'
    }
  }, "Cuisine"), /*#__PURE__*/React.createElement(FilterSection, {
    options: cuisineSection.options,
    selected: selectedFilters,
    onToggle: onToggleFilter,
    single: false
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 16,
      fontWeight: 'var(--fw-semibold)',
      color: 'var(--color-neutral-fg-default)',
      margin: '0 0 12px 0'
    }
  }, "Dish type"), /*#__PURE__*/React.createElement(FilterSection, {
    options: dishTypeSection.options,
    selected: selectedFilters,
    onToggle: onToggleFilter,
    single: false
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      color: '#666',
      lineHeight: 1.5,
      marginBottom: 16
    }
  }, "Please be aware that some of the recipes and ingredients may contain allergens. Please refer to the product packaging for the most up-to-date information on allergens and traces of allergens.")), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--color-divider)',
      padding: '12px 16px',
      display: 'flex',
      gap: 12,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(SecondaryButton, {
    onClick: handleClearBothSections,
    style: {
      flex: 1
    }
  }, "Reset filters"), /*#__PURE__*/React.createElement("button", {
    onClick: handleClose,
    style: {
      flex: 1,
      padding: '12px 16px',
      background: 'var(--color-neutral-fg-default)',
      border: 'none',
      borderRadius: 8,
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 'var(--fw-semibold)',
      color: 'var(--color-neutral-fg-inverse)',
      cursor: 'pointer'
    }
  }, "Apply"))));
}

// ========== COMPREHENSIVE SORT & FILTER DRAWER ==========
function SortFilterDrawer({
  selectedFilters,
  onToggleFilter,
  onClose,
  sortBy,
  onSortChange
}) {
  const handleClearAll = () => {
    onSortChange('Recommended');
    selectedFilters.forEach(filter => onToggleFilter(filter));
  };
  const sortOptions = ['Recommended', 'Popular', 'Rating', 'Cooking Time', 'Calories'];
  return /*#__PURE__*/React.createElement(DrawerShell, {
    onClose: onClose,
    maxHeight: "calc(100% - 160px)"
  }, handleClose => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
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
    options: sortOptions,
    selected: sortBy,
    onToggle: onSortChange,
    single: true
  }), FILTER_SECTIONS.map(section => /*#__PURE__*/React.createElement(FilterSection, {
    key: section.key,
    title: section.title,
    options: section.options,
    selected: selectedFilters,
    onToggle: onToggleFilter,
    single: false
  }))), /*#__PURE__*/React.createElement("div", {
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
  }, "Apply"))));
}

// ========== FILTER TAGS ROW ==========
function FilterTagsRow({
  onOpenSortFilter,
  hasActiveFilters,
  selectedFilters,
  onToggleFilter,
  onOpenCategoryDrawer,
  getDynamicFilterOrder,
  sortBy,
  onSortChange,
  onSearchClick
}) {
  const drag = useDragScroll();
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      padding: '4px 0 4px 16px',
      gap: 8,
      width: '100%',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onSearchClick,
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 32,
      height: 32,
      background: 'var(--color-elevation-level-1)',
      border: '1px solid #232323',
      borderRadius: 8,
      cursor: 'pointer',
      flexShrink: 0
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
    onClick: onOpenSortFilter,
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 32,
      height: 32,
      background: 'var(--color-elevation-level-1)',
      border: '1px solid #232323',
      borderRadius: 8,
      cursor: 'pointer',
      flexShrink: 0
    }
  }, Icons.sort(24, '#232323'), hasActiveFilters && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -3,
      right: -3,
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: 'var(--color-badge-positive-bg)',
      border: '1.5px solid var(--color-page-bg)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "h-scroll",
    ref: drag.ref,
    onMouseDown: drag.onMouseDown,
    onMouseLeave: drag.onMouseLeave,
    onMouseUp: drag.onMouseUp,
    onMouseMove: drag.onMouseMove,
    style: {
      display: 'flex',
      gap: 8,
      overflowX: 'auto',
      flex: 1,
      cursor: 'grab',
      minWidth: 0,
      paddingRight: 16
    }
  }, React.useMemo(() => {
    const dynamicOrder = getDynamicFilterOrder ? getDynamicFilterOrder() : ['dishType', 'cuisine', 'mainProtein', 'dietary', 'sortBy', 'avoid', 'cookingTime'];
    const orderedSections = dynamicOrder.map(key => FILTER_SECTIONS.find(section => section.key === key)).filter(Boolean).filter(section => section.key !== 'cuisine');
    return orderedSections.map(section => /*#__PURE__*/React.createElement(FilterDropdown, {
      key: section.key,
      section: section,
      selectedFilters: selectedFilters,
      onToggleFilter: onToggleFilter,
      onOpenDrawer: () => onOpenCategoryDrawer(section.key),
      sortBy: sortBy,
      onSortChange: onSortChange
    }));
  }, [selectedFilters, getDynamicFilterOrder])))));
}

// === EXPOSE API ===
Object.assign(window, {
  FilterDropdown,
  FilterSection,
  SortDrawer,
  CategoryFilterDrawer,
  FoodTypeFilterDrawer,
  SortFilterDrawer,
  FilterTagsRow
});