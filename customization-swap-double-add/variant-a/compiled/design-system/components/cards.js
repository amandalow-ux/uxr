var {
  useState,
  useEffect,
  useRef
} = React;

// ========== SECONDARY BUTTON ==========
function SecondaryButton({
  onClick,
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      background: 'var(--btn-secondary-bg)',
      border: 'var(--btn-secondary-border)',
      borderRadius: 'var(--btn-secondary-radius)',
      color: 'var(--btn-secondary-color)',
      fontSize: 'var(--btn-secondary-font-size)',
      fontFamily: 'var(--font-body)',
      fontWeight: 'var(--btn-secondary-font-weight)',
      padding: 'var(--btn-secondary-padding)',
      cursor: 'pointer',
      transition: 'all 150ms var(--ease-ios-standard)',
      ...style
    },
    onMouseDown: e => {
      e.currentTarget.style.transform = 'scale(0.98)';
      e.currentTarget.style.opacity = '0.7';
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = 'scale(1)';
      e.currentTarget.style.opacity = '1';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'scale(1)';
      e.currentTarget.style.opacity = '1';
    }
  }, children);
}

// ========== SMALL ADD-ON CARD (compact 160px market card, fixed + button) ==========
// Prop interface: { item, onAdd, onCardClick }
// item shape: { id, name, img, price, originalPrice?, discount?, subtitle?, kcal? }
function SmallAddOnCard({
  item,
  onAdd,
  onCardClick
}) {
  var handleAdd = function (e) {
    e.stopPropagation();
    if (onAdd) onAdd();
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0,
      width: 160,
      background: '#FAF8F3',
      borderRadius: 10,
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      cursor: onCardClick ? 'pointer' : 'default'
    },
    onClick: onCardClick
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      aspectRatio: '1/1',
      position: 'relative',
      overflow: 'hidden',
      background: '#e8dcd0',
      borderRadius: '10px 10px 0 0'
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
  }), item.discount && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 8,
      left: 8,
      background: '#FDDDE6',
      color: '#8B0000',
      fontFamily: 'var(--font-body)',
      fontSize: 10,
      fontWeight: 700,
      padding: '2px 6px',
      borderRadius: 4,
      textTransform: 'uppercase',
      lineHeight: '16px'
    }
  }, "SALE"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 8,
      right: 8
    },
    onClick: function (e) {
      e.stopPropagation();
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: handleAdd,
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 32,
      height: 32,
      background: '#FAF8F3',
      border: '1px solid #000',
      borderRadius: 8,
      cursor: 'pointer',
      padding: 0
    }
  }, Icons.plus(14, '#000')))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '10px 10px 12px',
      display: 'flex',
      flexDirection: 'column',
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 'var(--fw-bold)',
      lineHeight: 1.25,
      color: '#111',
      display: '-webkit-box',
      WebkitLineClamp: 2,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    }
  }, item.name), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      marginTop: 6,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      fontWeight: 'var(--fw-bold)',
      color: item.discount ? '#8B0000' : '#111'
    }
  }, typeof item.price === 'number' ? '$' + item.price.toFixed(2) : item.price), item.originalPrice && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 11,
      color: '#999',
      textDecoration: 'line-through'
    }
  }, typeof item.originalPrice === 'number' ? '$' + item.originalPrice.toFixed(2) : item.originalPrice), item.discount && /*#__PURE__*/React.createElement("span", {
    style: {
      background: '#FDDDE6',
      color: '#8B0000',
      fontFamily: 'var(--font-body)',
      fontSize: 10,
      fontWeight: 700,
      padding: '1px 4px',
      borderRadius: 4,
      lineHeight: '16px'
    }
  }, item.discount))));
}

