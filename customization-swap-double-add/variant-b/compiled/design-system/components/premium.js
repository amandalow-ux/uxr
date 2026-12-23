// Premium components: HorizontalCard + PremiumWidget
// Loaded after swimlanes.js; depends on useDragScroll (core.js) and Icons (icons.js)

var {
  useState,
  useRef,
  useEffect
} = React;

// ── HorizontalCard ───────────────────────────────────────────────────────────
// Horizontal card: 140×140 image left, content right.

function HorizontalCard({
  meal,
  quantity,
  onAdd,
  onRemove,
  onCardClick
}) {
  var handleAdd = function (e) {
    e.stopPropagation();
    onAdd();
  };
  var handleRemove = function (e) {
    e.stopPropagation();
    onRemove();
  };
  var isSelected = quantity > 0;
  var badgeLabel = meal.label ? meal.label.toUpperCase() : null;
  var surchargeDisplay = meal.surcharge ? '+$' + meal.surcharge.toFixed(2) : null;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onCardClick || undefined,
    style: {
      display: 'flex',
      flexDirection: 'row',
      gap: 12,
      background: 'var(--color-premium-card-bg)',
      borderRadius: 12,
      padding: 10,
      alignItems: 'stretch',
      cursor: onCardClick ? 'pointer' : 'default'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 140,
      height: 140,
      flexShrink: 0,
      borderRadius: 8,
      overflow: 'hidden',
      background: 'rgba(0,0,0,0.05)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: meal.img,
    alt: meal.name,
    loading: "lazy",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 8,
      right: 8
    },
    onClick: function (e) {
      e.stopPropagation();
    }
  }, quantity === 0 ? /*#__PURE__*/React.createElement("button", {
    onClick: handleAdd,
    style: {
      width: 40,
      height: 40,
      borderRadius: 8,
      background: 'var(--color-premium-card-bg)',
      border: '1px solid var(--color-premium-badge-bg)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
    }
  }, Icons.plus(14, '#000')) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 0,
      borderRadius: 8,
      overflow: 'hidden',
      border: '1px solid var(--color-premium-badge-bg)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: handleRemove,
    style: {
      width: 36,
      height: 36,
      background: 'var(--color-premium-card-bg)',
      border: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer'
    }
  }, Icons.minus(12, '#000')), /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: 28,
      height: 36,
      background: 'var(--color-premium-card-bg)',
      borderLeft: '1px solid var(--color-premium-badge-bg)',
      borderRight: '1px solid var(--color-premium-badge-bg)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 14,
      fontWeight: 700,
      color: '#000',
      padding: '0 4px'
    }
  }, quantity), /*#__PURE__*/React.createElement("button", {
    onClick: handleAdd,
    style: {
      width: 36,
      height: 36,
      background: 'var(--color-premium-card-bg)',
      border: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer'
    }
  }, Icons.plus(12, '#000'))))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      minWidth: 0,
      padding: '2px 0'
    }
  }, badgeLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-block',
      alignSelf: 'flex-start',
      fontSize: 10,
      fontWeight: 800,
      letterSpacing: '0.5px',
      textTransform: 'uppercase',
      color: '#fff',
      background: 'var(--color-premium-badge-bg)',
      padding: '4px 8px',
      borderRadius: 4,
      marginBottom: 6
    }
  }, badgeLabel), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 15,
      fontWeight: 800,
      color: '#1d1d1d',
      lineHeight: 1.25,
      marginBottom: 3
    }
  }, meal.name), meal.subtitle && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'rgba(29,29,29,0.6)',
      lineHeight: 1.3,
      marginBottom: 8,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, meal.subtitle), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6,
      marginBottom: 8,
      alignItems: 'center'
    }
  }, meal.time && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      color: '#1d1d1d',
      background: 'var(--color-premium-quote-bg)',
      padding: '3px 7px',
      borderRadius: 4,
      whiteSpace: 'nowrap'
    }
  }, meal.time), meal.kcal && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      color: 'rgba(29,29,29,0.7)',
      whiteSpace: 'nowrap'
    }
  }, meal.kcal), meal.protein && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      color: 'rgba(29,29,29,0.7)',
      whiteSpace: 'nowrap'
    }
  }, meal.protein)), surchargeDisplay && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      fontSize: 13,
      fontWeight: 800,
      color: '#1d1d1d'
    }
  }, surchargeDisplay, ' ', /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      color: 'rgba(29,29,29,0.6)'
    }
  }, "/serving"))));
}

// ── PremiumWidget ────────────────────────────────────────────────────────────
// Full-bleed dark green banner with mixed-media carousel + CTA.
// heroMedia: { type: 'video'|'image', src: string, poster?: string }

