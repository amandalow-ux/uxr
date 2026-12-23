// ══════════════════════════════════════════════════════════════════
// home-page.js — Home feed: delivery timeline, promos, order history
//
// Props: { onNavigateToMenu }
// Cart state: reads from useCartContext() internally
// Sections: StatusBar, green header with greeting, delivery card,
//   promo banner carousel, past deliveries expandable list
// ══════════════════════════════════════════════════════════════════
var {
  useState,
  useEffect,
  useRef
} = React;

// ========== HOME PAGE ==========
function HomePage({
  onNavigateToMenu,
  onOpenPremiumIrish,
  onSkipOrder,
  onUnskipOrder,
  isOrderSkipped
}) {
  var _onOpenPremiumIrish = onOpenPremiumIrish || function () {};
  var _onSkipOrder = onSkipOrder || function () {};
  var _onUnskipOrder = onUnskipOrder || function () {};
  const drag = useDragScroll();
  const [promoBannerIndex, setPromoBannerIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [expandedCards, setExpandedCards] = useState({});
  const promoBanners = [{
    video: 'https://c.stocksy.com/a/Zz8500/y2/1226209.mp4',
    img: 'https://c.stocksy.com/a/7LsE00/z9/3545477.jpg',
    title: 'Premium Irish grass-fed beef',
    buttonText: 'Discover'
  }, {
    img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=300&fit=crop',
    title: 'Fresh ingredients delivered'
  }];

  // Autoplay effect for banner carousel
  React.useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setPromoBannerIndex(prev => (prev + 1) % promoBanners.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, promoBanners.length]);
  const deliveries = [{
    id: 1,
    date: 'Sat, Jun. 28',
    status: 'Delivered',
    statusColor: '#e0d9cb',
    message: 'Dig in now! Your box was delivered on Sat, Jun. 28, 9:00 AM.',
    recipes: [{
      name: 'Cheddar-Crusted Chicken with Roasted Vegetables',
      img: './assets/images/recipes/HelloFresh Main Image.jpg'
    }, {
      name: 'Creamy Tuscan Shrimp Pasta',
      img: './assets/images/recipes/HelloFresh Main High.jpg'
    }, {
      name: 'Honey Garlic Glazed Salmon',
      img: './assets/images/recipes/HelloFresh Main High (1).jpg'
    }, {
      name: 'Mediterranean Chicken Bowl',
      img: './assets/images/recipes/HelloFresh Main High (2).jpg'
    }],
    actions: ['Rate', 'Track', 'Get help'],
    type: 'delivered'
  }, {
    id: 2,
    date: 'Wed, Jul. 2',
    status: isOrderSkipped ? 'Skipped' : '6 days to edit',
    statusColor: isOrderSkipped ? '#ffccca' : '#e0d9cb',
    statusIcon: !isOrderSkipped,
    message: isOrderSkipped ? 'Unskip until Wed, Jun. 28 to enjoy!' : null,
    recipes: [{
      name: 'Firecracker Meatballs with Jasmine Rice',
      img: './assets/images/recipes/HelloFresh Main Image (1).jpg'
    }, {
      name: 'Cheesy Black Bean & Bacon Burritos',
      img: './assets/images/recipes/HelloFresh Main Image (2).jpg'
    }, {
      name: 'Crispy Parmesan Chicken Milanese',
      img: './assets/images/recipes/HelloFresh Main Image (3).jpg'
    }, {
      name: 'Szechuan Beef Noodle Stir-Fry',
      img: './assets/images/recipes/HelloFresh Main Image (4).jpg'
    }],
    actions: isOrderSkipped ? ['Unskip', 'View menu', 'Reschedule'] : ['Select meals', 'Reschedule', 'Skip'],
    type: isOrderSkipped ? 'skipped' : 'upcoming',
    isFirstUpcoming: !isOrderSkipped,
    unskipBanner: isOrderSkipped,
    onSkip: _onSkipOrder,
    onUnskip: _onUnskipOrder
  }, {
    id: 3,
    date: 'Wed, Jul. 9',
    status: 'Skipped',
    statusColor: '#ffccca',
    message: 'Unskip until Wed, Jul. 5 to enjoy!',
    recipes: [{
      name: 'Tangy Ginger Steak & Pepper Stir-Fry',
      img: './assets/images/recipes/HelloFresh Main High (3).jpg'
    }, {
      name: 'One-Pan Southwest Chicken',
      img: './assets/images/recipes/HelloFresh Main High (4).jpg'
    }, {
      name: 'Lemon Herb Roasted Chicken',
      img: './assets/images/recipes/HelloFresh Main High (5).jpg'
    }, {
      name: 'BBQ Pulled Pork Tacos',
      img: './assets/images/recipes/HelloFresh Main High (6).jpg'
    }],
    actions: ['Unskip', 'View menu', 'Reschedule'],
    type: 'skipped',
    unskipBanner: true
  }, {
    id: 4,
    date: 'Wed, Jul. 16',
    status: 'Manage by Wed, Jul. 12',
    statusColor: '#e0d9cb',
    statusIcon: true,
    message: null,
    recipes: [{
      name: 'Lemony Spaghetti with Brussels Sprouts',
      img: './assets/images/recipes/HelloFresh Main Image (5).jpg'
    }, {
      name: 'Parmesan Panko Chicken Cutlets',
      img: './assets/images/recipes/HelloFresh Main Image (6).jpg'
    }, {
      name: 'Korean BBQ Beef Bowls',
      img: './assets/images/recipes/HelloFresh Main Image (7).jpg'
    }, {
      name: 'Garlic Butter Shrimp Scampi',
      img: './assets/images/recipes/HelloFresh Main Image (8).jpg'
    }],
    actions: ['Select meals', 'Reschedule', 'Skip'],
    type: 'upcoming'
  }, {
    id: 5,
    date: 'Wed, Jul. 23',
    status: 'Manage by Wed, Jul. 19',
    statusColor: '#e0d9cb',
    statusIcon: true,
    message: null,
    recipes: [{
      name: 'Sweet Chili Turkey Lettuce Wraps',
      img: './assets/images/recipes/HelloFresh Main Image (9).jpg'
    }, {
      name: 'Smoky Brown Sugar Chicken Salad',
      img: './assets/images/recipes/HelloFresh Main Image (10).jpg'
    }, {
      name: 'Mushroom Risotto with Truffle Oil',
      img: './assets/images/recipes/HelloFresh Main Image (11).jpg'
    }, {
      name: 'Grilled Steak Fajitas',
      img: 'assets/images/recipes/b_batch1.jpg'
    }],
    actions: ['Select meals', 'Reschedule', 'Skip'],
    type: 'upcoming',
    discountBanner: true
  }, {
    id: 6,
    date: 'Wed, Jul. 30',
    status: 'Manage by Wed, Jul. 26',
    statusColor: '#e0d9cb',
    statusIcon: true,
    message: null,
    recipes: [{
      name: 'Thai Coconut Curry Chicken',
      img: './assets/images/recipes/HelloFresh Main Image (13).jpg'
    }, {
      name: 'Maple Dijon Pork Tenderloin',
      img: 'assets/images/recipes/b_batch2.jpg'
    }, {
      name: 'Spinach & Feta Stuffed Chicken',
      img: 'assets/images/recipes/b_batch3.jpg'
    }, {
      name: 'Teriyaki Salmon Rice Bowls',
      img: './assets/images/recipes/HelloFresh Main Image (16).jpg'
    }],
    actions: ['Select meals', 'Reschedule', 'Skip'],
    type: 'upcoming'
  }, {
    id: 7,
    date: 'Wed, Aug. 6',
    status: 'Manage by Wed, Aug. 2',
    statusColor: '#e0d9cb',
    statusIcon: true,
    message: null,
    recipes: [{
      name: 'Cheddar-Crusted Chicken with Roasted Vegetables',
      img: './assets/images/recipes/HelloFresh Main Image.jpg'
    }, {
      name: 'Creamy Tuscan Shrimp Pasta',
      img: './assets/images/recipes/HelloFresh Main High.jpg'
    }, {
      name: 'Honey Garlic Glazed Salmon',
      img: './assets/images/recipes/HelloFresh Main High (1).jpg'
    }, {
      name: 'Mediterranean Chicken Bowl',
      img: './assets/images/recipes/HelloFresh Main High (2).jpg'
    }],
    actions: ['Select meals', 'Reschedule', 'Skip'],
    type: 'upcoming'
  }];

  // Recipe card component for horizontal scroll
  const RecipeCard = ({
    recipe
  }) => /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      minWidth: 136,
      maxWidth: 136,
      height: 136,
      borderRadius: 8,
      overflow: 'hidden',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: recipe.img,
    alt: recipe.name,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      padding: '40px 8px 8px 8px',
      background: 'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(0,0,0,0.72) 53%, rgb(0,0,0) 100%)',
      borderRadius: '0 0 8px 8px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      lineHeight: '16px',
      fontWeight: 'var(--fw-bold)',
      color: 'white',
      display: '-webkit-box',
      WebkitLineClamp: 2,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    }
  }, recipe.name)));
  return /*#__PURE__*/React.createElement("div", {
    className: "scroll-area",
    style: {
      height: '100%',
      overflowY: 'auto',
      paddingBottom: 78,
      background: 'var(--color-page-bg)'
    }
  }, /*#__PURE__*/React.createElement(StatusBar, null), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--color-brand-green-500)',
      padding: '14px 16px',
      position: 'sticky',
      top: 0,
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 18,
      fontWeight: 'var(--fw-bold)',
      color: 'white'
    }
  }, "For you"), /*#__PURE__*/React.createElement("button", {
    style: {
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      padding: 0,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "white",
    strokeWidth: "2"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M13.73 21a2 2 0 0 1-3.46 0"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: -4,
      right: -6,
      minWidth: 16,
      height: 16,
      padding: '0 4px',
      borderRadius: 999,
      background: '#E5462C',
      color: 'white',
      fontFamily: 'var(--font-body)',
      fontWeight: 'var(--fw-bold)',
      fontSize: 10,
      lineHeight: '16px',
      textAlign: 'center',
      boxShadow: '0 0 0 2px #067A46',
      pointerEvents: 'none'
    }
  }, "1")))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      background: 'var(--color-page-bg)',
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: () => {
      if (promoBanners[promoBannerIndex].title === 'Premium Irish grass-fed beef') {
        _onOpenPremiumIrish();
      }
    },
    style: {
      width: '100%',
      height: 280,
      position: 'relative',
      cursor: 'pointer'
    }
  }, promoBanners[promoBannerIndex].video ? /*#__PURE__*/React.createElement("video", {
    src: promoBanners[promoBannerIndex].video,
    autoPlay: true,
    loop: true,
    muted: true,
    playsInline: true,
    poster: promoBanners[promoBannerIndex].img,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }) : /*#__PURE__*/React.createElement("img", {
    src: promoBanners[promoBannerIndex].img,
    alt: promoBanners[promoBannerIndex].title,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: 150,
      background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.7) 40%, transparent 100%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      paddingBottom: 16,
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 20,
      lineHeight: '24px',
      fontWeight: 'var(--fw-bold)',
      color: 'white',
      marginBottom: 16,
      textAlign: 'center',
      paddingLeft: 16,
      paddingRight: 16
    }
  }, promoBanners[promoBannerIndex].title), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      if (promoBanners[promoBannerIndex].title === 'Premium Irish grass-fed beef') {
        _onOpenPremiumIrish();
      }
    },
    style: {
      padding: '8px 24px',
      background: 'white',
      border: 'none',
      borderRadius: 'var(--radius-button)',
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      lineHeight: '24px',
      fontWeight: 'var(--fw-bold)',
      color: '#232323',
      cursor: 'pointer'
    }
  }, "Discover"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '6px 16px',
      background: 'var(--color-page-bg)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setPromoBannerIndex(prev => prev === 0 ? promoBanners.length - 1 : prev - 1),
    style: {
      width: 32,
      height: 32,
      borderRadius: '50%',
      background: 'transparent',
      border: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M15 18l-6-6 6-6",
    stroke: "#232323",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center'
    }
  }, promoBanners.map((_, idx) => /*#__PURE__*/React.createElement("button", {
    key: idx,
    onClick: () => setPromoBannerIndex(idx),
    style: {
      width: idx === promoBannerIndex ? 24 : 8,
      height: 8,
      borderRadius: 4,
      background: idx === promoBannerIndex ? '#232323' : '#d9d9d9',
      border: 'none',
      cursor: 'pointer',
      transition: 'width 0.2s ease, background 0.2s ease'
    }
  }))), /*#__PURE__*/React.createElement("button", {
    onClick: () => setPromoBannerIndex(prev => prev === promoBanners.length - 1 ? 0 : prev + 1),
    style: {
      width: 32,
      height: 32,
      borderRadius: '50%',
      background: 'transparent',
      border: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M9 18l6-6-6-6",
    stroke: "#232323",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })))), /*#__PURE__*/React.createElement("button", {
    onClick: () => setIsAutoPlaying(prev => !prev),
    style: {
      width: 32,
      height: 32,
      borderRadius: '50%',
      background: 'transparent',
      border: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer'
    }
  }, isAutoPlaying ? /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "6",
    y: "4",
    width: "4",
    height: "16",
    rx: "1",
    fill: "#232323"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14",
    y: "4",
    width: "4",
    height: "16",
    rx: "1",
    fill: "#232323"
  })) : /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8 5v14l11-7L8 5z",
    fill: "#232323"
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '16px 16px 12px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 20,
      lineHeight: '24px',
      fontWeight: 'var(--fw-bold)',
      color: '#232323'
    }
  }, "Current order"), /*#__PURE__*/React.createElement("button", {
    style: {
      padding: '4px 0',
      background: 'transparent',
      border: 'none',
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 'var(--fw-bold)',
      color: 'var(--color-neutral-fg-default)',
      cursor: 'pointer',
      textDecoration: 'underline'
    }
  }, "Past orders")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px 16px'
    }
  }, deliveries.map((delivery, idx) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: delivery.id
  }, delivery.isFirstUpcoming && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 20,
      lineHeight: '24px',
      fontWeight: 'var(--fw-bold)',
      color: '#232323',
      marginBottom: 12,
      marginTop: idx > 0 ? 24 : 0,
      paddingTop: 8
    }
  }, "Upcoming orders"), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--color-elevation-level-1)',
      borderRadius: 12,
      marginBottom: 16,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 16,
      paddingBottom: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: delivery.type === 'upcoming' ? 'column' : 'row',
      alignItems: delivery.type === 'upcoming' ? 'flex-start' : 'center',
      gap: delivery.type === 'upcoming' ? 2 : 12,
      marginBottom: delivery.message || delivery.type === 'upcoming' ? 0 : 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 18,
      fontWeight: 'var(--fw-bold)',
      color: 'var(--color-neutral-fg-default)'
    }
  }, delivery.date), delivery.type === 'delivered' && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      padding: '4px 8px',
      background: delivery.statusColor,
      borderRadius: 4,
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      fontWeight: 'var(--fw-bold)',
      color: '#067A46'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10",
    fill: "#067A46"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 12l3 3 5-6",
    stroke: "white",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })), delivery.status), delivery.type === 'skipped' && /*#__PURE__*/React.createElement("span", {
    style: {
      padding: '4px 8px',
      background: delivery.statusColor,
      borderRadius: 4,
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      fontWeight: 'var(--fw-bold)',
      color: '#232323'
    }
  }, delivery.status), delivery.type === 'upcoming' && delivery.status && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      lineHeight: '20px',
      fontWeight: 'var(--fw-regular)',
      color: 'var(--color-neutral-fg-default)',
      marginTop: 4
    }
  }, delivery.status)), delivery.message && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 'var(--fw-regular)',
      color: 'var(--color-neutral-fg-default)',
      marginTop: 4,
      marginBottom: 0,
      lineHeight: '20px'
    }
  }, delivery.message), delivery.unskipBanner && /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#b5e7ba',
      borderRadius: '16px 0 16px 0',
      padding: '12px 8px 12px 24px',
      marginTop: 16,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      fontWeight: 'var(--fw-regular)',
      color: 'var(--color-brand-green-500)'
    }
  }, "Unskip to use X discounts"), Icons.chevronRight(24, '#067A46')), delivery.discountBanner && /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#b5e7ba',
      borderRadius: '16px 0 16px 0',
      padding: '12px 8px 12px 24px',
      marginTop: 16,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      fontWeight: 'var(--fw-regular)',
      color: 'var(--color-brand-green-500)'
    }
  }, "You have X discounts this week"), Icons.chevronRight(24, '#067A46'))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: `recipe-nav-left-${delivery.id} recipe-nav-btn`,
    style: {
      position: 'absolute',
      top: 16,
      bottom: 0,
      left: 0,
      width: 44,
      background: 'rgba(239, 233, 222, 0.92)',
      display: 'none',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 5,
      cursor: 'pointer'
    },
    onClick: e => {
      e.stopPropagation();
      const container = e.target.closest('[style*="position: relative"]').querySelector('.recipe-scroll');
      if (container) {
        const scrollAmount = 144;
        container.scrollTo({
          left: Math.max(0, container.scrollLeft - scrollAmount),
          behavior: 'smooth'
        });
      }
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M15 18l-6-6 6-6",
    stroke: "#232323",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), /*#__PURE__*/React.createElement("div", {
    className: `recipe-nav-right-${delivery.id} recipe-nav-btn`,
    style: {
      position: 'absolute',
      top: 16,
      bottom: 0,
      right: 0,
      width: 44,
      background: 'rgba(239, 233, 222, 0.92)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 5,
      cursor: 'pointer'
    },
    onClick: e => {
      e.stopPropagation();
      const container = e.target.closest('[style*="position: relative"]').querySelector('.recipe-scroll');
      if (container) {
        const scrollAmount = 144;
        container.scrollTo({
          left: container.scrollLeft + scrollAmount,
          behavior: 'smooth'
        });
      }
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M9 18l6-6-6-6",
    stroke: "#232323",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "recipe-scroll",
    ref: el => {
      if (el) el.scrollLeft = 0;
    },
    onMouseDown: drag.onMouseDown,
    onMouseLeave: drag.onMouseLeave,
    onMouseUp: drag.onMouseUp,
    onMouseMove: drag.onMouseMove,
    onScroll: e => {
      const container = e.target;
      const leftBtn = container.parentElement.querySelector(`[class*="recipe-nav-left"]`);
      const rightBtn = container.parentElement.querySelector(`[class*="recipe-nav-right"]`);
      if (leftBtn) {
        if (container.scrollLeft > 20) {
          leftBtn.classList.add('show');
        } else {
          leftBtn.classList.remove('show');
        }
      }
      if (rightBtn) rightBtn.style.display = container.scrollLeft < container.scrollWidth - container.clientWidth - 10 ? 'flex' : 'none';
    },
    style: {
      padding: '16px 0 0 16px',
      overflowX: 'auto',
      WebkitOverflowScrolling: 'touch',
      scrollBehavior: 'smooth',
      scrollPaddingLeft: 16,
      cursor: 'grab'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, delivery.recipes.map((recipe, i) => /*#__PURE__*/React.createElement(RecipeCard, {
    key: i,
    recipe: recipe
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 8,
      flexShrink: 0
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 16px 16px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      if (delivery.actions[0] === 'Select meals') onNavigateToMenu();
      if (delivery.actions[0] === 'Unskip' && delivery.onUnskip) delivery.onUnskip();
    },
    style: {
      width: '100%',
      padding: '8px 24px',
      background: delivery.actions[0] === 'Unskip' ? '#B30000' : '#232323',
      border: 'none',
      borderRadius: 8,
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      lineHeight: '24px',
      fontWeight: 'var(--fw-bold)',
      color: 'white',
      cursor: 'pointer',
      marginBottom: delivery.actions.length > 1 ? 16 : 0
    }
  }, delivery.actions[0]), delivery.actions.length > 1 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center'
    }
  }, delivery.actions.slice(1).map((action, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    onClick: () => {
      if (action === 'View menu') onNavigateToMenu();
      if (action === 'Skip' && delivery.onSkip) delivery.onSkip();
    },
    style: {
      flex: 1,
      padding: '4px 16px',
      background: 'transparent',
      border: '1px solid #232323',
      borderRadius: 8,
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      lineHeight: '24px',
      fontWeight: 'var(--fw-bold)',
      color: '#232323',
      cursor: 'pointer'
    }
  }, action)), delivery.type === 'upcoming' && /*#__PURE__*/React.createElement("button", {
    onClick: () => setExpandedCards(prev => ({
      ...prev,
      [delivery.id]: !prev[delivery.id]
    })),
    style: {
      width: 32,
      height: 32,
      borderRadius: 8,
      background: 'transparent',
      border: '1px solid #232323',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      flexShrink: 0,
      color: '#232323',
      transform: expandedCards[delivery.id] ? 'rotate(180deg)' : 'rotate(0deg)',
      transition: 'transform 0.2s ease'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 9l6 6 6-6",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })))), delivery.type === 'upcoming' && /*#__PURE__*/React.createElement("div", {
    style: {
      overflow: 'hidden',
      maxHeight: expandedCards[delivery.id] ? 50 : 0,
      opacity: expandedCards[delivery.id] ? 1 : 0,
      marginTop: expandedCards[delivery.id] ? 16 : 0,
      transition: 'max-height 0.25s ease, opacity 0.2s ease, margin-top 0.25s ease'
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: {
      padding: '4px 16px',
      background: 'transparent',
      border: '1px solid #232323',
      borderRadius: 8,
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      lineHeight: '24px',
      fontWeight: 'var(--fw-bold)',
      color: '#232323',
      cursor: 'pointer'
    }
  }, "Change order size"))))))));
}
Object.assign(window, {
  HomePage
});