// ========== SMALL PRODUCT CARD (compact 160px swimlane card) ==========
// rank prop adds numbered badge (TopRated variant).
// Prop interface: { meal, quantity, onAdd, onRemove, onCardClick, isCustomized, rank }
function SmallProductCard({
  meal,
  quantity,
  onAdd,
  onRemove,
  onCardClick,
  isCustomized,
  rank
}) {
  var handleAdd = function (e) {
    e.stopPropagation();
    onAdd();
  };
  var handleRemove = function (e) {
    e.stopPropagation();
    onRemove();
  };
  var surchargeDisplay = meal.surcharge ? String(meal.surcharge).startsWith('$') ? '+' + meal.surcharge : '+$' + meal.surcharge : null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0,
      width: 160,
      background: quantity > 0 ? 'var(--color-card-selectable-bg)' : '#FAF8F3',
      borderRadius: 10,
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      cursor: onCardClick ? 'pointer' : 'default'
    },
    onClick: onCardClick
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      aspectRatio: '1/1',
      position: 'relative',
      overflow: 'hidden',
      background: '#e8dcd0',
      flexShrink: 0,
      borderRadius: '0 0 10px 10px'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: meal.img,
    loading: "lazy",
    alt: meal.name,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }), rank && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 8,
      left: 8,
      minWidth: 24,
      height: 24,
      padding: '0 6px',
      background: 'white',
      borderRadius: 6,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 1px 4px rgba(0,0,0,0.18)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      fontWeight: 700,
      color: '#111',
      lineHeight: 1
    }
  }, rank)), isCustomized && /*#__PURE__*/React.createElement("button", {
    onClick: onCardClick,
    style: {
      position: 'absolute',
      bottom: 8,
      left: 8,
      width: 32,
      height: 24,
      background: '#EFE9DE',
      border: 'none',
      borderRadius: 4,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      padding: 0
    }
  }, Icons.swap(14, '#232323')), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 8,
      right: 8
    },
    onClick: function (e) {
      e.stopPropagation();
    }
  }, /*#__PURE__*/React.createElement(CardStepper, {
    quantity: quantity,
    onAdd: onAdd,
    onRemove: onRemove,
    size: 32,
    collapseAtZero: true
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '10px 10px 12px',
      display: 'flex',
      flexDirection: 'column',
      flex: 1,
      background: quantity > 0 ? 'var(--color-card-selectable-bg)' : undefined,
      borderRadius: '0 0 10px 10px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 'var(--fw-bold)',
      lineHeight: 1.25,
      color: '#111',
      display: '-webkit-box',
      WebkitLineClamp: 2,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    }
  }, meal.name), meal.time && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      color: '#6b6b6b',
      marginTop: 6
    }
  }, meal.time, /*#__PURE__*/React.createElement("span", {
    style: {
      margin: '0 4px'
    }
  }, "\xB7"), meal.kcal, meal.protein && /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    style: {
      margin: '0 4px'
    }
  }, "\xB7"), meal.protein)), surchargeDisplay && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 3,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 700,
      color: '#111'
    }
  }, surchargeDisplay), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 400,
      color: '#777'
    }
  }, "/serving"))));
}