function PremiumWidget({
  meals,
  cart,
  onAdd,
  onRemove,
  onCardClick,
  onOpenPremiumPage,
  heroMedia,
  title,
  subtitle
}) {
  var scrollRef = useRef(null);
  var [atStart, setAtStart] = useState(true);
  var [atEnd, setAtEnd] = useState(false);
  var drag = useDragScroll();
  var _title = title || 'A cut above in flavour';
  var _subtitle = subtitle || 'Treat yourself to premium recipes featuring Sirloin or Ribeye steak.';
  var videoSrc = heroMedia && heroMedia.src ? heroMedia.src : 'https://c.stocksy.com/a/Zz8500/y2/1226209.mp4';
  var videoPoster = heroMedia && heroMedia.poster ? heroMedia.poster : meals && meals[0] ? meals[0].img : '';
  function updateArrows() {
    var el = scrollRef.current;
    if (!el) return;
    var max = el.scrollWidth - el.clientWidth;
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft >= max - 2);
  }
  useEffect(function () {
    updateArrows();
  }, []);
  function scrollPrev() {
    if (scrollRef.current) scrollRef.current.scrollBy({
      left: -260,
      behavior: 'smooth'
    });
  }
  function scrollNext() {
    if (scrollRef.current) scrollRef.current.scrollBy({
      left: 260,
      behavior: 'smooth'
    });
  }
  var arrowBtnStyle = function (disabled) {
    return {
      background: 'none',
      border: 'none',
      padding: 4,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: disabled ? 'default' : 'pointer',
      flexShrink: 0,
      opacity: disabled ? 0.3 : 1,
      transition: 'opacity 160ms ease'
    };
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1 / -1',
      marginLeft: -16,
      marginRight: -16,
      marginTop: 'var(--swimlane-gap)',
      marginBottom: 'var(--swimlane-gap)',
      background: 'var(--color-premium-bg)',
      paddingBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 12,
      padding: '20px 32px 0 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 22,
      fontWeight: 700,
      color: '#fff',
      margin: '0 0 6px',
      lineHeight: 1.2,
      letterSpacing: '-0.01em'
    }
  }, _title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'rgba(255,255,255,0.85)',
      margin: 0,
      lineHeight: 1.4
    }
  }, _subtitle)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexShrink: 0,
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: scrollPrev,
    disabled: atStart,
    style: arrowBtnStyle(atStart),
    "aria-label": "Previous"
  }, Icons.chevronLeft ? Icons.chevronLeft(16, '#fff') : /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#fff",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("polyline", {
    points: "15 18 9 12 15 6"
  }))), /*#__PURE__*/React.createElement("button", {
    onClick: scrollNext,
    disabled: atEnd,
    style: arrowBtnStyle(atEnd),
    "aria-label": "Next"
  }, Icons.chevronRight ? Icons.chevronRight(16, '#fff') : /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#fff",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("polyline", {
    points: "9 18 15 12 9 6"
  }))))), /*#__PURE__*/React.createElement("div", {
    ref: function (el) {
      scrollRef.current = el;
      drag.ref.current = el;
    },
    onMouseDown: drag.onMouseDown,
    onScroll: updateArrows,
    style: {
      display: 'flex',
      gap: 8,
      paddingTop: 16,
      paddingBottom: 16,
      overflowX: 'auto',
      overflowY: 'hidden',
      scrollSnapType: 'x proximity',
      WebkitOverflowScrolling: 'touch',
      msOverflowStyle: 'none',
      scrollbarWidth: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0,
      width: 24
    },
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0,
      width: 220,
      aspectRatio: '16/9',
      borderRadius: 12,
      overflow: 'hidden',
      scrollSnapAlign: 'start',
      background: '#000'
    }
  }, /*#__PURE__*/React.createElement("video", {
    src: videoSrc,
    poster: videoPoster,
    autoPlay: true,
    loop: true,
    muted: true,
    playsInline: true,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      width: 145,
      scrollSnapAlign: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 145,
      height: 145,
      borderRadius: 12,
      overflow: 'hidden',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "./assets/images/premium/pw-1.png",
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 145,
      height: 145,
      borderRadius: 12,
      overflow: 'hidden',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "./assets/images/premium/pw-2.png",
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0,
      width: 280,
      height: 298,
      borderRadius: 12,
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--color-premium-quote-bg)',
      scrollSnapAlign: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: 160,
      overflow: 'hidden',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "./assets/images/premium/pw-3.png",
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 16,
      flex: 1,
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      color: '#1d1d1d',
      lineHeight: 1.5,
      margin: 0,
      fontStyle: 'italic'
    }
  }, "\"This is one of the best things I have ever had on HelloFresh! The steak and seasoning were so on point\""))), /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      width: 145,
      scrollSnapAlign: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 145,
      height: 145,
      borderRadius: 12,
      overflow: 'hidden',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "./assets/images/premium/pw-4.png",
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  })), /*#__PURE__*/React.createElement("div", {
    onClick: onOpenPremiumPage,
    style: {
      width: 145,
      height: 145,
      borderRadius: 12,
      overflow: 'hidden',
      flexShrink: 0,
      position: 'relative',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "./assets/images/premium/pw-5.png",
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(0,0,0,0.55)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.2)',
      border: '1px solid rgba(255,255,255,0.6)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#fff",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 11,
      fontWeight: 700,
      color: '#fff',
      textAlign: 'center',
      lineHeight: 1.2
    }
  }, "View all recipes"))))), /*#__PURE__*/React.createElement("button", {
    onClick: onOpenPremiumPage,
    style: {
      display: 'block',
      width: 'calc(100% - 64px)',
      margin: '0 32px',
      padding: '14px 16px',
      background: 'transparent',
      border: '1.5px solid rgba(255,255,255,0.8)',
      borderRadius: 8,
      color: '#fff',
      fontFamily: 'var(--font-headline)',
      fontSize: 16,
      fontWeight: 700,
      letterSpacing: '0.01em',
      cursor: 'pointer',
      transition: 'background 160ms ease'
    },
    onMouseEnter: function (e) {
      e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
    },
    onMouseLeave: function (e) {
      e.currentTarget.style.background = 'transparent';
    }
  }, "Select your premium meals"));
}
Object.assign(window, {
  HorizontalCard,
  PremiumWidget
});