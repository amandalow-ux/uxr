// ══════════════════════════════════════════════════════════════════
// food-profile-page.js — Food preferences form ("Meals matched to your taste")
//
// Props: { onBack }
// Sections: Your Diet (dropdown), Household (adults/kids steppers),
//   Dietary Habits (Exclude, Proteins, Flavors), Goals (Personal, Nutrition),
//   Cooking Preferences (Cuisine, Dish type, Cooking style)
// 8 inline bottom drawers for each preference category
// Data source: window.DIET_TYPES, EXCLUSIONS, PROTEINS_ALL, etc. from data/food-profile.js
// Features: dirty-state save footer, Toast notification, unsaved-changes Dialog
// ══════════════════════════════════════════════════════════════════

var {
  useState,
  useEffect,
  useRef,
  useCallback
} = React;

// ── Helpers ───────────────────────────────────────────────────────────────────

function getProteinList(dietType) {
  var ids = PROTEINS_BY_DIET[dietType] || PROTEINS_BY_DIET['default'];
  return ids.map(function (id) {
    return PROTEINS_ALL.find(function (p) {
      return p.id === id;
    });
  }).filter(Boolean);
}

// Returns comma-separated tag string or empty
function buildTagSummary(selections, dataArray) {
  if (!selections || !dataArray) return '';
  var ids = Array.isArray(selections) ? selections : Object.keys(selections).filter(function (k) {
    return selections[k] === 'up';
  });
  return ids.map(function (id) {
    var item = dataArray.find(function (d) {
      return d.id === id;
    });
    return item ? item.label : id;
  }).join(', ');
}

// ── Tag overflow row — Zest colored Tag style (rectangular, lime) ─────────────
function TagOverflowRow({
  tags,
  maxVisible
}) {
  maxVisible = maxVisible || 2;
  if (!tags || tags.length === 0) return null;
  var visible = tags.slice(0, maxVisible);
  var overflow = tags.length - maxVisible;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6,
      marginTop: 8
    }
  }, visible.map(function (tag) {
    return /*#__PURE__*/React.createElement("span", {
      key: tag,
      style: {
        background: '#BBF06A',
        color: '#242424',
        fontSize: 13,
        fontFamily: 'var(--font-body)',
        fontWeight: 700,
        padding: '6px 12px',
        borderRadius: 4
      }
    }, tag);
  }), overflow > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      background: '#E0D9CB',
      color: '#676767',
      fontSize: 13,
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      padding: '6px 12px',
      borderRadius: 4
    }
  }, "+", overflow));
}

// ── Section card wrapper ──────────────────────────────────────────────────────
function FPCard({
  icon,
  title,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 16,
      padding: '16px 16px 8px',
      margin: '0 16px 16px',
      boxShadow: '0 1px 4px rgba(0,0,0,0.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-brand-default, #067A46)'
    }
  }, icon), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 17,
      fontWeight: 700,
      color: 'var(--text-primary, #000)'
    }
  }, title)), children);
}

// ── Expandable menu row — each is its own rounded card ───────────────────────
function FPMenuRow({
  label,
  tags,
  onOpen,
  isLast
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onOpen,
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      width: '100%',
      padding: '14px 16px',
      background: 'var(--color-elevation-level-1, #EFE9DE)',
      border: 'none',
      cursor: 'pointer',
      borderRadius: 12,
      marginBottom: isLast ? 0 : 8,
      textAlign: 'left',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      fontWeight: 500,
      color: 'var(--text-primary, #000)'
    }
  }, label), tags && tags.length > 0 && /*#__PURE__*/React.createElement(TagOverflowRow, {
    tags: tags,
    maxVisible: 2
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-secondary, #6B6B6B)',
      flexShrink: 0,
      marginLeft: 8,
      marginTop: 2
    }
  }, Icons.chevronRight(18, 'currentColor')));
}

// ── Inline stepper row ────────────────────────────────────────────────────────
function HouseholdRow({
  label,
  value,
  onAdd,
  onRemove,
  isLast
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '12px 0',
      borderBottom: isLast ? 'none' : '1px solid var(--color-border-default, #E8E4DC)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      fontWeight: 500,
      color: 'var(--text-primary, #000)'
    }
  }, label), /*#__PURE__*/React.createElement(CardStepper, {
    quantity: value,
    onAdd: onAdd,
    onRemove: onRemove,
    size: 36,
    disableAtZero: true
  }));
}