// ========== CARD STEPPER (3-cell number stepper for card CTA) ==========
// collapseAtZero: qty=0 → single [+] button; qty>0 → full [−][N][+]
// disableAtZero:  always shows full stepper; minus is dimmed/inert at qty=0
function CardStepper({
  quantity,
  onAdd,
  onRemove,
  controlTarget = false,
  size = 32,
  collapseAtZero = false,
  disableAtZero = false
}) {
  var handleAdd = function (e) {
    e.stopPropagation();
    onAdd();
  };
  var handleRemove = function (e) {
    e.stopPropagation();
    onRemove();
  };
  var iconSize = Math.max(10, Math.round(size * 0.38));

  // Collapsed state: just a [+] button
  if (collapseAtZero && quantity === 0) {
    return /*#__PURE__*/React.createElement("button", {
      'data-control-plus': controlTarget ? '' : undefined,
      'aria-label': controlTarget ? 'Add Mediterranean Chicken Bowls' : undefined,
      onClick: handleAdd,
      style: {
        width: size,
        height: size,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--color-tall-card-stepper-cell-bg)',
        border: '1px solid var(--color-tall-card-stepper-border)',
        borderRadius: 8,
        cursor: 'pointer',
        padding: 0
      }
    }, Icons.plus(iconSize, '#232323'));
  }
  var minusDisabled = disableAtZero && quantity === 0;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("button", {
    'data-control-minus': controlTarget ? '' : undefined,
    'aria-label': controlTarget ? 'Remove one Mediterranean Chicken Bowls' : undefined,
    onClick: minusDisabled ? function (e) {
      e.stopPropagation();
    } : handleRemove,
    style: {
      width: size,
      height: size,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--color-tall-card-stepper-cell-bg)',
      border: '1px solid var(--color-tall-card-stepper-border)',
      borderRadius: '8px 0 0 8px',
      cursor: minusDisabled ? 'not-allowed' : 'pointer',
      padding: 0,
      opacity: minusDisabled ? 0.35 : 1
    }
  }, Icons.minus(iconSize, '#232323')), /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--color-tall-card-stepper-count-bg)',
      borderTop: '1px solid var(--color-tall-card-stepper-border)',
      borderBottom: '1px solid var(--color-tall-card-stepper-border)',
      borderLeft: 'none',
      borderRight: 'none',
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 'var(--fw-bold)',
      color: 'var(--color-neutral-fg-default)'
    }
  }, quantity), /*#__PURE__*/React.createElement("button", {
    'data-control-plus': controlTarget ? '' : undefined,
    'aria-label': controlTarget ? 'Add Mediterranean Chicken Bowls' : undefined,
    onClick: handleAdd,
    style: {
      width: size,
      height: size,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--color-tall-card-stepper-cell-bg)',
      border: '1px solid var(--color-tall-card-stepper-border)',
      borderRadius: '0 8px 8px 0',
      cursor: 'pointer',
      padding: 0
    }
  }, Icons.plus(iconSize, '#232323')));
}

