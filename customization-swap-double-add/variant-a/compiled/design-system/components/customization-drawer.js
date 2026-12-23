var {
  useState,
  useEffect
} = React;

// ========== CUSTOMIZATION DRAWER ==========
// Bottom-sheet triggered on first "+" add of a customizable meal from the menu.
// Data-driven via window.mealCustomizations[meal.id] (data/customizations.js).
// Props: { meal, isOpen, onClose, onAdd }
// onAdd receives: { swapId, double, addOns } — or null if no config found.
// See CLAUDE.md > Customization System for business rules and data shapes.
function CustomizationDrawer({
  meal,
  isOpen,
  onClose,
  onAdd
}) {
  var [selectedSwap, setSelectedSwap] = useState(null);
  var [doubleSelected, setDoubleSelected] = useState(false);
  var [selectedAddOns, setSelectedAddOns] = useState({});
  useEffect(function () {
    if (meal && window.mealCustomizations && window.mealCustomizations[meal.id]) {
      var cfg = window.mealCustomizations[meal.id];
      var defaultOpt = cfg.swapOptions.find(function (o) {
        return o.isDefault;
      }) || cfg.swapOptions[0];
      setSelectedSwap(defaultOpt ? defaultOpt.id : null);
      setDoubleSelected(false);
      setSelectedAddOns({});
    }
  }, [meal && meal.id]);
  if (!isOpen || !meal) return null;
  var cfg = window.mealCustomizations ? window.mealCustomizations[meal.id] : null;

  // No config: pass through immediately
  if (!cfg) {
    onAdd(null);
    onClose();
    return null;
  }

  // Surcharge calculation
  var selectedOpt = cfg.swapOptions.find(function (o) {
    return o.id === selectedSwap;
  });
  var swapDelta = selectedOpt ? doubleSelected && selectedOpt.doubleDelta ? (selectedOpt.delta || 0) + selectedOpt.doubleDelta : selectedOpt.delta || 0 : 0;
  var addonDelta = Object.keys(selectedAddOns).reduce(function (sum, id) {
    if (!selectedAddOns[id]) return sum;
    var ad = cfg.addOns ? cfg.addOns.find(function (a) {
      return a.id === id;
    }) : null;
    return sum + (ad ? ad.delta : 0);
  }, 0);
  var totalSurcharge = swapDelta + addonDelta;
  var handleAddToBox = function () {
    onAdd({
      swapId: selectedSwap,
      double: doubleSelected,
      addOns: Object.keys(selectedAddOns).filter(function (id) {
        return selectedAddOns[id];
      })
    });
  };
  var toggleAddOn = function (id) {
    setSelectedAddOns(function (prev) {
      var next = Object.assign({}, prev);
      next[id] = !prev[id];
      return next;
    });
  };
  return React.createElement(DrawerShell, {
    onClose: onClose,
    size: 'large'
  }, function (handleClose) {
    return React.createElement(React.Fragment, null,
    // Scrollable content
    React.createElement('div', {
      style: {
        overflowY: 'auto',
        flex: 1,
        scrollbarWidth: 'none'
      }
    },
    // Header
    React.createElement('div', {
      style: {
        padding: '12px 16px 0'
      }
    }, React.createElement('h2', {
      style: {
        fontFamily: 'var(--font-headline)',
        fontSize: 'var(--fs-lg)',
        fontWeight: 'var(--fw-bold)',
        color: '#242424',
        margin: '0 0 12px'
      }
    }, "Make it your own!"),
    // Recipe info card
    React.createElement('div', {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        borderRadius: 10,
        padding: '10px 12px',
        marginBottom: 20,
        background: '#fff'
      }
    }, React.createElement('div', {
      style: {
        width: 72,
        height: 72,
        borderRadius: 8,
        overflow: 'hidden',
        flexShrink: 0,
        background: '#E8E3DA'
      }
    }, meal.img && React.createElement('img', {
      src: meal.img,
      alt: meal.name,
      style: {
        width: '100%',
        height: '100%',
        objectFit: 'cover'
      },
      onError: function (e) {
        e.target.style.display = 'none';
      }
    })), React.createElement('div', {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, React.createElement('div', {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--fs-sm)',
        fontWeight: 'var(--fw-bold)',
        color: '#242424',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }
    }, meal.name), meal.subtitle && React.createElement('div', {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--fs-xs)',
        color: '#656565',
        marginTop: 2
      }
    }, meal.subtitle)), React.createElement('svg', {
      width: 16,
      height: 16,
      viewBox: '0 0 16 16',
      fill: 'none',
      style: {
        flexShrink: 0
      }
    }, React.createElement('path', {
      d: 'M6 4L10 8L6 12',
      stroke: '#9E9E9E',
      strokeWidth: 1.5,
      strokeLinecap: 'round',
      strokeLinejoin: 'round'
    })))),
    // Customize section
    React.createElement('div', {
      style: {
        padding: '0 16px 20px'
      }
    },
    // Section header row
    React.createElement('div', {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 4
      }
    }, React.createElement('div', {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 6
      }
    }, React.createElement('svg', {
      width: 18,
      height: 18,
      viewBox: '0 0 20 20',
      fill: 'none'
    }, React.createElement('path', {
      d: 'M3 17L5 7L10 2L15 7L17 17H3Z',
      stroke: '#232323',
      strokeWidth: 1.5,
      strokeLinecap: 'round',
      strokeLinejoin: 'round'
    }), React.createElement('path', {
      d: 'M7 12L10 9L13 12',
      stroke: '#232323',
      strokeWidth: 1.5,
      strokeLinecap: 'round',
      strokeLinejoin: 'round'
    })), React.createElement('span', {
      style: {
        fontFamily: 'var(--font-headline)',
        fontSize: 'var(--fs-lg)',
        fontWeight: 'var(--fw-bold)',
        color: '#242424'
      }
    }, 'Customize your recipe')), totalSurcharge > 0 && React.createElement('span', {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--fs-sm)',
        fontWeight: 'var(--fw-bold)',
        color: '#242424'
      }
    }, '+$' + totalSurcharge.toFixed(2))), React.createElement('p', {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--fs-sm)',
        color: '#454545',
        margin: '0 0 14px'
      }
    }, 'Swap one ingredient (optional). For 2 servings.'),
    // Swap options radio list
    React.createElement('div', {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 8
      }
    }, cfg.swapOptions.map(function (opt, idx) {
      var isSelected = selectedSwap === opt.id && !doubleSelected;
      var isDoubleSelected = selectedSwap === opt.id && doubleSelected;
      var isFirst = idx === 0;
      return React.createElement(React.Fragment, {
        key: opt.id
      },
      // Standard row
      React.createElement('div', {
        onClick: function () {
          setSelectedSwap(opt.id);
          setDoubleSelected(false);
        },
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '9px 0',
          background: 'transparent',
          cursor: 'pointer'
        }
      },
      // Radio
      React.createElement('div', {
        style: {
          width: 20,
          height: 20,
          borderRadius: '50%',
          flexShrink: 0,
          border: isSelected ? '6px solid #232323' : '1.5px solid #242424',
          boxSizing: 'border-box'
        }
      }),
      // Image
      React.createElement('div', {
        style: {
          width: 44,
          height: 44,
          borderRadius: 6,
          overflow: 'hidden',
          background: '#E8E3DA',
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
      // Text — title + weight+price on same line
      React.createElement('div', {
        style: {
          flex: 1,
          minWidth: 0
        }
      }, React.createElement('div', {
        style: {
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--fs-sm)',
          fontWeight: 'var(--fw-bold)',
          color: '#242424'
        }
      }, opt.title), React.createElement('div', {
        style: {
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--fs-xs)',
          color: '#656565',
          marginTop: 1
        }
      }, isFirst ? opt.weight : opt.weight + '  ' + (opt.delta > 0 ? '+$' + opt.delta.toFixed(2) + ' per serving' : 'Included'))),
      // Default tag (first item only)
      isFirst && React.createElement('span', {
        style: {
          background: '#353535',
          color: '#fff',
          fontSize: 10,
          fontWeight: 700,
          padding: '3px 7px',
          borderRadius: 4,
          fontFamily: 'var(--font-body)',
          flexShrink: 0
        }
      }, 'Default')),
      // Double portion row (only for options with doubleDelta)
      opt.doubleDelta != null && React.createElement('div', {
        key: opt.id + '-double',
        onClick: function () {
          setSelectedSwap(opt.id);
          setDoubleSelected(true);
        },
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '9px 0',
          background: 'transparent',
          cursor: 'pointer'
        }
      }, React.createElement('div', {
        style: {
          width: 20,
          height: 20,
          borderRadius: '50%',
          flexShrink: 0,
          border: isDoubleSelected ? '6px solid #232323' : '1.5px solid #242424',
          boxSizing: 'border-box'
        }
      }), React.createElement('div', {
        style: {
          width: 44,
          height: 44,
          borderRadius: 6,
          overflow: 'hidden',
          background: '#E8E3DA',
          flexShrink: 0
        }
      }, opt.image && React.createElement('img', {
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
      })), React.createElement('div', {
        style: {
          flex: 1,
          minWidth: 0
        }
      }, React.createElement('div', {
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 6
        }
      }, React.createElement('span', {
        style: {
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--fs-sm)',
          fontWeight: 'var(--fw-bold)',
          color: '#242424'
        }
      }, '2 x ' + opt.title), React.createElement('span', {
        style: {
          background: '#E0D9CB',
          color: '#232323',
          fontSize: 10,
          fontWeight: 700,
          padding: '2px 6px',
          borderRadius: 4,
          fontFamily: 'var(--font-body)'
        }
      }, 'Double')), opt.doubleWeight && React.createElement('div', {
        style: {
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--fs-xs)',
          color: '#656565',
          marginTop: 1
        }
      }, opt.doubleWeight + '  +$' + ((opt.delta || 0) + opt.doubleDelta).toFixed(2) + ' per serving'))));
    })),
    // Disclaimer
    React.createElement('p', {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--fs-sm)',
        color: '#454545',
        margin: '12px 0 0'
      }
    }, 'Customization surcharges are added to the premium meal surcharge.')),
    // Tastes even better with (add-ons)
    cfg.addOns && cfg.addOns.length > 0 && React.createElement('div', {
      style: {
        paddingBottom: 24
      }
    }, React.createElement('h3', {
      style: {
        fontFamily: 'var(--font-headline)',
        fontSize: 'var(--fs-lg)',
        fontWeight: 'var(--fw-bold)',
        color: '#242424',
        margin: '0 0 12px',
        padding: '0 16px'
      }
    }, 'Tastes even better with'), React.createElement('div', {
      style: {
        display: 'flex',
        gap: 10,
        overflowX: 'auto',
        scrollbarWidth: 'none',
        padding: '0 16px'
      }
    }, cfg.addOns.map(function (addon) {
      var isChecked = selectedAddOns[addon.id] === true;
      return React.createElement('div', {
        key: addon.id,
        onClick: function () {
          toggleAddOn(addon.id);
        },
        style: {
          width: 136,
          minWidth: 136,
          flexShrink: 0,
          border: isChecked ? '1.5px solid #232323' : '1px solid #D2D2D2',
          borderRadius: 8,
          overflow: 'hidden',
          background: '#fff',
          cursor: 'pointer'
        }
      }, React.createElement('div', {
        style: {
          position: 'relative',
          height: 92,
          background: '#E8E3DA'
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
          width: 20,
          height: 20,
          borderRadius: 4,
          border: isChecked ? 'none' : '1.5px solid #fff',
          background: isChecked ? '#232323' : 'rgba(255,255,255,0.85)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }
      }, isChecked && React.createElement('svg', {
        width: 12,
        height: 12,
        viewBox: '0 0 12 12',
        fill: 'none'
      }, React.createElement('path', {
        d: 'M2 6L5 9L10 3',
        stroke: '#fff',
        strokeWidth: 2,
        strokeLinecap: 'round',
        strokeLinejoin: 'round'
      })))), React.createElement('div', {
        style: {
          padding: '8px 10px 10px'
        }
      }, React.createElement('div', {
        style: {
          fontFamily: 'var(--font-headline)',
          fontSize: 14,
          fontWeight: 'var(--fw-bold)',
          color: '#242424',
          marginBottom: 4
        }
      }, addon.name), React.createElement('div', null, React.createElement('span', {
        style: {
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--fs-sm)',
          fontWeight: 'var(--fw-bold)',
          color: '#242424'
        }
      }, '+$' + addon.delta.toFixed(2)), React.createElement('span', {
        style: {
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--fs-xs)',
          color: '#656565',
          marginLeft: 3
        }
      }, 'per serving'))));
    })), React.createElement('p', {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--fs-xs)',
        color: '#656565',
        margin: '8px 0 0',
        padding: '0 16px'
      }
    }, "You'll receive the right amount to go with the recipe."))),
    // Fixed CTA footer
    React.createElement('div', {
      style: {
        background: '#E0D9CB',
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexShrink: 0
      }
    }, React.createElement('div', null, React.createElement('div', {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--fs-sm)',
        fontWeight: 'var(--fw-bold)',
        color: '#242424'
      }
    }, totalSurcharge > 0 ? '+$' + totalSurcharge.toFixed(2) : 'No extra charge'), React.createElement('div', {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--fs-xs)',
        color: '#656565'
      }
    }, 'per serving')), React.createElement('button', {
      onClick: function () {
        handleAddToBox();
        handleClose();
      },
      style: {
        background: '#000',
        color: '#fff',
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--fs-sm)',
        fontWeight: 'var(--fw-bold)',
        border: 'none',
        borderRadius: 8,
        padding: '11px 24px',
        cursor: 'pointer'
      }
    }, 'Add to box')));
  });
}

// === EXPOSE API ===
Object.assign(window, {
  CustomizationDrawer
});