// ── Shared drawer header (title + circular close button) ─────────────────────
function FPDrawerHeader({
  title,
  onClose
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '4px 16px 16px',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 20,
      fontWeight: 700,
      margin: 0,
      color: '#1A1A1A',
      flex: 1,
      paddingRight: 12
    }
  }, title), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      width: 32,
      height: 32,
      borderRadius: '50%',
      background: '#F5F0E8',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, Icons.close(16, '#232323')));
}

// ── Thumbs up/down row (proteins, flavors) ────────────────────────────────────
// thumbSize: button diameter; iconSize: SVG size; showBorder: row separator
function ThumbsRow({
  item,
  vote,
  onVote,
  showImage,
  imageStyle,
  thumbSize,
  iconSize,
  showBorder
}) {
  thumbSize = thumbSize || 48;
  iconSize = iconSize || 22;
  var hasBorder = showBorder !== false;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      padding: '10px 0',
      borderBottom: hasBorder ? '1px solid var(--color-border-default, #E8E4DC)' : 'none'
    }
  }, showImage && item.img && /*#__PURE__*/React.createElement("img", {
    src: item.img,
    alt: item.label,
    style: imageStyle || {
      width: 56,
      height: 56,
      borderRadius: 8,
      objectFit: 'cover',
      marginRight: 14
    }
  }), showImage && !item.img && item.emoji && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 40,
      marginRight: 14,
      width: 56,
      textAlign: 'center',
      lineHeight: 1
    }
  }, item.emoji), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontFamily: 'var(--font-body)',
      fontSize: 17,
      fontWeight: 700,
      color: 'var(--text-primary, #000)'
    }
  }, item.label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function () {
      onVote(item.id, vote === 'up' ? null : 'up');
    },
    style: {
      width: thumbSize,
      height: thumbSize,
      borderRadius: '50%',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: vote === 'up' ? '#BBF06A' : '#EFE9DE',
      transition: 'background 150ms'
    }
  }, Icons.thumbUp(iconSize, vote === 'up' ? '#000' : '#676767')), /*#__PURE__*/React.createElement("button", {
    onClick: function () {
      onVote(item.id, vote === 'down' ? null : 'down');
    },
    style: {
      width: thumbSize,
      height: thumbSize,
      borderRadius: '50%',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: vote === 'down' ? '#FDDEDE' : '#EFE9DE',
      transition: 'background 150ms'
    }
  }, Icons.thumbDown(iconSize, vote === 'down' ? '#C0392B' : '#676767'))));
}

// ── Exclusions drawer ─────────────────────────────────────────────────────────
function ExclusionsDrawer({
  onClose,
  selected,
  onChange
}) {
  function toggle(id) {
    if (id === 'none') {
      onChange(['none']);
      return;
    }
    var withoutNone = selected.filter(function (s) {
      return s !== 'none';
    });
    if (selected.includes(id)) {
      onChange(withoutNone.filter(function (s) {
        return s !== id;
      }));
    } else {
      onChange(withoutNone.concat(id));
    }
  }
  var items = EXCLUSIONS.filter(function (e) {
    return e.id !== 'none';
  });
  var isNone = selected.includes('none') || selected.length === 0;
  return /*#__PURE__*/React.createElement(DrawerShell, {
    onClose: onClose,
    size: "large"
  }, function (handleClose) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        overflowY: 'auto',
        flex: 1,
        WebkitOverflowScrolling: 'touch'
      },
      className: "scroll-area"
    }, /*#__PURE__*/React.createElement(FPDrawerHeader, {
      title: "Any ingredients you'd like to avoid?",
      onClose: handleClose
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '0 16px 24px'
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function () {
        toggle('none');
      },
      style: {
        display: 'block',
        width: '100%',
        padding: '12px 16px',
        marginBottom: 12,
        background: isNone ? '#BBF06A' : '#F5F0E8',
        border: '1.5px solid ' + (isNone ? '#067A46' : 'transparent'),
        borderRadius: 12,
        fontFamily: 'var(--font-body)',
        fontSize: 15,
        fontWeight: 600,
        cursor: 'pointer',
        textAlign: 'left'
      }
    }, "None"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 10,
        marginBottom: 16
      }
    }, items.map(function (item) {
      var isSelected = selected.includes(item.id);
      return /*#__PURE__*/React.createElement("button", {
        key: item.id,
        onClick: function () {
          toggle(item.id);
        },
        style: {
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '14px 8px',
          gap: 8,
          background: isSelected ? '#BBF06A' : '#F5F0E8',
          border: '1.5px solid ' + (isSelected ? '#067A46' : 'transparent'),
          borderRadius: 12,
          cursor: 'pointer'
        }
      }, item.img ? /*#__PURE__*/React.createElement("img", {
        src: item.img,
        alt: item.label,
        style: {
          width: 52,
          height: 52,
          objectFit: 'contain'
        }
      }) : /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 36
        }
      }, item.emoji), /*#__PURE__*/React.createElement("span", {
        style: {
          fontFamily: 'var(--font-body)',
          fontSize: 13,
          fontWeight: 600,
          textAlign: 'center',
          color: '#000'
        }
      }, item.label));
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        background: '#FFF8E1',
        borderRadius: 12,
        padding: '12px 14px',
        fontSize: 13,
        fontFamily: 'var(--font-body)',
        color: '#7B6000',
        lineHeight: 1.5
      }
    }, "Just a heads up. Some recipes in your menu may still include these ingredients. Check each recipe before you order.")));
  });
}