// ========== PRODUCT CARD (full-width BAU recipe card) ==========
// Prop interface: { meal, quantity, onAdd, onRemove, onCardClick, variant, videoSrc, rank }
// variant="recipe" (default): shows macros + tags. variant="addon": hides them.
function ProductCard({
  meal,
  quantity,
  onAdd,
  onRemove,
  onCardClick,
  variant = 'recipe',
  videoSrc,
  rank
}) {
  var handleAdd = function (e) {
    e.stopPropagation();
    onAdd();
  };
  var handleRemove = function (e) {
    e.stopPropagation();
    onRemove();
  };
  var [showVideo, setShowVideo] = React.useState(!!videoSrc);
  var isControlMeal = String(meal.id) === '2';
  var displayName = isControlMeal ? ControlState.selectedTitle(quantity) : meal.name;
  var subtitle = isControlMeal ? ControlState.selectedSubtitle(quantity) : (meal.subtitle || meal.description || null);
  var surchargeDisplay = meal.surcharge ? String(meal.surcharge).startsWith('+') ? meal.surcharge : String(meal.surcharge).startsWith('$') ? '+' + meal.surcharge : '+$' + meal.surcharge : meal.price && meal.price !== 'Included' ? meal.price : null;
  return /*#__PURE__*/React.createElement("div", {
    'data-control-target': meal.name === 'Mediterranean Chicken Bowls' ? '' : undefined,
    role: meal.name === 'Mediterranean Chicken Bowls' ? 'link' : undefined,
    tabIndex: meal.name === 'Mediterranean Chicken Bowls' ? 0 : undefined,
    'aria-label': isControlMeal ? 'Open ' + displayName : undefined,
    onClick: onCardClick,
    style: {
      background: quantity > 0 ? 'var(--color-tall-card-selected-bg)' : 'var(--color-tall-card-bg)',
      borderRadius: 8,
      overflow: 'hidden',
      cursor: onCardClick ? 'pointer' : 'default',
      transition: 'background 0.2s ease'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: videoSrc ? undefined : 202,
      aspectRatio: videoSrc ? '1 / 1' : undefined,
      overflow: 'hidden',
      borderRadius: 8
    }
  }, videoSrc && showVideo ? /*#__PURE__*/React.createElement("video", {
    src: videoSrc,
    autoPlay: true,
    muted: true,
    loop: true,
    playsInline: true,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  }) : /*#__PURE__*/React.createElement("img", {
    src: meal.img,
    loading: "lazy",
    alt: displayName,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    },
    onError: function (e) {
      e.target.style.display = 'none';
    }
  })), videoSrc && /*#__PURE__*/React.createElement("div", {
    onClick: function (e) {
      e.stopPropagation();
    },
    style: {
      position: 'absolute',
      bottom: 8,
      right: 8,
      display: 'flex',
      gap: 4,
      padding: 4,
      background: 'rgba(0, 0, 0, 0.7)',
      borderRadius: 12
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function (e) {
      e.stopPropagation();
      setShowVideo(true);
    },
    style: {
      width: 40,
      height: 40,
      borderRadius: 8,
      background: showVideo ? 'rgba(255,255,255,0.15)' : 'transparent',
      border: showVideo ? '2px solid white' : '2px solid transparent',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      padding: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "white"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8 5v14l11-7L8 5z"
  }))), /*#__PURE__*/React.createElement("button", {
    onClick: function (e) {
      e.stopPropagation();
      setShowVideo(false);
    },
    style: {
      width: 40,
      height: 40,
      borderRadius: 8,
      overflow: 'hidden',
      background: !showVideo ? 'rgba(255,255,255,0.15)' : 'transparent',
      border: !showVideo ? '2px solid white' : '2px solid transparent',
      cursor: 'pointer',
      padding: 0
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: meal.img,
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  }))), isControlMeal && ControlState.hasCustomization(quantity) && /*#__PURE__*/React.createElement("span", {
    'data-control-customized-badge': '',
    role: 'img',
    'aria-label': 'Customized',
    style: {
      position: 'absolute',
      top: rank ? 34 : 8,
      left: 8,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '0 4px',
      background: '#EFE9DE',
      borderRadius: 4,
      height: 16,
      zIndex: 2
    }
  }, /*#__PURE__*/React.createElement("img", { src: 'assets/icons/customized_filled_16.svg', width: 16, height: 16, alt: '' })), rank && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 10,
      left: 10,
      background: 'white',
      borderRadius: 7,
      padding: '3px 9px',
      fontSize: 13,
      fontWeight: 700,
      color: '#111',
      boxShadow: '0 1px 4px rgba(0,0,0,0.18)'
    }
  }, rank), meal.label && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 8,
      transform: 'translateY(25%)',
      background: quantity > 0 ? 'var(--color-tall-card-selected-bg)' : 'var(--color-tall-card-bg)',
      padding: '2px 3px',
      borderRadius: 6,
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: meal.label === 'SALE' ? '#FDDDE6' : 'var(--color-tall-card-label-bg)',
      color: meal.label === 'SALE' ? '#8B0000' : 'var(--color-tall-card-label-fg)',
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      fontWeight: 'var(--fw-bold)',
      textTransform: 'uppercase',
      padding: '0 4px',
      borderRadius: 4,
      lineHeight: '16px'
    }
  }, meal.label))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: meal.label ? '12px 8px 0 8px' : '8px 8px 0 8px',
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      fontWeight: 'var(--fw-bold)',
      lineHeight: '24px',
      color: 'var(--color-neutral-fg-default)'
    }
  }, displayName), subtitle && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      fontWeight: 'var(--fw-regular)',
      lineHeight: '16px',
      color: 'var(--color-neutral-fg-default)',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, subtitle)), variant === 'recipe' && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      fontWeight: 'var(--fw-regular)',
      color: 'var(--color-neutral-fg-default)',
      display: 'flex',
      alignItems: 'center',
      gap: 4
    }
  }, meal.time && /*#__PURE__*/React.createElement("span", null, meal.time), meal.time && meal.kcal && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 3,
      height: 3,
      borderRadius: '50%',
      background: 'var(--color-neutral-fg-default)',
      flexShrink: 0
    }
  }), meal.kcal && /*#__PURE__*/React.createElement("span", null, meal.kcal), meal.kcal && meal.protein && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 3,
      height: 3,
      borderRadius: '50%',
      background: 'var(--color-neutral-fg-default)',
      flexShrink: 0
    }
  }), meal.protein && /*#__PURE__*/React.createElement("span", null, meal.protein)), meal.tags && meal.tags.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 4,
      maxHeight: 16,
      overflow: 'hidden'
    }
  }, meal.tags.map(function (tag) {
    return /*#__PURE__*/React.createElement("span", {
      key: tag,
      style: {
        background: 'var(--color-tall-card-tag-bg)',
        padding: '0 4px',
        borderRadius: 4,
        fontFamily: 'var(--font-body)',
        fontSize: 12,
        fontWeight: 'var(--fw-bold)',
        color: 'var(--color-tall-card-tag-fg)',
        lineHeight: '16px',
        whiteSpace: 'nowrap'
      }
    }, tag);
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 8px 12px 8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, surchargeDisplay && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      fontWeight: 'var(--fw-bold)',
      color: meal.discount ? '#8B0000' : 'var(--color-neutral-fg-default)'
    }
  }, surchargeDisplay), variant !== 'addon' && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      fontWeight: 'var(--fw-regular)',
      color: '#656565'
    }
  }, "/serving")), variant === 'addon' && meal.originalPrice && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 11,
      color: 'var(--text-secondary, #6B6B6B)',
      textDecoration: 'line-through'
    }
  }, typeof meal.originalPrice === 'number' ? '$' + meal.originalPrice.toFixed(2) : meal.originalPrice), variant === 'addon' && meal.discount && /*#__PURE__*/React.createElement("span", {
    style: {
      background: '#FDDDE6',
      color: '#8B0000',
      fontFamily: 'var(--font-body)',
      fontSize: 10,
      fontWeight: 'var(--fw-bold)',
      padding: '1px 5px',
      borderRadius: 4,
      lineHeight: '16px'
    }
  }, meal.discount)), quantity > 0 && variant !== 'addon' && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      fontWeight: 'var(--fw-regular)',
      color: '#656565'
    }
  }, quantity * 2, " servings")), /*#__PURE__*/React.createElement("div", {
    onClick: function (e) {
      e.stopPropagation();
    }
  }, /*#__PURE__*/React.createElement(CardStepper, {
    quantity: quantity,
    onAdd: onAdd,
    onRemove: onRemove,
    controlTarget: meal.name === 'Mediterranean Chicken Bowls',
    collapseAtZero: true
  }))));
}

