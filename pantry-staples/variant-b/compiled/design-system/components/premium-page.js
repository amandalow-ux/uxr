// PremiumPage — full-screen overlay for the premium recipes experience
// Depends on: HorizontalCard (premium.js), Icons (icons.js)

var {
  useState,
  useRef,
  useEffect,
  useCallback
} = React;
var REVIEWS = [{
  initials: 'CM',
  name: 'Carolyn M.',
  location: 'Portland, OR',
  avatarBg: '#bbf06a',
  quote: 'The grass-fed sirloin was absolutely incredible. Best HelloFresh meal I have ever made.',
  tag: 'Steak & Parmesan Potatoes'
}, {
  initials: 'JD',
  name: 'James D.',
  location: 'Austin, TX',
  avatarBg: '#f4c542',
  quote: 'Arrived so fresh and the seasoning packet was perfectly balanced. Will order again!',
  tag: 'Honey Dijon Dill Steak'
}, {
  initials: 'SR',
  name: 'Sofia R.',
  location: 'New York, NY',
  avatarBg: '#f78fb3',
  quote: 'My family loved every bite. The recipe was easy to follow and tasted restaurant quality.',
  tag: 'Beef Meatballs with Onion Gravy'
}, {
  initials: 'TK',
  name: 'Thomas K.',
  location: 'Chicago, IL',
  avatarBg: '#74b9ff',
  quote: 'Worth every penny of the surcharge. Absolutely delicious and impressive to serve guests.',
  tag: 'Hoisin Pork Tenderloin'
}, {
  initials: 'LW',
  name: 'Laura W.',
  location: 'Seattle, WA',
  avatarBg: '#a29bfe',
  quote: 'The protein was cooked perfectly and the sides complemented it beautifully.',
  tag: 'Crispy Parmesan Chicken'
}];
var FARM_FEATURES = [{
  icon: '🌿',
  title: 'Grass-fed',
  desc: 'Pasture-raised on lush Irish fields year-round'
}, {
  icon: '🏡',
  title: 'Family farm',
  desc: 'Four generations of sustainable cattle farming'
}, {
  icon: '✅',
  title: 'Certified',
  desc: 'Quality assured and traceable to the source'
}, {
  icon: '🌍',
  title: 'Sustainable',
  desc: 'Low-carbon footprint farming practices'
}];
function PremiumPage({
  isOpen,
  onClose,
  meals,
  cart,
  onAdd,
  onRemove,
  onCardClick,
  heroMedia,
  title,
  subtitle
}) {
  var scrollRef = useRef(null);
  var [isScrolled, setIsScrolled] = useState(false);
  var _title = title || 'A cut above in flavour';
  var _subtitle = subtitle || 'Treat yourself to premium recipes featuring Sirloin or Ribeye steak.';
  var videoSrc = heroMedia && heroMedia.src ? heroMedia.src : 'https://c.stocksy.com/a/Zz8500/y2/1226209.mp4';
  var videoPoster = heroMedia && heroMedia.poster ? heroMedia.poster : meals && meals[0] ? meals[0].img : '';
  useEffect(function () {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = 0;
      setIsScrolled(false);
    }
  }, [isOpen]);
  function handleScroll() {
    if (scrollRef.current) {
      setIsScrolled(scrollRef.current.scrollTop > 100);
    }
  }
  if (!isOpen) return null;
  var _meals = meals || [];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: '#000',
      zIndex: 1000,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 280,
      zIndex: 1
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
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: 80,
      background: 'linear-gradient(to bottom, transparent, #024426)'
    }
  })), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      position: 'absolute',
      top: 50,
      left: 16,
      width: 40,
      height: 40,
      borderRadius: '50%',
      background: 'var(--color-premium-card-bg)',
      border: '1px solid #1d1d1d',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      zIndex: 25,
      opacity: isScrolled ? 0 : 1,
      pointerEvents: isScrolled ? 'none' : 'auto',
      transition: 'opacity 0.3s ease'
    },
    "aria-label": "Go back"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#1d1d1d",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("polyline", {
    points: "15 18 9 12 15 6"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      background: 'var(--color-premium-page-bg)',
      padding: '50px 16px 12px',
      zIndex: 20,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      opacity: isScrolled ? 1 : 0,
      pointerEvents: isScrolled ? 'auto' : 'none',
      transform: isScrolled ? 'translateY(0)' : 'translateY(-10px)',
      transition: 'opacity 0.3s ease, transform 0.3s ease'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      width: 32,
      height: 32,
      borderRadius: '50%',
      flexShrink: 0,
      background: 'rgba(255,255,255,0.15)',
      border: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer'
    },
    "aria-label": "Go back"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#fff",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("polyline", {
    points: "15 18 9 12 15 6"
  }))), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 17,
      fontWeight: 700,
      color: '#fff',
      margin: 0,
      flex: 1,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, _title)), /*#__PURE__*/React.createElement("div", {
    ref: scrollRef,
    onScroll: handleScroll,
    style: {
      position: 'absolute',
      inset: 0,
      overflowY: 'auto',
      overflowX: 'hidden',
      zIndex: 5
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 240
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 5,
      background: 'linear-gradient(180deg, #024426 0%, #1a4d3d 40%, #0a1a10 100%)',
      minHeight: 'calc(100vh - 240px)',
      borderTopLeftRadius: 0,
      borderTopRightRadius: 0,
      padding: '24px 16px 40px',
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 30,
      fontWeight: 700,
      color: '#fff',
      margin: '0 0 10px',
      lineHeight: 1.2
    }
  }, _title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      color: 'rgba(255,255,255,0.85)',
      margin: '0 0 28px',
      lineHeight: 1.5
    }
  }, _subtitle), _meals.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      marginBottom: 40
    }
  }, _meals.map(function (meal) {
    var qty = cart && cart[meal.id] || 0;
    return /*#__PURE__*/React.createElement(HorizontalCard, {
      key: meal.id,
      meal: meal,
      quantity: qty,
      onAdd: function () {
        onAdd && onAdd(meal);
      },
      onRemove: function () {
        onRemove && onRemove(meal.id);
      },
      onCardClick: onCardClick ? function () {
        onCardClick(meal);
      } : undefined
    });
  })), /*#__PURE__*/React.createElement(ReviewsSection, null), /*#__PURE__*/React.createElement(FarmStorySection, null))));
}
function ReviewsSection() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.9px',
      color: 'var(--color-premium-eyebrow)',
      marginBottom: 6
    }
  }, "Customer reviews"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 22,
      fontWeight: 700,
      color: '#fff',
      margin: '0 0 14px'
    }
  }, "What people are saying"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 2
    }
  }, [1, 2, 3, 4, 5].map(function (i) {
    return /*#__PURE__*/React.createElement("svg", {
      key: i,
      width: "16",
      height: "16",
      viewBox: "0 0 24 24",
      fill: "#f4c542",
      stroke: "none"
    }, /*#__PURE__*/React.createElement("polygon", {
      points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
    }));
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 18,
      fontWeight: 700,
      color: '#fff'
    }
  }, "4.8"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'rgba(255,255,255,0.6)'
    }
  }, "from 1,964 reviews")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      overflowX: 'auto',
      paddingBottom: 8,
      margin: '0 -16px',
      padding: '0 16px 8px',
      scrollbarWidth: 'none',
      msOverflowStyle: 'none',
      WebkitOverflowScrolling: 'touch'
    }
  }, REVIEWS.map(function (r, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        flexShrink: 0,
        width: 240,
        background: 'var(--color-premium-card-bg)',
        borderRadius: 12,
        padding: 16,
        display: 'flex',
        flexDirection: 'column',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 36,
        height: 36,
        borderRadius: '50%',
        background: r.avatarBg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 12,
        fontWeight: 800,
        color: '#1d1d1d',
        flexShrink: 0
      }
    }, r.initials), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        fontWeight: 700,
        color: '#1d1d1d'
      }
    }, r.name), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: 'rgba(29,29,29,0.6)'
      }
    }, r.location))), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 13,
        color: '#1d1d1d',
        lineHeight: 1.5,
        margin: 0,
        fontStyle: 'italic'
      }
    }, "\"", r.quote, "\""), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        color: 'rgba(29,29,29,0.5)'
      }
    }, r.tag));
  })));
}
function FarmStorySection() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      borderRadius: 12,
      overflow: 'hidden',
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&h=500&fit=crop",
    alt: "Connolly family farm",
    style: {
      width: '100%',
      aspectRatio: '16/10',
      objectFit: 'cover',
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 12,
      left: 12,
      background: 'rgba(0,0,0,0.65)',
      borderRadius: 20,
      padding: '5px 12px',
      fontSize: 11,
      fontWeight: 700,
      color: '#fff'
    }
  }, "County Tipperary, Ireland")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.9px',
      color: 'var(--color-premium-eyebrow)',
      marginBottom: 8
    }
  }, "Our farming partner"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 22,
      fontWeight: 700,
      color: '#fff',
      margin: '0 0 12px'
    }
  }, "The Connolly family farm, est. 1887"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      color: 'rgba(255,255,255,0.85)',
      lineHeight: 1.6,
      margin: '0 0 24px'
    }
  }, "Four generations of the Connolly family have raised cattle on the rolling green hills of County Tipperary. Their commitment to traditional methods and animal welfare produces beef of exceptional quality \u2014 naturally marbled, deeply flavoured, and sustainably raised."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 10,
      marginBottom: 24
    }
  }, FARM_FEATURES.map(function (f, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        background: 'rgba(255,255,255,0.08)',
        borderRadius: 10,
        padding: '12px 14px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 20,
        marginBottom: 6
      }
    }, f.icon), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        fontWeight: 700,
        color: '#fff',
        marginBottom: 4
      }
    }, f.title), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: 'rgba(255,255,255,0.7)',
        lineHeight: 1.4
      }
    }, f.desc));
  })), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      borderLeft: '3px solid var(--color-premium-eyebrow)',
      margin: 0,
      paddingLeft: 16
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      fontStyle: 'italic',
      color: 'rgba(255,255,255,0.9)',
      lineHeight: 1.6,
      margin: '0 0 8px'
    }
  }, "\"We don't chase volume. We raise cattle the way my grandfather did \u2014 with patience, respect for the land, and pride in every animal.\""), /*#__PURE__*/React.createElement("cite", {
    style: {
      fontSize: 12,
      color: 'rgba(255,255,255,0.6)',
      fontStyle: 'normal'
    }
  }, "\u2014 S\xE9an Connolly, 4th generation farmer")));
}
Object.assign(window, {
  PremiumPage
});