// ── Proteins drawer ───────────────────────────────────────────────────────────
function ProteinsDrawer({
  onClose,
  votes,
  onChange,
  dietType
}) {
  var proteins = getProteinList(dietType);
  function handleVote(id, val) {
    var next = Object.assign({}, votes);
    if (val === null) {
      delete next[id];
    } else {
      next[id] = val;
    }
    onChange(next);
  }
  return /*#__PURE__*/React.createElement(DrawerShell, {
    onClose: onClose,
    size: "large"
  }, function (handleClose) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        overflowY: 'auto',
        flex: 1,
        WebkitOverflowScrolling: 'touch'
      },
      className: "scroll-area"
    }, /*#__PURE__*/React.createElement(FPDrawerHeader, {
      title: "What proteins do you enjoy?",
      onClose: handleClose
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '0 16px 24px'
      }
    }, proteins.map(function (p, i) {
      return /*#__PURE__*/React.createElement(ThumbsRow, {
        key: p.id,
        item: p,
        vote: votes[p.id] || null,
        onVote: handleVote,
        showImage: true,
        showBorder: i < proteins.length - 1
      });
    })));
  });
}

// ── Flavors drawer ────────────────────────────────────────────────────────────
function FlavorsDrawer({
  onClose,
  votes,
  onChange
}) {
  function handleVote(id, val) {
    var next = Object.assign({}, votes);
    if (val === null) {
      delete next[id];
    } else {
      next[id] = val;
    }
    onChange(next);
  }
  return /*#__PURE__*/React.createElement(DrawerShell, {
    onClose: onClose,
    size: "large"
  }, function (handleClose) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        overflowY: 'auto',
        flex: 1,
        WebkitOverflowScrolling: 'touch'
      },
      className: "scroll-area"
    }, /*#__PURE__*/React.createElement(FPDrawerHeader, {
      title: "Any favorite flavors?",
      onClose: handleClose
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '0 16px 24px'
      }
    }, FLAVORS.map(function (f, i) {
      return /*#__PURE__*/React.createElement(ThumbsRow, {
        key: f.id,
        item: f,
        vote: votes[f.id] || null,
        onVote: handleVote,
        showImage: true,
        showBorder: i < FLAVORS.length - 1
      });
    })));
  });
}

// ── Image+thumbs card (shared by Cuisines + DishTypes) ────────────────────────
// Layout: image → label (centered) → thumb buttons (centered row)
function VoteCard({
  item,
  vote,
  onVote
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: item.img,
    alt: item.label,
    style: {
      width: '100%',
      aspectRatio: '4/3',
      objectFit: 'cover',
      display: 'block',
      borderRadius: 8
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 4px 12px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 14,
      fontWeight: 700,
      color: '#1A1A1A',
      textAlign: 'center',
      lineHeight: 1.3
    }
  }, item.label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function () {
      onVote(item.id, vote === 'up' ? null : 'up');
    },
    style: {
      width: 44,
      height: 44,
      borderRadius: '50%',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: vote === 'up' ? '#BBF06A' : '#EFE9DE',
      transition: 'background 150ms'
    }
  }, Icons.thumbUp(20, vote === 'up' ? '#000' : '#676767')), /*#__PURE__*/React.createElement("button", {
    onClick: function () {
      onVote(item.id, vote === 'down' ? null : 'down');
    },
    style: {
      width: 44,
      height: 44,
      borderRadius: '50%',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: vote === 'down' ? '#FDDEDE' : '#EFE9DE',
      transition: 'background 150ms'
    }
  }, Icons.thumbDown(20, vote === 'down' ? '#C0392B' : '#676767')))));
}