// ========== DARK STEPPER (legacy — kept for backwards compat) ==========
function DarkStepper({
  quantity,
  onAdd,
  onRemove,
  surcharge
}) {
  var servings = quantity * 2;
  var subLabel = surcharge ? '(' + servings + ' servings +$' + Number(surcharge).toFixed(2) + ')' : '(' + servings + ' servings)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#232323',
      borderRadius: 8,
      height: 40,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onRemove,
    style: {
      width: 40,
      height: 40,
      background: 'none',
      border: 'none',
      color: 'white',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, Icons.minus(16, 'white')), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      lineHeight: 1.2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'white',
      fontSize: 12,
      fontWeight: 700
    }
  }, quantity, " in your box"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,0.7)',
      fontSize: 10,
      fontWeight: 400
    }
  }, subLabel)), /*#__PURE__*/React.createElement("button", {
    onClick: onAdd,
    style: {
      width: 40,
      height: 40,
      background: 'none',
      border: 'none',
      color: 'white',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, Icons.plus(16, 'white')));
}

// ========== SMALL STEPPER (compact, for Your Meals cards) ==========
function SmallStepper({
  quantity,
  onAdd,
  onRemove
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onRemove,
    style: {
      width: 32,
      height: 32,
      background: '#EFE9DE',
      border: '1px solid #232323',
      borderRadius: '8px 0 0 8px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 0
    }
  }, Icons.minus(12, '#232323')), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      background: '#FAF8F3',
      borderTop: '1px solid #232323',
      borderBottom: '1px solid #232323',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 700,
      color: '#242424'
    }
  }, quantity), /*#__PURE__*/React.createElement("button", {
    onClick: onAdd,
    style: {
      width: 32,
      height: 32,
      background: '#EFE9DE',
      border: '1px solid #232323',
      borderRadius: '0 8px 8px 0',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 0
    }
  }, Icons.plus(12, '#232323')));
}

// ========== YOUR MEALS CARD (preselections / selections) ==========
// Prop interface: { meal, quantity, onAdd, onRemove, onCardClick, isCustomized }
function YourMealsCard({
  meal,
  quantity,
  onAdd,
  onRemove,
  onCardClick,
  isCustomized
}) {
  return /*#__PURE__*/React.createElement("div", {
    onClick: function () {
      if (onCardClick) onCardClick(meal);
    },
    style: {
      flexShrink: 0,
      width: 260,
      border: '1px solid #232323',
      borderRadius: 8,
      background: '#FFFFFF',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: 190,
      position: 'relative',
      overflow: 'hidden',
      background: '#E0D9CB',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: meal.img,
    loading: "lazy",
    alt: meal.name,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }), isCustomized && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 8,
      right: 8,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '6px 12px',
      borderRadius: 999,
      background: '#FFFFFF',
      color: '#232323',
      fontSize: 13,
      fontWeight: 600,
      boxShadow: '0 1px 3px rgba(0,0,0,0.15)',
      pointerEvents: 'none'
    }
  }, Icons.swap(14, '#232323'), /*#__PURE__*/React.createElement("span", null, "Customized"))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '10px 12px',
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 14,
      fontWeight: 'var(--fw-bold)',
      lineHeight: 1.2,
      color: '#111',
      display: '-webkit-box',
      WebkitLineClamp: 2,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    }
  }, meal.name), meal.subtitle && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      color: '#666',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, meal.subtitle), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 3,
      fontSize: 11,
      color: '#333'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "./assets/images/recipes/clock_filled_16.png",
    width: "10",
    height: "10",
    alt: ""
  }), meal.time), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 3,
      fontSize: 11,
      color: '#333'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "./assets/images/recipes/flame_filled_16.png",
    width: "10",
    height: "10",
    alt: ""
  }), meal.kcal), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 3,
      fontSize: 11,
      color: '#067A46',
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "./assets/images/recipes/muscle_protein_filled_16.png",
    width: "10",
    height: "10",
    alt: ""
  }), meal.protein)), meal.tags && meal.tags.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 4
    }
  }, meal.tags.map(function (tag, i) {
    return /*#__PURE__*/React.createElement("span", {
      key: tag,
      style: {
        background: i === 0 ? '#bbf06a' : '#f0f0ec',
        color: i === 0 ? '#1a4d2a' : '#333',
        fontSize: 10,
        fontWeight: 'var(--fw-bold)',
        padding: '2px 8px',
        borderRadius: 20
      }
    }, tag);
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      padding: '8px 12px 12px'
    },
    onClick: function (e) {
      e.stopPropagation();
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 0
    }
  }, meal.surcharge && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: '#242424'
    }
  }, "+$", Number(meal.surcharge).toFixed(2)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: '#656565'
    }
  }, "/serving")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: '#656565'
    }
  }, (quantity || 1) * 2, " servings")), quantity > 0 ? /*#__PURE__*/React.createElement(SmallStepper, {
    quantity: quantity,
    onAdd: onAdd,
    onRemove: onRemove
  }) : /*#__PURE__*/React.createElement("button", {
    onClick: onAdd,
    style: {
      background: '#EFE9DE',
      border: '1px solid #232323',
      borderRadius: 8,
      padding: '7px 20px',
      fontSize: 13,
      fontWeight: 'var(--fw-bold)',
      cursor: 'pointer',
      fontFamily: 'var(--font-body)'
    }
  }, "Add"))));
}

// === EXPOSE PUBLIC API ===
Object.assign(window, {
  SecondaryButton,
  SmallAddOnCard,
  SmallProductCard,
  CardStepper,
  DarkStepper,
  ProductCard,
  YourMealsCard
});