// ── Cuisines drawer ───────────────────────────────────────────────────────────
function CuisinesDrawer({
  onClose,
  votes,
  onChange
}) {
  function handleVote(id, val) {
    var next = Object.assign({}, votes);
    if (val === null) {
      delete next[id];
    } else {
      next[id] = val;
    }
    onChange(next);
  }
  return /*#__PURE__*/React.createElement(DrawerShell, {
    onClose: onClose,
    size: "large"
  }, function (handleClose) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        overflowY: 'auto',
        flex: 1,
        WebkitOverflowScrolling: 'touch'
      },
      className: "scroll-area"
    }, /*#__PURE__*/React.createElement(FPDrawerHeader, {
      title: "Any favorite cuisines?",
      onClose: handleClose
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '0 16px 24px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 12
      }
    }, CUISINES.map(function (c) {
      return /*#__PURE__*/React.createElement(VoteCard, {
        key: c.id,
        item: c,
        vote: votes[c.id] || null,
        onVote: handleVote
      });
    }))));
  });
}

// ── Dish types drawer ─────────────────────────────────────────────────────────
function DishTypesDrawer({
  onClose,
  votes,
  onChange
}) {
  function handleVote(id, val) {
    var next = Object.assign({}, votes);
    if (val === null) {
      delete next[id];
    } else {
      next[id] = val;
    }
    onChange(next);
  }
  return /*#__PURE__*/React.createElement(DrawerShell, {
    onClose: onClose,
    size: "large"
  }, function (handleClose) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        overflowY: 'auto',
        flex: 1,
        WebkitOverflowScrolling: 'touch'
      },
      className: "scroll-area"
    }, /*#__PURE__*/React.createElement(FPDrawerHeader, {
      title: "What kind of dinners do you love?",
      onClose: handleClose
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '0 16px 24px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 12
      }
    }, DISH_TYPES.map(function (d) {
      return /*#__PURE__*/React.createElement(VoteCard, {
        key: d.id,
        item: d,
        vote: votes[d.id] || null,
        onVote: handleVote
      });
    }))));
  });
}

// ── Cooking styles drawer ─────────────────────────────────────────────────────
function CookingStylesDrawer({
  onClose,
  selected,
  onChange
}) {
  function toggle(id) {
    if (selected.includes(id)) {
      onChange(selected.filter(function (s) {
        return s !== id;
      }));
    } else {
      onChange(selected.concat(id));
    }
  }
  return /*#__PURE__*/React.createElement(DrawerShell, {
    onClose: onClose,
    size: "large"
  }, function (handleClose) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        overflowY: 'auto',
        flex: 1,
        WebkitOverflowScrolling: 'touch'
      },
      className: "scroll-area"
    }, /*#__PURE__*/React.createElement(FPDrawerHeader, {
      title: "How do you like to cook?",
      onClose: handleClose
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '0 16px 24px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 12
      }
    }, COOKING_STYLES.map(function (s) {
      var isSelected = selected.includes(s.id);
      return /*#__PURE__*/React.createElement("button", {
        key: s.id,
        onClick: function () {
          toggle(s.id);
        },
        style: {
          display: 'flex',
          flexDirection: 'column',
          padding: 0,
          border: isSelected ? '2px solid #232323' : '2px solid transparent',
          background: '#F5F0E8',
          cursor: 'pointer',
          borderRadius: 12,
          overflow: 'hidden',
          textAlign: 'left'
        }
      }, /*#__PURE__*/React.createElement("img", {
        src: s.img,
        alt: s.label,
        style: {
          width: '100%',
          aspectRatio: '4/3',
          objectFit: 'cover',
          display: 'block'
        }
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          padding: '10px 12px'
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontFamily: 'var(--font-headline)',
          fontSize: 14,
          fontWeight: 700,
          color: '#1A1A1A',
          marginBottom: 3
        }
      }, s.label), /*#__PURE__*/React.createElement("div", {
        style: {
          fontFamily: 'var(--font-body)',
          fontSize: 12,
          color: '#676767',
          lineHeight: 1.3
        }
      }, s.description)));
    }))));
  });
}

// ── Goals drawer (personal or nutrition) ─────────────────────────────────────
function GoalsDrawer({
  onClose,
  title,
  items,
  selected,
  onChange
}) {
  function toggle(id) {
    if (selected.includes(id)) {
      onChange(selected.filter(function (s) {
        return s !== id;
      }));
    } else {
      onChange(selected.concat(id));
    }
  }
  return /*#__PURE__*/React.createElement(DrawerShell, {
    onClose: onClose,
    size: "large"
  }, function (handleClose) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        overflowY: 'auto',
        flex: 1,
        WebkitOverflowScrolling: 'touch'
      },
      className: "scroll-area"
    }, /*#__PURE__*/React.createElement(FPDrawerHeader, {
      title: title,
      onClose: handleClose
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '0 16px 24px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 8
      }
    }, items.map(function (item) {
      var isSelected = selected.includes(item.id);
      return /*#__PURE__*/React.createElement("button", {
        key: item.id,
        onClick: function () {
          toggle(item.id);
        },
        style: {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          padding: '14px 16px',
          background: isSelected ? '#BBF06A' : '#F5F0E8',
          border: '1.5px solid ' + (isSelected ? '#067A46' : 'transparent'),
          borderRadius: 12,
          cursor: 'pointer'
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          fontFamily: 'var(--font-body)',
          fontSize: 15,
          fontWeight: 500,
          color: '#000'
        }
      }, item.label), isSelected && Icons.check(18, '#067A46'));
    }))));
  });
}

// ── Main FoodProfilePage ──────────────────────────────────────────────────────
function FoodProfilePage({
  onBack
}) {
  var cartCtx = useCartContext();
  var [profile, setProfile] = useState(Object.assign({}, FOOD_PROFILE_DEFAULTS, {
    household: {
      adults: cartCtx.people || 2,
      kids: 0
    }
  }));
  var [hasChanges, setHasChanges] = useState(false);
  var [showToast, setShowToast] = useState(false);
  var [showUnsaved, setShowUnsaved] = useState(false);
  var toastTimer = useRef(null);

  // Which drawer is open
  var [openDrawer, setOpenDrawer] = useState(null);
  function markDirty() {
    setHasChanges(true);
  }
  function updateProfile(key, value) {
    setProfile(function (prev) {
      return Object.assign({}, prev, {
        [key]: value
      });
    });
    markDirty();
  }
  function updateHousehold(key, value) {
    setProfile(function (prev) {
      return Object.assign({}, prev, {
        household: Object.assign({}, prev.household, {
          [key]: Math.max(0, Math.min(10, value))
        })
      });
    });
    markDirty();
  }
  function handleSave() {
    setHasChanges(false);
    setShowToast(true);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(function () {
      setShowToast(false);
    }, 3000);
  }
  function handleBack() {
    if (hasChanges) {
      setShowUnsaved(true);
    } else {
      onBack();
    }
  }

  // Build tag arrays for section previews
  function getVotedUpLabels(votes, dataArray) {
    return Object.keys(votes).filter(function (k) {
      return votes[k] === 'up';
    }).map(function (k) {
      var item = dataArray.find(function (d) {
        return d.id === k;
      });
      return item ? item.label : k;
    });
  }
  var exclusionTags = profile.exclusions.includes('none') || profile.exclusions.length === 0 ? [] : profile.exclusions.map(function (id) {
    var ex = EXCLUSIONS.find(function (e) {
      return e.id === id;
    });
    return ex ? ex.label : id;
  });
  var proteinTags = getVotedUpLabels(profile.proteins, PROTEINS_ALL);
  var flavorTags = getVotedUpLabels(profile.flavors, FLAVORS);
  var cuisineTags = getVotedUpLabels(profile.cuisines, CUISINES);
  var dishTags = getVotedUpLabels(profile.dishTypes, DISH_TYPES);
  var cookingTags = profile.cookingStyles.map(function (id) {
    var s = COOKING_STYLES.find(function (c) {
      return c.id === id;
    });
    return s ? s.label : id;
  });
  var personalTags = profile.personalGoals.map(function (id) {
    var g = PERSONAL_GOALS.find(function (g) {
      return g.id === id;
    });
    return g ? g.label : id;
  });
  var nutritionTags = profile.nutritionGoals.map(function (id) {
    var g = NUTRITION_GOALS.find(function (g) {
      return g.id === id;
    });
    return g ? g.label : id;
  });
  var dietLabel = profile.dietType ? (DIET_TYPES.find(function (d) {
    return d.value === profile.dietType;
  }) || {}).label : null;
  var dietDesc = profile.dietType ? (DIET_TYPES.find(function (d) {
    return d.value === profile.dietType;
  }) || {}).description : null;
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
    onClick: handleBack,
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
  }, "Food profile")), /*#__PURE__*/React.createElement(Toast, {
    message: "Your food profile is updated.",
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
      padding: '24px 16px 0'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 22,
      fontWeight: 700,
      color: 'var(--text-primary, #000)',
      margin: '0 0 10px'
    }
  }, "Meals matched to your taste"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--text-secondary, #6B6B6B)',
      margin: '0 0 6px',
      lineHeight: 1.5
    }
  }, "Your food profile helps us set your meal picks and sort the menu by what's most relevant to you."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--text-secondary, #6B6B6B)',
      margin: '0 0 16px',
      lineHeight: 1.5
    }
  }, "You'll always have access to the full menu.")), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '0 0 20px'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "./assets/images/food-profile/hero.jpg",
    alt: "Food profile",
    style: {
      width: '100%',
      height: 180,
      objectFit: 'cover',
      display: 'block'
    }
  })), /*#__PURE__*/React.createElement(FPCard, {
    icon: Icons.foodDiet(24, 'var(--color-brand-default, #067A46)'),
    title: "Your diet"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      background: 'var(--color-page-bg, #F5F5F0)',
      borderRadius: 10,
      padding: '2px'
    }
  }, /*#__PURE__*/React.createElement("select", {
    value: profile.dietType || '',
    onChange: function (e) {
      updateProfile('dietType', e.target.value || null);
    },
    style: {
      width: '100%',
      padding: '13px 36px 13px 14px',
      background: 'transparent',
      border: 'none',
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      fontWeight: 500,
      color: profile.dietType ? 'var(--text-primary, #000)' : 'var(--text-secondary, #6B6B6B)',
      cursor: 'pointer',
      appearance: 'none',
      WebkitAppearance: 'none'
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "Diet type"), DIET_TYPES.map(function (d) {
    return /*#__PURE__*/React.createElement("option", {
      key: d.value,
      value: d.value
    }, d.label);
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      right: 12,
      top: '50%',
      transform: 'translateY(-50%)',
      pointerEvents: 'none'
    }
  }, Icons.chevronDown(16, '#6B6B6B'))), dietDesc && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      color: 'var(--text-secondary, #6B6B6B)',
      margin: '10px 0 0',
      lineHeight: 1.5,
      padding: '0 2px'
    }
  }, dietDesc)), /*#__PURE__*/React.createElement(FPCard, {
    icon: Icons.household(24, 'var(--color-brand-default, #067A46)'),
    title: "Household"
  }, /*#__PURE__*/React.createElement(HouseholdRow, {
    label: "Number of adults",
    value: profile.household.adults,
    onAdd: function () {
      updateHousehold('adults', profile.household.adults + 1);
    },
    onRemove: function () {
      updateHousehold('adults', profile.household.adults - 1);
    }
  }), /*#__PURE__*/React.createElement(HouseholdRow, {
    label: "Number of kids",
    value: profile.household.kids,
    onAdd: function () {
      updateHousehold('kids', profile.household.kids + 1);
    },
    onRemove: function () {
      updateHousehold('kids', profile.household.kids - 1);
    },
    isLast: true
  })), /*#__PURE__*/React.createElement(FPCard, {
    icon: Icons.dietaryHabits(24, 'var(--color-brand-default, #067A46)'),
    title: "Dietary habits"
  }, /*#__PURE__*/React.createElement(FPMenuRow, {
    label: "Exclude",
    tags: exclusionTags,
    onOpen: function () {
      setOpenDrawer('exclusions');
    }
  }), /*#__PURE__*/React.createElement(FPMenuRow, {
    label: "Proteins",
    tags: proteinTags,
    onOpen: function () {
      setOpenDrawer('proteins');
    }
  }), /*#__PURE__*/React.createElement(FPMenuRow, {
    label: "Flavors",
    tags: flavorTags,
    onOpen: function () {
      setOpenDrawer('flavors');
    },
    isLast: true
  })), /*#__PURE__*/React.createElement(FPCard, {
    icon: Icons.goals(24, 'var(--color-brand-default, #067A46)'),
    title: "Goals"
  }, /*#__PURE__*/React.createElement(FPMenuRow, {
    label: "Personal",
    tags: personalTags,
    onOpen: function () {
      setOpenDrawer('personal');
    }
  }), /*#__PURE__*/React.createElement(FPMenuRow, {
    label: "Nutrition",
    tags: nutritionTags,
    onOpen: function () {
      setOpenDrawer('nutrition');
    },
    isLast: true
  })), /*#__PURE__*/React.createElement(FPCard, {
    icon: Icons.cookingPrefs(24, 'var(--color-brand-default, #067A46)'),
    title: "Cooking preferences"
  }, /*#__PURE__*/React.createElement(FPMenuRow, {
    label: "Cuisine",
    tags: cuisineTags,
    onOpen: function () {
      setOpenDrawer('cuisines');
    }
  }), /*#__PURE__*/React.createElement(FPMenuRow, {
    label: "Dish type",
    tags: dishTags,
    onOpen: function () {
      setOpenDrawer('dish-types');
    }
  }), /*#__PURE__*/React.createElement(FPMenuRow, {
    label: "Cooking style",
    tags: cookingTags,
    onOpen: function () {
      setOpenDrawer('cooking-styles');
    },
    isLast: true
  }))), /*#__PURE__*/React.createElement("div", {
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
  }, "Save")), showUnsaved && /*#__PURE__*/React.createElement(Dialog, {
    isOpen: showUnsaved,
    headerText: "Unsaved changes",
    bodyText: "You have unsaved changes. What would you like to do?",
    confirmText: "Save",
    cancelText: "Discard",
    onConfirm: function () {
      handleSave();
      setShowUnsaved(false);
      onBack();
    },
    onCancel: function () {
      setShowUnsaved(false);
      setHasChanges(false);
      onBack();
    }
  }), openDrawer === 'exclusions' && /*#__PURE__*/React.createElement(ExclusionsDrawer, {
    onClose: function () {
      setOpenDrawer(null);
    },
    selected: profile.exclusions,
    onChange: function (v) {
      updateProfile('exclusions', v);
    }
  }), openDrawer === 'proteins' && /*#__PURE__*/React.createElement(ProteinsDrawer, {
    onClose: function () {
      setOpenDrawer(null);
    },
    votes: profile.proteins,
    onChange: function (v) {
      updateProfile('proteins', v);
    },
    dietType: profile.dietType
  }), openDrawer === 'flavors' && /*#__PURE__*/React.createElement(FlavorsDrawer, {
    onClose: function () {
      setOpenDrawer(null);
    },
    votes: profile.flavors,
    onChange: function (v) {
      updateProfile('flavors', v);
    }
  }), openDrawer === 'cuisines' && /*#__PURE__*/React.createElement(CuisinesDrawer, {
    onClose: function () {
      setOpenDrawer(null);
    },
    votes: profile.cuisines,
    onChange: function (v) {
      updateProfile('cuisines', v);
    }
  }), openDrawer === 'dish-types' && /*#__PURE__*/React.createElement(DishTypesDrawer, {
    onClose: function () {
      setOpenDrawer(null);
    },
    votes: profile.dishTypes,
    onChange: function (v) {
      updateProfile('dishTypes', v);
    }
  }), openDrawer === 'cooking-styles' && /*#__PURE__*/React.createElement(CookingStylesDrawer, {
    onClose: function () {
      setOpenDrawer(null);
    },
    selected: profile.cookingStyles,
    onChange: function (v) {
      updateProfile('cookingStyles', v);
    }
  }), openDrawer === 'personal' && /*#__PURE__*/React.createElement(GoalsDrawer, {
    onClose: function () {
      setOpenDrawer(null);
    },
    title: "What are your personal goals?",
    items: PERSONAL_GOALS,
    selected: profile.personalGoals,
    onChange: function (v) {
      updateProfile('personalGoals', v);
    }
  }), openDrawer === 'nutrition' && /*#__PURE__*/React.createElement(GoalsDrawer, {
    onClose: function () {
      setOpenDrawer(null);
    },
    title: "Any nutrition goals?",
    items: NUTRITION_GOALS,
    selected: profile.nutritionGoals,
    onChange: function (v) {
      updateProfile('nutritionGoals', v);
    }
  }));
}
Object.assign(window, {
  FoodProfilePage,
  TagOverflowRow,
  FPDrawerHeader,
  VoteCard
});