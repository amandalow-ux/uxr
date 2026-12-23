function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// ══════════════════════════════════════════════════════════════════
// pages.js — MenuPage (full menu with swimlanes, filters, cart, drawers)
//
// MenuPage props: { onCartClick, activeCategory, setActiveCategory,
//   contentConfig, isScrolling, setIsScrolling }
// Cart/state: reads from useCartContext() internally — no cart prop needed
// contentConfig keys: showFamilyFavourites, showTopRated, showTallCardGrid,
//   showNewMeals, showYourFavourites, showHealthConscious, showSpecialties,
//   showKidFriendly, showMarketContent, showAllMealsMealGrid
//
// HomePage lives in home-page.js (separate file)
// ══════════════════════════════════════════════════════════════════
var {
  useState,
  useEffect,
  useRef
} = React;

// ========== MENU PAGE ==========
function MenuPage({
  onCartClick,
  activeCategory,
  setActiveCategory,
  contentConfig,
  isScrolling,
  setIsScrolling
}) {
  // Cart state from context — no prop drilling needed
  var _cartStore = useCartContext();
  var cart = _cartStore.items;
  var setCart = _cartStore.setCart;
  var planSize = _cartStore.planSize;
  const [showExitDialog, setShowExitDialog] = useState(false);
  const [customizeMeal, setCustomizeMeal] = useState(null);
  const [showMealPrepDrawer, setShowMealPrepDrawer] = useState(false);
  const [showSortFilterDrawer, setShowSortFilterDrawer] = useState(false);
  const [activeCategoryDrawers, setActiveCategoryDrawers] = useState(new Set());
  const [filterSortBy, setFilterSortBy] = useState('Recommended');
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [filterInteractionOrder, setFilterInteractionOrder] = useState([]);
  const [activeMenuTab, setActiveMenuTab] = useState("This Week's Menu");
  const [customizations, setCustomizations] = useState({});
  const menuTabs = ["This Week's Menu", "HelloFresh Market"];
  const hasActiveFilters = filterSortBy !== 'Recommended' || selectedFilters.length > 0;

  // === CONCEPT 5: Filter-driven content switching ===
  const [isFilterLoading, setIsFilterLoading] = useState(false);
  const [showFilteredResults, setShowFilteredResults] = useState(false);
  const prevFiltersRef = useRef({
    hasActive: false,
    filters: [],
    sort: 'Recommended'
  });
  useEffect(() => {
    const prev = prevFiltersRef.current;
    const filtersChanged = JSON.stringify(selectedFilters) !== JSON.stringify(prev.filters) || filterSortBy !== prev.sort;
    if (hasActiveFilters && !prev.hasActive) {
      // Filters just activated: show skeleton, then results
      setIsFilterLoading(true);
      setShowFilteredResults(false);
      const timer = setTimeout(() => {
        setIsFilterLoading(false);
        setShowFilteredResults(true);
      }, 1500);
      prevFiltersRef.current = {
        hasActive: true,
        filters: [...selectedFilters],
        sort: filterSortBy
      };
      return () => clearTimeout(timer);
    } else if (!hasActiveFilters && prev.hasActive) {
      // Filters just deactivated: show skeleton, then return to swimlanes
      setIsFilterLoading(true);
      setShowFilteredResults(false);
      const timer = setTimeout(() => {
        setIsFilterLoading(false);
      }, 1500);
      prevFiltersRef.current = {
        hasActive: false,
        filters: [],
        sort: 'Recommended'
      };
      return () => clearTimeout(timer);
    } else if (hasActiveFilters && filtersChanged) {
      // Filters changed while already active: brief reload
      setIsFilterLoading(true);
      setShowFilteredResults(false);
      const timer = setTimeout(() => {
        setIsFilterLoading(false);
        setShowFilteredResults(true);
      }, 1000);
      prevFiltersRef.current = {
        hasActive: true,
        filters: [...selectedFilters],
        sort: filterSortBy
      };
      return () => clearTimeout(timer);
    }
    prevFiltersRef.current = {
      hasActive: hasActiveFilters,
      filters: [...selectedFilters],
      sort: filterSortBy
    };
  }, [hasActiveFilters, selectedFilters, filterSortBy]);

  // Helper function to find section by option
  const findSectionByOption = optionValue => {
    return FILTER_SECTIONS.find(section => section.options.includes(optionValue));
  };

  // Helper function to check if a section has selected filters
  const hasSelectedFiltersInSection = sectionKey => {
    const section = FILTER_SECTIONS.find(s => s.key === sectionKey);
    return section ? section.options.some(option => selectedFilters.includes(option)) : false;
  };

  // Dynamic section ordering function
  const getDynamicFilterOrder = () => {
    const baseOrder = ['dishType', 'cuisine', 'mainProtein', 'dietary', 'sortBy', 'avoid', 'cookingTime'];
    const selectedSections = filterInteractionOrder.filter(key => hasSelectedFiltersInSection(key));
    const unselectedSections = baseOrder.filter(key => !selectedSections.includes(key));
    return [...selectedSections, ...unselectedSections];
  };

  // Enhanced toggle function with reordering
  const toggleFilter = label => {
    const filterSection = findSectionByOption(label);
    setSelectedFilters(prev => {
      const newFilters = prev.includes(label) ? prev.filter(x => x !== label) : [...prev, label];

      // Update interaction order when selecting (not when deselecting)
      if (!prev.includes(label) && filterSection) {
        setFilterInteractionOrder(prevOrder => {
          const newOrder = [filterSection.key, ...prevOrder.filter(key => key !== filterSection.key)];
          return newOrder;
        });
      }
      return newFilters;
    });
  };
  const resetFilters = () => {
    setFilterSortBy('Recommended');
    setSelectedFilters([]);
    setFilterInteractionOrder([]);
  };
  const openCategoryDrawer = sectionKey => {
    // Route dishType to foodType drawer
    const drawerKey = sectionKey === 'dishType' ? 'foodType' : sectionKey;
    setActiveCategoryDrawers(prev => new Set([...prev, drawerKey]));
  };
  const closeCategoryDrawer = sectionKey => setActiveCategoryDrawers(prev => {
    const next = new Set(prev);
    next.delete(sectionKey);
    return next;
  });
  const closeAllCategoryDrawers = () => setActiveCategoryDrawers(new Set());
  const [mealPrepActiveStep, setMealPrepActiveStep] = useState(-1);
  const [showPremiumIrishPage, setShowPremiumIrishPage] = useState(false);
  const [premiumScrolled, setPremiumScrolled] = useState(false);
  const [showPremiumPage, setShowPremiumPage] = useState(false);
  const [isHeaderCollapsed, setIsHeaderCollapsed] = useState(false);
  const [showCategoriesPage, setShowCategoriesPage] = useState(false);
  const [showProductDetails, setShowProductDetails] = useState(null); // holds selected meal for product details
  const [showTop10NestedPage, setShowTop10NestedPage] = useState(false);
  const [showQuickEasyNestedPage, setShowQuickEasyNestedPage] = useState(false);
  const [showNewMealsNestedPage, setShowNewMealsNestedPage] = useState(false);
  const [showHealthConsciousNestedPage, setShowHealthConsciousNestedPage] = useState(false);
  const [showSpecialtiesNestedPage, setShowSpecialtiesNestedPage] = useState(false);
  const [showKidFriendlyNestedPage, setShowKidFriendlyNestedPage] = useState(false);
  const [showYourFavNestedPage, setShowYourFavNestedPage] = useState(false);
  const [showAAPIWidgetPage, setShowAAPIWidgetPage] = useState(false);
  const [showSearchPage, setShowSearchPage] = useState(false);
  const [searchInitialTab, setSearchInitialTab] = useState('meals');
  const scrollTimeoutRef = useRef(null);
  var handleSearchClick = function (tab) {
    setSearchInitialTab(tab || 'meals');
    setShowSearchPage(true);
  };

  // Drag-to-scroll for horizontal carousels
  const dragPremiumIrish = useDragScroll();
  const dragBatch = useDragScroll();
  const [activeMarketCategory, setActiveMarketCategory] = useState(null);

  // ========== RECIPE GRID BLOCK ==========
  // ========== AAPI HERITAGE MONTH WIDGET ==========
  function AAPIWidget({
    onOpen
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        gridColumn: '1 / -1',
        borderRadius: 14,
        overflow: 'hidden',
        boxShadow: '0 2px 8px rgba(0,0,0,0.10)'
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: "./assets/images/recipes/Widget Menu - AAPIHeritage_Widget_16x9-Image.webp",
      alt: "AAPI Heritage Month",
      style: {
        width: '100%',
        aspectRatio: '16/9',
        objectFit: 'cover',
        display: 'block'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        background: '#1a5c35',
        padding: '16px 16px 18px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-headline)',
        fontSize: 18,
        fontWeight: 700,
        color: 'white',
        marginBottom: 6
      }
    }, "AAPI Heritage Month"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.9)',
        lineHeight: 1.4
      }
    }, "Find flavorful recipes inspired by the AAPI community.")), /*#__PURE__*/React.createElement("button", {
      onClick: onOpen,
      style: {
        flexShrink: 0,
        width: 40,
        height: 40,
        borderRadius: '50%',
        background: 'white',
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 1px 4px rgba(0,0,0,0.15)'
      }
    }, Icons.chevronRight(18, '#1a5c35'))));
  }

  // ========== ASPARAGUS SEASON WIDGET ==========
  function AsparagusSeasonWidget() {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        gridColumn: '1 / -1',
        borderRadius: 14,
        overflow: 'hidden',
        boxShadow: '0 2px 8px rgba(0,0,0,0.10)'
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: "./assets/images/food/asparagus.png",
      alt: "Asparagus Season",
      style: {
        width: '100%',
        aspectRatio: '16/9',
        objectFit: 'cover',
        display: 'block'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        background: '#1a5c35',
        padding: '16px 16px 18px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-headline)',
        fontSize: 18,
        fontWeight: 700,
        color: 'white',
        marginBottom: 6
      }
    }, "Asparagus Season"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.9)',
        lineHeight: 1.4
      }
    }, "It's asparagus season! Try our favorite spring recipes.")), /*#__PURE__*/React.createElement("div", {
      style: {
        flexShrink: 0,
        width: 40,
        height: 40,
        borderRadius: '50%',
        background: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 1px 4px rgba(0,0,0,0.15)'
      }
    }, Icons.chevronRight(18, '#1a5c35'))));
  }

  // ========== RECIPE GRID CAROUSEL (vertical recipe blocks, used in Phase 2) ==========
  const allRecipeGridMeals = [...recipeGridMeals, ...recipeGridMeals2, ...recipeGridMeals3];
  function RecipeGridCarousel() {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 'var(--swimlane-gap)',
        marginBottom: 'var(--swimlane-gap)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 var(--container-padding)',
        marginBottom: 'var(--space-4)'
      }
    }, /*#__PURE__*/React.createElement("h3", {
      style: {
        fontFamily: 'var(--font-headline)',
        fontSize: 'var(--fs-lg)',
        fontWeight: 'var(--fw-bold)',
        color: '#111',
        margin: 0
      }
    }, "More to explore")), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '0 var(--container-padding)',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 10
      }
    }, allRecipeGridMeals.map((meal, index) => {
      const qty = cart[meal.id] || 0;
      const isSelected = qty > 0;
      const isIncluded = !meal.price || meal.price === 'Included';
      return /*#__PURE__*/React.createElement(React.Fragment, {
        key: meal.id
      }, index === 10 && /*#__PURE__*/React.createElement(PremiumWidget, {
        meals: premiumMeals,
        cart: cart,
        onAdd: function (meal) {
          handleAddMeal(meal);
        },
        onRemove: function (id) {
          removeFromCart(id);
        },
        onCardClick: function (meal) {
          setShowProductDetails(meal);
        },
        onOpenPremiumPage: function () {
          setShowPremiumPage(true);
        },
        heroMedia: {
          type: 'video',
          src: 'https://c.stocksy.com/a/Zz8500/y2/1226209.mp4'
        }
      }), index === 20 && /*#__PURE__*/React.createElement(AAPIWidget, {
        onOpen: () => setShowAAPIWidgetPage(true)
      }), index === 30 && /*#__PURE__*/React.createElement(AsparagusSeasonWidget, null), /*#__PURE__*/React.createElement("div", {
        onClick: () => setShowProductDetails(meal),
        style: {
          background: isSelected ? '#f2ede4' : 'white',
          borderRadius: 14,
          overflow: 'hidden',
          boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
          display: 'flex',
          flexDirection: 'column',
          cursor: 'pointer'
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: '100%',
          aspectRatio: '1 / 1',
          position: 'relative',
          overflow: 'hidden',
          flexShrink: 0
        }
      }, /*#__PURE__*/React.createElement("img", {
        src: meal.img,
        loading: "lazy",
        alt: meal.name,
        style: {
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block'
        }
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          top: 8,
          left: 8,
          display: 'flex',
          flexWrap: 'wrap',
          gap: 4,
          maxWidth: '85%'
        }
      }, !isIncluded && /*#__PURE__*/React.createElement("span", {
        style: {
          background: 'rgba(255,255,255,0.92)',
          color: '#111',
          fontSize: 11,
          fontWeight: 'var(--fw-bold)',
          padding: '3px 7px',
          borderRadius: 20,
          lineHeight: 1.4
        }
      }, "Premium"), meal.tags && meal.tags.map(tag => /*#__PURE__*/React.createElement("span", {
        key: tag,
        style: {
          background: 'rgba(255,255,255,0.92)',
          color: '#111',
          fontSize: 11,
          fontWeight: 'var(--fw-bold)',
          padding: '3px 7px',
          borderRadius: 20,
          lineHeight: 1.4
        }
      }, tag))), /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          bottom: 8,
          left: 8,
          right: 8,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end'
        }
      }, /*#__PURE__*/React.createElement("div", null), isSelected ? /*#__PURE__*/React.createElement("div", {
        onClick: e => e.stopPropagation(),
        style: {
          display: 'flex',
          alignItems: 'center',
          background: 'rgba(255,255,255,0.92)',
          borderRadius: 10
        }
      }, /*#__PURE__*/React.createElement("button", {
        onClick: () => removeFromCart(meal.id),
        style: {
          width: 34,
          height: 34,
          border: 'none',
          background: 'transparent',
          fontSize: 20,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#111'
        }
      }, "\u2212"), /*#__PURE__*/React.createElement("span", {
        style: {
          minWidth: 18,
          textAlign: 'center',
          fontSize: 14,
          fontWeight: 'var(--fw-bold)',
          color: '#111'
        }
      }, qty), /*#__PURE__*/React.createElement("button", {
        onClick: () => handleAddMeal(meal),
        style: {
          width: 34,
          height: 34,
          border: 'none',
          background: 'transparent',
          fontSize: 20,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#111'
        }
      }, "+")) : /*#__PURE__*/React.createElement("button", {
        onClick: e => {
          e.stopPropagation();
          handleAddMeal(meal);
        },
        style: {
          width: 42,
          height: 42,
          background: 'rgba(255,255,255,0.92)',
          border: 'none',
          borderRadius: 11,
          fontSize: 26,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#111',
          lineHeight: 1
        }
      }, "+"))), /*#__PURE__*/React.createElement("div", {
        style: {
          padding: '10px 10px 12px',
          flex: 1
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontFamily: 'var(--font-headline)',
          fontSize: 14,
          fontWeight: 'var(--fw-bold)',
          color: '#111',
          lineHeight: 1.25,
          marginBottom: 5
        }
      }, meal.name), /*#__PURE__*/React.createElement("div", {
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 3,
          fontSize: 8,
          color: '#444',
          flexWrap: 'nowrap',
          whiteSpace: 'nowrap'
        }
      }, /*#__PURE__*/React.createElement("img", {
        src: "./assets/images/recipes/clock_filled_16.png",
        width: "8",
        height: "8",
        alt: ""
      }), /*#__PURE__*/React.createElement("span", null, meal.time), /*#__PURE__*/React.createElement("span", {
        style: {
          color: '#bbb'
        }
      }, "\u2022"), /*#__PURE__*/React.createElement("img", {
        src: "./assets/images/recipes/flame_filled_16.png",
        width: "8",
        height: "8",
        alt: ""
      }), /*#__PURE__*/React.createElement("span", null, meal.kcal), /*#__PURE__*/React.createElement("span", {
        style: {
          color: '#bbb'
        }
      }, "\u2022"), /*#__PURE__*/React.createElement("img", {
        src: "./assets/images/recipes/muscle_protein_filled_16.png",
        width: "8",
        height: "8",
        alt: ""
      }), /*#__PURE__*/React.createElement("span", null, meal.protein)), !isIncluded && /*#__PURE__*/React.createElement("div", {
        style: {
          marginTop: 6,
          fontSize: 12,
          display: 'flex',
          alignItems: 'center',
          gap: 4
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          fontWeight: 'var(--fw-bold)',
          color: '#111'
        }
      }, meal.price), /*#__PURE__*/React.createElement("span", {
        style: {
          color: '#777'
        }
      }, "/serving")))));
    })));
  }

  // State for small Premium Irish cards stepper
  const [smallIrishEditing, setSmallIrishEditing] = useState({
    card1: false,
    card2: false,
    card3: false
  });
  const smallIrishTimeoutRef = useRef({
    card1: null,
    card2: null,
    card3: null
  });

  // State for On Sale This Week cards stepper

  // State for Batch cooking cards stepper
  const [batchEditing, setBatchEditing] = useState({});
  const batchTimeoutRef = useRef({});

  // State for Premium Irish carousel in menu
  const [premiumIrishScrollPos, setPremiumIrishScrollPos] = useState(0);
  const premiumIrishCarouselRef = useRef(null);
  const premiumIrishImages = [{
    img: './assets/images/easter/easter-dinner-campaign.jpeg',
    name: 'Easter Dinner Special'
  }, {
    img: './assets/images/easter/easter-dinner-campaign-2.jpeg',
    name: 'Spring Celebration Meal'
  }, {
    img: 'https://images.unsplash.com/photo-1558030006-450675393462?w=400&h=400&fit=crop',
    name: 'Easter Roast Lamb'
  }, {
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=400&fit=crop',
    name: 'Spring Vegetables'
  }, {
    img: 'https://images.unsplash.com/photo-1504973960431-1c467e159aa4?w=400&h=400&fit=crop',
    name: 'Easter Brunch'
  }, {
    img: 'https://images.unsplash.com/photo-1534939561126-855b8675edd7?w=400&h=400&fit=crop',
    name: 'Spring Salads'
  }, {
    img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=400&fit=crop',
    name: 'Easter Ham'
  }, {
    img: 'https://images.unsplash.com/photo-1577906096429-f73c2c312435?w=400&h=400&fit=crop',
    name: 'Spring Desserts'
  }, {
    img: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&h=400&fit=crop',
    name: 'Easter Bread'
  }, {
    img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=400&fit=crop',
    name: 'Spring Appetizers'
  }, {
    img: 'https://images.unsplash.com/photo-1558030137-a56c1b004fa3?w=400&h=400&fit=crop',
    name: 'Easter Cocktails'
  }, {
    img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=400&fit=crop',
    name: 'Spring Menu Items'
  }];
  const scrollPremiumIrish = direction => {
    const container = premiumIrishCarouselRef.current;
    if (!container) return;
    const scrollAmount = 250;
    const newPos = direction === 'right' ? Math.min(container.scrollLeft + scrollAmount, container.scrollWidth - container.clientWidth) : Math.max(container.scrollLeft - scrollAmount, 0);
    container.scrollTo({
      left: newPos,
      behavior: 'smooth'
    });
  };
  const handlePremiumIrishScroll = e => {
    setPremiumIrishScrollPos(e.target.scrollLeft);
  };

  // State for Meal Prep Stories
  const [showMealPrepStory, setShowMealPrepStory] = useState(false);
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const mealPrepStories = [{
    id: 1,
    title: 'Step 1: Select your portions',
    img: './assets/images/recipes/HelloFresh Main Image (8).jpg'
  }, {
    id: 2,
    title: 'Step 2: Cook once on Sunday',
    img: './assets/images/recipes/HelloFresh Main Image (9).jpg'
  }, {
    id: 3,
    title: 'Step 3: Store in containers',
    img: './assets/images/recipes/HelloFresh Main Image (10).jpg'
  }, {
    id: 4,
    title: 'Step 4: Reheat and enjoy',
    img: './assets/images/recipes/HelloFresh Main Image (11).jpg'
  }];

  // Animate meal prep steps when drawer opens
  useEffect(() => {
    if (showMealPrepDrawer) {
      setMealPrepActiveStep(-1);
      const timers = [];
      for (let i = 0; i < 4; i++) {
        timers.push(setTimeout(() => setMealPrepActiveStep(i), 500 + i * 600));
      }
      return () => timers.forEach(t => clearTimeout(t));
    } else {
      setMealPrepActiveStep(-1);
    }
  }, [showMealPrepDrawer]);
  const handlePremiumScroll = e => {
    setPremiumScrolled(e.target.scrollTop > 30);
  };

  // Premium Irish Recipe Card with stepper functionality
  const PremiumIrishCard = ({
    meal,
    mealId
  }) => {
    const quantity = cart[mealId] || 0;
    const handleAdd = e => {
      e.stopPropagation();
      setCart(prev => ({
        ...prev,
        [mealId]: (prev[mealId] || 0) + 1
      }));
    };
    const handleRemove = e => {
      e.stopPropagation();
      setCart(prev => {
        const c = {
          ...prev
        };
        if (c[mealId] > 1) c[mealId] -= 1;else delete c[mealId];
        return c;
      });
    };
    useEffect(() => {}, [quantity]);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        background: 'rgba(255,255,255,0.1)',
        borderRadius: 12,
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: '100%',
        aspectRatio: '1/1',
        position: 'relative'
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
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        bottom: '10px',
        right: '10px',
        zIndex: 5
      }
    }, quantity === 0 ? /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: handleAdd,
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 36,
        height: 36,
        background: 'var(--text-primary, #000000)',
        border: 'none',
        borderRadius: '50%',
        cursor: 'pointer',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
        transition: 'all 0.2s ease'
      },
      onMouseEnter: e => {
        e.target.style.transform = 'scale(1.1)';
        e.target.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.2)';
      },
      onMouseLeave: e => {
        e.target.style.transform = 'scale(1)';
        e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.15)';
      }
    }, Icons.plus(16, 'var(--color-neutral-fg-inverse)')) : /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        background: 'var(--text-primary, #000000)',
        border: 'none',
        borderRadius: '50px',
        overflow: 'hidden',
        height: 36,
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)'
      }
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: handleRemove,
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 36,
        height: 36,
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        transition: 'all 0.2s ease'
      }
    }, Icons.minus(14, 'var(--color-neutral-fg-inverse)')), /*#__PURE__*/React.createElement("span", {
      style: {
        width: 20,
        textAlign: 'center',
        fontFamily: 'var(--font-body)',
        fontSize: 12,
        fontWeight: 'var(--fw-bold)',
        color: 'var(--color-neutral-fg-inverse)'
      }
    }, quantity), /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: handleAdd,
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 36,
        height: 36,
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        transition: 'all 0.2s ease'
      }
    }, Icons.plus(14, 'var(--color-neutral-fg-inverse)'))))), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--fs-sm)',
        fontWeight: 'var(--fw-bold)',
        color: 'white',
        marginBottom: 2,
        lineHeight: 1.3
      }
    }, meal.name), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 11,
        color: 'rgba(255,255,255,0.7)',
        marginBottom: 2
      }
    }, meal.time, " \xB7 680 kcal \xB7 42g protein"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 11,
        color: 'rgba(255,255,255,0.7)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 'var(--fw-bold)',
        color: 'white'
      }
    }, meal.price), " per serving")));
  };
  const MEALS_NEEDED = planSize || 6;
  const totalItems = Object.values(cart).reduce((sum, q) => sum + q, 0);
  const mealsRemaining = Math.max(0, MEALS_NEEDED - totalItems);
  const handleScroll = e => {
    const scrollTop = e.target.scrollTop;

    // Collapse header when scrolled past threshold
    if (scrollTop > 50) {
      setIsHeaderCollapsed(true);
    } else {
      setIsHeaderCollapsed(false);
    }

    // Hide cart while actively scrolling
    setIsScrolling(true);
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }
    scrollTimeoutRef.current = setTimeout(() => {
      setIsScrolling(false);
    }, 150);
  };
  const addToCart = _cartStore.addMeal;
  const removeFromCart = id => _cartStore.removeMeal(id);
  const handleAddMeal = meal => {
    if (meal.customizable && (cart[meal.id] || 0) === 0) {
      setCustomizeMeal(meal);
    } else {
      addToCart(meal.id);
    }
  };

  // === CONCEPT 5: New Components ===

  function FilterResultsSkeleton() {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '0 var(--container-padding)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 'var(--grid-gap)'
      }
    }, Array.from({
      length: 6
    }).map((_, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        borderRadius: 12,
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "skeleton-shimmer",
      style: {
        width: '100%',
        aspectRatio: '4/3',
        borderRadius: 12
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '10px 0'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "skeleton-shimmer",
      style: {
        width: '80%',
        height: 14,
        borderRadius: 4,
        marginBottom: 8
      }
    }), /*#__PURE__*/React.createElement("div", {
      className: "skeleton-shimmer",
      style: {
        width: '50%',
        height: 12,
        borderRadius: 4
      }
    }))))));
  }
  function FilterResultsHeader({
    count,
    onReset
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '14px var(--container-padding) 8px'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-headline)',
        fontSize: 'var(--fs-lg)',
        fontWeight: 'var(--fw-bold)',
        color: 'var(--text-primary, #000000)'
      }
    }, count, " results"), /*#__PURE__*/React.createElement("button", {
      onClick: onReset,
      style: {
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--fs-sm)',
        fontWeight: 'var(--fw-semibold)',
        color: '#000000',
        textDecoration: 'underline',
        padding: '4px 0'
      }
    }, "Reset"));
  }
  function FilteredResultsGrid() {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '0 var(--container-padding)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 'var(--grid-gap)'
      }
    }, mealsData.map(meal => /*#__PURE__*/React.createElement(ProductCard, {
      key: meal.id,
      meal: meal,
      quantity: cart[meal.id] || 0,
      onAdd: () => handleAddMeal(meal),
      onRemove: () => removeFromCart(meal.id),
      onCardClick: () => setShowProductDetails(meal),
      fullWidth: meal.label === 'Premium'
    }))));
  }

  // === END CONCEPT 5 Components ===

  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100
    }
  }, /*#__PURE__*/React.createElement(StatusBar, null)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 50,
      left: 0,
      right: 0,
      zIndex: 20,
      transition: 'transform 0.2s ease, opacity 0.2s ease',
      transform: isHeaderCollapsed ? 'translateY(-74px)' : 'translateY(0)',
      opacity: isHeaderCollapsed ? 0 : 1,
      pointerEvents: isHeaderCollapsed ? 'none' : 'auto'
    }
  }, /*#__PURE__*/React.createElement(WeekNavigation, null)), /*#__PURE__*/React.createElement("div", {
    className: "scroll-area",
    onScroll: handleScroll,
    style: {
      position: 'absolute',
      top: isHeaderCollapsed ? 50 : 114,
      left: 0,
      right: 0,
      bottom: isHeaderCollapsed ? 0 : 78,
      overflowY: 'auto',
      paddingTop: 0,
      paddingBottom: 150,
      transition: 'top 0.2s ease, bottom 0.2s ease, padding-top 0.2s ease'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--color-page-bg)',
      borderBottom: '1px solid #e5e5e5',
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex'
    }
  }, menuTabs.map(tab => /*#__PURE__*/React.createElement("button", {
    key: tab,
    onClick: () => {
      setActiveMenuTab(tab);
      if (tab === "HelloFresh Market") setActiveCategory('Market');else if (activeCategory === 'Market') setActiveCategory('For You');
    },
    style: {
      flex: 1,
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: '12px 16px 10px',
      textAlign: 'center',
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      fontWeight: activeMenuTab === tab ? 700 : 400,
      color: activeMenuTab === tab ? '#111' : '#666',
      borderBottom: activeMenuTab === tab ? '2.5px solid #111' : '2.5px solid transparent',
      whiteSpace: 'nowrap'
    }
  }, tab)))), activeCategory !== 'Market' && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: 'var(--color-page-bg)',
      paddingTop: 10,
      paddingBottom: 12
    }
  }, /*#__PURE__*/React.createElement(FilterTagsRow, {
    onOpenSortFilter: () => setShowSortFilterDrawer(true),
    hasActiveFilters: hasActiveFilters,
    selectedFilters: selectedFilters,
    onToggleFilter: toggleFilter,
    onOpenCategoryDrawer: openCategoryDrawer,
    getDynamicFilterOrder: getDynamicFilterOrder,
    sortBy: filterSortBy,
    onSortChange: setFilterSortBy,
    onSearchClick: function () {
      handleSearchClick('meals');
    }
  })), activeCategory !== 'Market' && /*#__PURE__*/React.createElement(YourMealsSwimlane, {
    cart: cart,
    onAdd: handleAddMeal,
    onRemove: removeFromCart,
    onCardClick: meal => setShowProductDetails(meal),
    customizations: customizations
  }), activeCategory !== 'Market' && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement(BenefitsWidget, null)), (showFilteredResults || isFilterLoading) && /*#__PURE__*/React.createElement(FilterResultsHeader, {
    count: 34,
    onReset: resetFilters
  }), isFilterLoading ? /*#__PURE__*/React.createElement(FilterResultsSkeleton, null) : showFilteredResults ? /*#__PURE__*/React.createElement(FilteredResultsGrid, null) : /*#__PURE__*/React.createElement(React.Fragment, null, !contentConfig.showMarketContent && /*#__PURE__*/React.createElement(Swimlane, _extends({}, SWIMLANE_CONFIGS.yourFavourites, {
    cart: cart,
    onAdd: handleAddMeal,
    onRemove: removeFromCart,
    onCardClick: function (meal) {
      setShowProductDetails(meal);
    },
    onShowAll: function () {
      setShowYourFavNestedPage(true);
    }
  })), contentConfig.showKidFriendly && /*#__PURE__*/React.createElement(Swimlane, _extends({}, SWIMLANE_CONFIGS.kidFriendly, {
    cart: cart,
    onAdd: handleAddMeal,
    onRemove: removeFromCart,
    onCardClick: function (meal) {
      setShowProductDetails(meal);
    },
    onShowAll: function () {
      setShowKidFriendlyNestedPage(true);
    }
  })), contentConfig.showFamilyFavourites && /*#__PURE__*/React.createElement(Swimlane, _extends({}, SWIMLANE_CONFIGS.familyFavourites, {
    cart: cart,
    onAdd: handleAddMeal,
    onRemove: removeFromCart,
    onCardClick: function (meal) {
      setShowProductDetails(meal);
    },
    onShowAll: function () {
      setShowQuickEasyNestedPage(true);
    }
  })), contentConfig.showTopRated && /*#__PURE__*/React.createElement(Swimlane, _extends({}, SWIMLANE_CONFIGS.topRated, {
    cart: cart,
    onAdd: handleAddMeal,
    onRemove: removeFromCart,
    onCardClick: function (meal) {
      setShowProductDetails(meal);
    },
    onShowAll: function () {
      setShowTop10NestedPage(true);
    }
  })), contentConfig.showHealthConscious && /*#__PURE__*/React.createElement(Swimlane, _extends({}, SWIMLANE_CONFIGS.healthConscious, {
    cart: cart,
    onAdd: handleAddMeal,
    onRemove: removeFromCart,
    onCardClick: function (meal) {
      setShowProductDetails(meal);
    },
    onShowAll: function () {
      setShowHealthConsciousNestedPage(true);
    }
  })), contentConfig.showNewMeals && /*#__PURE__*/React.createElement(Swimlane, _extends({}, SWIMLANE_CONFIGS.newMeals, {
    cart: cart,
    onAdd: handleAddMeal,
    onRemove: removeFromCart,
    onCardClick: function (meal) {
      setShowProductDetails(meal);
    },
    onShowAll: function () {
      setShowNewMealsNestedPage(true);
    }
  })), contentConfig.showRecipeGrid && /*#__PURE__*/React.createElement(RecipeGridCarousel, null), contentConfig.showDoubleProtein && /*#__PURE__*/React.createElement(Swimlane, _extends({}, SWIMLANE_CONFIGS.doubleProtein, {
    cart: cart,
    onAdd: handleAddMeal,
    onRemove: removeFromCart,
    onCardClick: function (meal) {
      setShowProductDetails(meal);
    }
  }))), !showFilteredResults && !isFilterLoading && activeCategory !== 'Market' && /*#__PURE__*/React.createElement(PremiumWidget, {
    meals: premiumMeals,
    cart: cart,
    onAdd: function (meal) {
      handleAddMeal(meal);
    },
    onRemove: function (id) {
      removeFromCart(id);
    },
    onCardClick: function (meal) {
      setShowProductDetails(meal);
    },
    onOpenPremiumPage: function () {
      setShowPremiumPage(true);
    },
    heroMedia: {
      type: 'video',
      src: 'https://c.stocksy.com/a/Zz8500/y2/1226209.mp4'
    }
  }), !showFilteredResults && !isFilterLoading && contentConfig.showPremiumMeat && /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'linear-gradient(to bottom, #024426 0%, #024426 70%, black 100%)',
      marginTop: 16,
      marginBottom: 16,
      marginLeft: -16,
      marginRight: -16,
      padding: '16px 32px 16px 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 'var(--fs-lg)',
      fontWeight: 'var(--fw-bold)',
      color: 'white',
      margin: 0,
      lineHeight: 'var(--lh-md)'
    }
  }, "Happy Spring & Happy Easter"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 0
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowPremiumIrishPage(true),
    style: {
      width: 40,
      height: 40,
      borderRadius: '50%',
      background: 'transparent',
      border: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer'
    }
  }, Icons.chevronRight(24, 'white')))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 300,
      overflow: 'hidden',
      borderRadius: 12
    }
  }, /*#__PURE__*/React.createElement("video", {
    src: "https://c.stocksy.com/a/Zz8500/y2/1226209.mp4",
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
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      width: 145,
      height: 300
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 145,
      height: 145,
      overflow: 'hidden',
      borderRadius: 12
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "./assets/images/easter/easter-dinner-campaign.jpeg",
    alt: "Easter Dinner",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  })), /*#__PURE__*/React.createElement("div", {
    onClick: () => setShowPremiumIrishPage(true),
    style: {
      width: 145,
      height: 145,
      overflow: 'hidden',
      borderRadius: 12,
      position: 'relative',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "./assets/images/easter/easter-dinner-campaign-2.jpeg",
    alt: "View meals",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: '50%',
      background: 'transparent',
      border: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 12,
      fontFamily: 'var(--font-headline)',
      fontSize: 18,
      fontWeight: 'var(--fw-bold)',
      color: 'white'
    }
  }, "12"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      fontWeight: 'var(--fw-medium)',
      color: 'white',
      textAlign: 'center'
    }
  }, "View meals")))))), !showFilteredResults && !isFilterLoading && contentConfig.showAllMealsMealGrid && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 var(--container-padding) 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'var(--grid-gap) var(--grid-gap)',
      marginBottom: 'var(--grid-gap)'
    }
  }, mealsData.slice(0, 4).map(meal => /*#__PURE__*/React.createElement(ProductCard, {
    key: meal.id,
    meal: meal,
    quantity: cart[meal.id] || 0,
    onAdd: () => handleAddMeal(meal),
    onRemove: () => removeFromCart(meal.id),
    onCardClick: () => setShowProductDetails(meal),
    fullWidth: meal.label === 'Premium'
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'var(--grid-gap) var(--grid-gap)',
      marginBottom: 'var(--grid-gap)'
    }
  }, mealsData.slice(4, 9).map(meal => /*#__PURE__*/React.createElement(ProductCard, {
    key: meal.id,
    meal: meal,
    quantity: cart[meal.id] || 0,
    onAdd: () => handleAddMeal(meal),
    onRemove: () => removeFromCart(meal.id),
    onCardClick: () => setShowProductDetails(meal),
    fullWidth: meal.label === 'Premium'
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'var(--grid-gap) var(--grid-gap)',
      marginBottom: 'var(--grid-gap)'
    }
  }, mealsData.slice(9, 14).map(meal => /*#__PURE__*/React.createElement(ProductCard, {
    key: meal.id,
    meal: meal,
    quantity: cart[meal.id] || 0,
    onAdd: () => handleAddMeal(meal),
    onRemove: () => removeFromCart(meal.id),
    onCardClick: () => setShowProductDetails(meal),
    fullWidth: meal.label === 'Premium'
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'var(--grid-gap) var(--grid-gap)',
      marginBottom: 'var(--grid-gap)'
    }
  }, mealsData.slice(14, 16).map(meal => /*#__PURE__*/React.createElement(ProductCard, {
    key: meal.id,
    meal: meal,
    quantity: cart[meal.id] || 0,
    onAdd: () => handleAddMeal(meal),
    onRemove: () => removeFromCart(meal.id),
    onCardClick: () => setShowProductDetails(meal),
    fullWidth: meal.label === 'Premium'
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'var(--grid-gap) var(--grid-gap)',
      marginBottom: 'var(--grid-gap)'
    }
  }, mealsData.slice(16, 18).map(meal => /*#__PURE__*/React.createElement(ProductCard, {
    key: meal.id,
    meal: meal,
    quantity: cart[meal.id] || 0,
    onAdd: () => handleAddMeal(meal),
    onRemove: () => removeFromCart(meal.id),
    onCardClick: () => setShowProductDetails(meal),
    fullWidth: meal.label === 'Premium'
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'var(--grid-gap) var(--grid-gap)',
      marginBottom: 'var(--grid-gap)'
    }
  }, mealsData.slice(18).map(meal => /*#__PURE__*/React.createElement(ProductCard, {
    key: meal.id,
    meal: meal,
    quantity: cart[meal.id] || 0,
    onAdd: () => handleAddMeal(meal),
    onRemove: () => removeFromCart(meal.id),
    onCardClick: () => setShowProductDetails(meal),
    fullWidth: meal.label === 'Premium'
  })))), !showFilteredResults && !isFilterLoading && contentConfig.showTallCardGrid && /*#__PURE__*/React.createElement(TallCardGrid, {
    title: "All Meals",
    meals: mealsData,
    cart: cart,
    onAdd: meal => handleAddMeal(meal),
    onRemove: id => removeFromCart(id),
    onCardClick: meal => setShowProductDetails(meal),
    videoMealIds: [3, 8],
    videoSrc: "./assets/videos/dp-onboarding-hero-salmon.mp4"
  }), !showFilteredResults && !isFilterLoading && contentConfig.showBurgerRecipes && /*#__PURE__*/React.createElement(Swimlane, _extends({}, SWIMLANE_CONFIGS.burgerRecipes, {
    cart: cart,
    onAdd: handleAddMeal,
    onRemove: removeFromCart,
    onCardClick: function (meal) {
      setShowProductDetails(meal);
    }
  })), contentConfig.showMarketContent && /*#__PURE__*/React.createElement(MarketContent, {
    cart: cart,
    onAdd: item => handleAddMeal(item),
    onRemove: id => removeFromCart(id),
    onCardClick: item => setShowProductDetails(item),
    layout: "feed",
    activeMarketCategory: activeMarketCategory,
    setActiveMarketCategory: setActiveMarketCategory,
    onSearchClick: function () {
      handleSearchClick('addons');
    }
  })), /*#__PURE__*/React.createElement(MealSelectionGuidance, {
    totalItems: totalItems,
    planSize: MEALS_NEEDED,
    pricePerServing: 11.82,
    discountPrice: 9.59,
    onCartClick: onCartClick,
    isHidden: isScrolling,
    onContinue: () => setShowCategoriesPage(true)
  }), showMealPrepDrawer && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: '#efe9de',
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
    src: "https://c.stocksy.com/a/HllH00/y2/4235175.mp4",
    autoPlay: true,
    loop: true,
    muted: true,
    playsInline: true,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowMealPrepDrawer(false),
    style: {
      position: 'absolute',
      top: 50,
      left: 16,
      width: 40,
      height: 40,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'rgba(255,255,255,0.9)',
      border: 'none',
      borderRadius: '50%',
      cursor: 'pointer',
      zIndex: 20
    }
  }, Icons.arrowLeft(20, 'var(--color-neutral-fg-darkest)')), /*#__PURE__*/React.createElement("div", {
    className: "scroll-area",
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      overflowY: 'auto',
      zIndex: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 220
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'white',
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      padding: '24px 16px 100px',
      minHeight: 'calc(100vh - 220px)'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 'var(--fs-lg)',
      fontWeight: 'var(--fw-bold)',
      lineHeight: 'var(--lh-md)',
      color: 'var(--text-primary, #000000)',
      margin: '0 0 8px'
    }
  }, "Meal prep made easy"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-sm)',
      color: '#666666',
      margin: '0 0 24px',
      lineHeight: 1.5
    }
  }, "Goodbye to the daily cooking stress"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      padding: '0 24px 0 8px'
    }
  }, [{
    step: '1',
    title: 'Select 2-3x portions',
    desc: 'When choosing your meals, select double or triple portions.'
  }, {
    step: '2',
    title: 'Cook once on Sunday',
    desc: 'Dedicate just 1-2 hours on Sunday to batch cook all your meals.'
  }, {
    step: '3',
    title: 'Store in portions',
    desc: 'Divide your cooked meals into individual containers and store in the fridge.'
  }, {
    step: '4',
    title: 'Reheat & enjoy',
    desc: 'Simply grab a container, reheat, and enjoy a home-cooked meal in minutes.'
  }].map((item, i) => {
    const isActive = mealPrepActiveStep >= i;
    const isLineActive = mealPrepActiveStep >= i + 1;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: 'flex',
        gap: 16,
        marginBottom: i < 3 ? 8 : 0,
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        flexShrink: 0,
        width: 32
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 32,
        height: 32,
        borderRadius: '50%',
        background: isActive ? 'var(--color-brand-green-500)' : '#d1d1d1',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--font-headline)',
        fontSize: 'var(--fs-sm)',
        fontWeight: 'var(--fw-bold)',
        transition: 'background 0.3s ease',
        transform: isActive ? 'scale(1)' : 'scale(0.9)',
        boxShadow: isActive ? '0 2px 8px rgba(7, 122, 70, 0.3)' : 'none'
      }
    }, item.step), i < 3 && /*#__PURE__*/React.createElement("div", {
      style: {
        width: 2,
        height: 36,
        background: '#e0e0e0',
        marginTop: 4,
        position: 'relative',
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: isLineActive ? '100%' : '0%',
        background: 'var(--color-brand-green-500)',
        transition: 'height 0.4s ease'
      }
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        paddingBottom: i < 3 ? 20 : 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--fs-sm)',
        fontWeight: 'var(--fw-bold)',
        color: isActive ? 'black' : '#a0a0a0',
        marginBottom: 4,
        transition: 'color 0.3s ease'
      }
    }, item.title), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--fs-sm)',
        color: isActive ? '#444444' : '#c0c0c0',
        lineHeight: 'var(--lh-sm)',
        transition: 'color 0.3s ease'
      }
    }, item.desc)));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 'var(--fs-md)',
      fontWeight: 'var(--fw-bold)',
      color: 'var(--text-primary, #000000)',
      margin: 0
    }
  }, "Great for batch cooking"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-sm)',
      fontWeight: 'var(--fw-bold)',
      color: 'var(--text-primary, #000000)',
      textDecoration: 'underline',
      cursor: 'pointer'
    }
  }, "See all")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-sm)',
      color: '#666666',
      margin: '0 0 16px 0',
      lineHeight: 1.4
    }
  }, "Recipes that store and reheat well"), /*#__PURE__*/React.createElement("div", {
    ref: dragBatch.ref,
    onMouseDown: dragBatch.onMouseDown,
    onMouseLeave: dragBatch.onMouseLeave,
    onMouseUp: dragBatch.onMouseUp,
    onMouseMove: dragBatch.onMouseMove,
    style: {
      display: 'flex',
      gap: 12,
      overflowX: 'auto',
      marginLeft: -16,
      marginRight: -16,
      paddingLeft: 16,
      paddingRight: 16,
      paddingBottom: 8,
      cursor: 'grab'
    },
    className: "h-scroll"
  }, [{
    id: 'batch-1',
    name: 'Honey garlic shrimp',
    price: '+$10.99',
    time: '30 min',
    img: './assets/images/recipes/b_batch1.jpg'
  }, {
    id: 'batch-2',
    name: 'Chicken rice bowl',
    price: '+$11.99',
    time: '35 min',
    img: './assets/images/recipes/b_batch2.jpg'
  }, {
    id: 'batch-3',
    name: 'Veggie pasta bake',
    price: '+$12.99',
    time: '40 min',
    img: './assets/images/recipes/b_batch3.jpg'
  }, {
    id: 'batch-4',
    name: 'Chicken tacos',
    price: '+$10.99',
    time: '25 min',
    img: './assets/images/recipes/b_batch4.jpg'
  }].map(meal => /*#__PURE__*/React.createElement("div", {
    key: meal.id,
    style: {
      flexShrink: 0,
      width: 140,
      borderRadius: 12,
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      aspectRatio: '1/1',
      position: 'relative'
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
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: '10px',
      right: '10px',
      zIndex: 5
    }
  }, (cart[meal.id] || 0) === 0 ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: e => {
      e.stopPropagation();
      setCart(prev => ({
        ...prev,
        [meal.id]: 1
      }));
      setBatchEditing(prev => ({
        ...prev,
        [meal.id]: true
      }));
      if (batchTimeoutRef.current[meal.id]) clearTimeout(batchTimeoutRef.current[meal.id]);
      batchTimeoutRef.current[meal.id] = setTimeout(() => setBatchEditing(prev => ({
        ...prev,
        [meal.id]: false
      })), 800);
    },
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 36,
      height: 36,
      background: 'var(--text-primary, #000000)',
      border: 'none',
      borderRadius: '50%',
      cursor: 'pointer',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
      transition: 'all 0.2s ease'
    },
    onMouseEnter: e => {
      e.target.style.transform = 'scale(1.1)';
      e.target.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.2)';
    },
    onMouseLeave: e => {
      e.target.style.transform = 'scale(1)';
      e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.15)';
    }
  }, Icons.plus(16, 'var(--color-neutral-fg-inverse)')) : batchEditing[meal.id] ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      background: 'var(--text-primary, #000000)',
      borderRadius: '50px',
      overflow: 'hidden',
      height: 36,
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      setCart(prev => {
        const c = {
          ...prev
        };
        if (c[meal.id] > 1) c[meal.id] -= 1;else delete c[meal.id];
        return c;
      });
      if (batchTimeoutRef.current[meal.id]) clearTimeout(batchTimeoutRef.current[meal.id]);
      batchTimeoutRef.current[meal.id] = setTimeout(() => setBatchEditing(prev => ({
        ...prev,
        [meal.id]: false
      })), 800);
    },
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 36,
      height: 36,
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.2s ease'
    }
  }, Icons.minus(14, 'var(--color-neutral-fg-inverse)')), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      textAlign: 'center',
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      fontWeight: 'var(--fw-bold)',
      color: 'var(--color-neutral-fg-inverse)'
    }
  }, cart[meal.id]), /*#__PURE__*/React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      setCart(prev => ({
        ...prev,
        [meal.id]: (prev[meal.id] || 0) + 1
      }));
      if (batchTimeoutRef.current[meal.id]) clearTimeout(batchTimeoutRef.current[meal.id]);
      batchTimeoutRef.current[meal.id] = setTimeout(() => setBatchEditing(prev => ({
        ...prev,
        [meal.id]: false
      })), 800);
    },
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 36,
      height: 36,
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.2s ease'
    }
  }, Icons.plus(14, 'var(--color-neutral-fg-inverse)'))) : /*#__PURE__*/React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      setBatchEditing(prev => ({
        ...prev,
        [meal.id]: true
      }));
      if (batchTimeoutRef.current[meal.id]) clearTimeout(batchTimeoutRef.current[meal.id]);
      batchTimeoutRef.current[meal.id] = setTimeout(() => setBatchEditing(prev => ({
        ...prev,
        [meal.id]: false
      })), 800);
    },
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 36,
      height: 36,
      background: 'var(--text-primary, #000000)',
      border: 'none',
      borderRadius: '50%',
      cursor: 'pointer',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-sm)',
      fontWeight: 'var(--fw-bold)',
      color: 'var(--color-neutral-fg-inverse)',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
      transition: 'all 0.2s ease'
    }
  }, cart[meal.id]))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 10px',
      background: '#EFE9DE',
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-sm)',
      fontWeight: 'var(--fw-bold)',
      color: 'var(--text-primary, #000000)',
      marginBottom: 4,
      lineHeight: 1.3
    }
  }, meal.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 11,
      color: '#666666'
    }
  }, meal.time, " \xB7 680 kcal")))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      padding: '16px',
      paddingBottom: 8,
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowMealPrepDrawer(false),
    style: {
      width: '100%',
      padding: '12px 24px',
      border: 'none',
      borderRadius: 'var(--radius-button)',
      background: 'black',
      color: 'white',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-md)',
      fontWeight: 'var(--fw-bold)',
      cursor: 'pointer'
    }
  }, "Got it"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      paddingTop: 8,
      paddingBottom: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 134,
      height: 5,
      background: 'var(--color-neutral-fg-default)',
      borderRadius: 10
    }
  })))), /*#__PURE__*/React.createElement(CustomizationDrawer, {
    meal: customizeMeal,
    isOpen: customizeMeal !== null,
    onClose: () => setCustomizeMeal(null),
    onAdd: function (selection) {
      addToCart(customizeMeal.id);
      if (selection) {
        setCustomizations(function (prev) {
          return Object.assign({}, prev, {
            [customizeMeal.id]: selection
          });
        });
      }
    }
  }), /*#__PURE__*/React.createElement(PremiumPage, {
    isOpen: showPremiumPage,
    onClose: function () {
      setShowPremiumPage(false);
    },
    meals: premiumMeals,
    cart: cart,
    onAdd: function (meal) {
      handleAddMeal(meal);
    },
    onRemove: function (id) {
      removeFromCart(id);
    },
    onCardClick: function (meal) {
      setShowProductDetails(meal);
      setShowPremiumPage(false);
    },
    heroMedia: {
      type: 'video',
      src: 'https://c.stocksy.com/a/Zz8500/y2/1226209.mp4'
    }
  }), showPremiumIrishPage && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'black',
      zIndex: 1000,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 50,
      padding: '14px 16px 6px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      zIndex: 15
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      fontWeight: 'var(--fw-semibold)',
      color: 'white'
    }
  }, "9:41"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "12",
    viewBox: "0 0 16 12",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M1 4C2.5 1.5 5 0 8 0C11 0 13.5 1.5 15 4",
    stroke: "white",
    strokeWidth: "1.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3.5 6.5C4.5 5 6 3.5 8 3.5C10 3.5 11.5 5 12.5 6.5",
    stroke: "white",
    strokeWidth: "1.5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "8",
    cy: "9.5",
    r: "1.5",
    fill: "white"
  })), /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "12",
    viewBox: "0 0 17 12",
    fill: "white"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "0",
    y: "4",
    width: "3",
    height: "7",
    rx: "0.5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "4.5",
    y: "2",
    width: "3",
    height: "9",
    rx: "0.5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "9",
    y: "0",
    width: "3",
    height: "11",
    rx: "0.5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "13.5",
    y: "0",
    width: "3",
    height: "11",
    rx: "0.5",
    fillOpacity: "0.3"
  })), /*#__PURE__*/React.createElement("svg", {
    width: "25",
    height: "12",
    viewBox: "0 0 27 13",
    fill: "none"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "1",
    y: "1",
    width: "22",
    height: "11",
    rx: "2.5",
    stroke: "white",
    strokeOpacity: "0.35"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "2.5",
    y: "2.5",
    width: "19",
    height: "8",
    rx: "1.5",
    fill: "white"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M25 5V8.5C25.6 8 25.8 7 25.8 6.5C25.8 6 25.6 5.5 25 5Z",
    fill: "white",
    fillOpacity: "0.4"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 280,
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement("video", {
    src: "https://c.stocksy.com/a/Zz8500/y2/1226209.mp4",
    autoPlay: true,
    loop: true,
    muted: true,
    playsInline: true,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setShowPremiumIrishPage(false);
      setPremiumScrolled(false);
    },
    style: {
      position: 'absolute',
      top: 54,
      left: 16,
      width: 32,
      height: 32,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'rgba(0,0,0,0.3)',
      border: 'none',
      borderRadius: '50%',
      cursor: 'pointer',
      zIndex: 5,
      opacity: premiumScrolled ? 0 : 1,
      pointerEvents: premiumScrolled ? 'none' : 'auto',
      transition: 'opacity 0.3s ease'
    }
  }, Icons.arrowLeft(18, 'white')), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 10,
      background: '#024426',
      padding: '50px 16px 12px',
      opacity: premiumScrolled ? 1 : 0,
      transform: premiumScrolled ? 'translateY(0)' : 'translateY(-20px)',
      transition: 'opacity 0.3s ease, transform 0.3s ease',
      pointerEvents: premiumScrolled ? 'auto' : 'none',
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setShowPremiumIrishPage(false);
      setPremiumScrolled(false);
    },
    style: {
      width: 32,
      height: 32,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'rgba(255,255,255,0.2)',
      border: 'none',
      borderRadius: '50%',
      cursor: 'pointer',
      flexShrink: 0
    }
  }, Icons.arrowLeft(18, 'white')), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 'var(--fs-md)',
      fontWeight: 'var(--fw-bold)',
      color: 'white',
      margin: 0
    }
  }, "Happy Spring & Happy Easter")), /*#__PURE__*/React.createElement("div", {
    className: "scroll-area",
    onScroll: handlePremiumScroll,
    style: {
      position: 'absolute',
      top: 50,
      left: 0,
      right: 0,
      bottom: 0,
      overflowY: 'auto',
      zIndex: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 170
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#024426',
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      padding: '24px 16px 24px',
      minHeight: 'calc(100vh - 220px)'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 'var(--fs-lg)',
      fontWeight: 'var(--fw-bold)',
      color: 'white',
      margin: '8px 0 8px',
      lineHeight: 'var(--lh-md)',
      opacity: premiumScrolled ? 0 : 1,
      height: premiumScrolled ? 0 : 'auto',
      overflow: 'hidden',
      transition: 'opacity 0.3s ease'
    }
  }, "Happy Spring & Happy Easter"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-sm)',
      color: 'rgba(255,255,255,0.8)',
      margin: '0 0 24px',
      lineHeight: 1.5
    }
  }, "Special holiday meals for the season"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 'var(--fs-md)',
      fontWeight: 'var(--fw-bold)',
      color: 'white',
      margin: '0 0 16px 0',
      lineHeight: 'var(--lh-md)'
    }
  }, "All Recipes"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '16px 12px'
    }
  }, [{
    id: 'irish-1',
    name: 'Irish Ribeye Steak',
    subtitle: 'with Garlic Herb Butter',
    price: '+$8.99',
    time: '25 min',
    img: './assets/images/recipes/Specialties-1-Steak with Parmesan Chive Sauce.webp'
  }, {
    id: 'irish-2',
    name: 'Grass-Fed Beef Tenderloin',
    subtitle: 'with Red Wine Reduction',
    price: '+$9.99',
    time: '30 min',
    img: 'https://images.unsplash.com/photo-1558030006-450675393462?w=400&h=400&fit=crop'
  }, {
    id: 'irish-3',
    name: 'Irish Beef Burger',
    subtitle: 'with Aged Cheddar & Bacon',
    price: '+$4.99',
    time: '20 min',
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=400&fit=crop'
  }, {
    id: 'irish-4',
    name: 'Beef Stroganoff',
    subtitle: 'with Egg Noodles & Mushrooms',
    price: '+$6.99',
    time: '35 min',
    img: 'https://images.unsplash.com/photo-1504973960431-1c467e159aa4?w=400&h=400&fit=crop'
  }, {
    id: 'irish-5',
    name: 'Classic Beef Stew',
    subtitle: 'with Root Vegetables',
    price: '+$5.99',
    time: '45 min',
    img: 'https://images.unsplash.com/photo-1534939561126-855b8675edd7?w=400&h=400&fit=crop'
  }, {
    id: 'irish-6',
    name: 'Pepper Crusted Sirloin',
    subtitle: 'with Roasted Potatoes',
    price: '+$7.99',
    time: '25 min',
    img: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&h=400&fit=crop'
  }, {
    id: 'irish-7',
    name: 'Beef Wellington',
    subtitle: 'with Mushroom Duxelles',
    price: '+$9.49',
    time: '50 min',
    img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=400&fit=crop'
  }, {
    id: 'irish-8',
    name: 'Irish Cottage Pie',
    subtitle: 'with Creamy Mashed Potatoes',
    price: '+$5.49',
    time: '40 min',
    img: 'https://images.unsplash.com/photo-1577906096429-f73c2c312435?w=400&h=400&fit=crop'
  }, {
    id: 'irish-9',
    name: 'Guinness Braised Short Ribs',
    subtitle: 'with Colcannon',
    price: '+$8.49',
    time: '55 min',
    img: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&h=400&fit=crop'
  }, {
    id: 'irish-10',
    name: 'Beef & Ale Pie',
    subtitle: 'with Flaky Pastry',
    price: '+$6.49',
    time: '45 min',
    img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=400&fit=crop'
  }, {
    id: 'irish-11',
    name: 'Pan-Seared Filet Mignon',
    subtitle: 'with Peppercorn Sauce',
    price: '+$9.99',
    time: '30 min',
    img: 'https://images.unsplash.com/photo-1558030137-a56c1b004fa3?w=400&h=400&fit=crop'
  }, {
    id: 'irish-12',
    name: 'Irish Beef Tacos',
    subtitle: 'with Whiskey Glaze',
    price: '+$4.49',
    time: '25 min',
    img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=400&fit=crop'
  }].map(meal => /*#__PURE__*/React.createElement(PremiumIrishCard, {
    key: meal.id,
    meal: meal,
    mealId: meal.id
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: 200,
      background: 'linear-gradient(to bottom, transparent 0%, black 100%)',
      pointerEvents: 'none',
      zIndex: 3
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setShowPremiumIrishPage(false);
      setPremiumScrolled(false);
    },
    style: {
      position: 'absolute',
      top: 50,
      left: 16,
      width: 40,
      height: 40,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'rgba(255,255,255,0.9)',
      border: 'none',
      borderRadius: '50%',
      cursor: 'pointer',
      zIndex: 20,
      opacity: premiumScrolled ? 0 : 1,
      pointerEvents: premiumScrolled ? 'none' : 'auto',
      transition: 'opacity 0.3s ease'
    }
  }, Icons.arrowLeft(20, 'var(--color-neutral-fg-darkest)'))), /*#__PURE__*/React.createElement(MarketNestedPage, {
    isOpen: showCategoriesPage,
    onClose: () => setShowCategoriesPage(false),
    cart: cart,
    onAdd: item => handleAddMeal(item),
    onRemove: id => removeFromCart(id),
    onCartClick: onCartClick,
    totalItems: totalItems,
    onSearchClick: function () {
      handleSearchClick('addons');
    }
  }), activeCategoryDrawers.has('foodType') && /*#__PURE__*/React.createElement(FoodTypeFilterDrawer, {
    selectedFilters: selectedFilters,
    onToggleFilter: toggleFilter,
    onClose: () => closeCategoryDrawer('foodType')
  }), activeCategoryDrawers.has('sortBy') && /*#__PURE__*/React.createElement(SortDrawer, {
    section: FILTER_SECTIONS.find(s => s.key === 'sortBy'),
    sortBy: filterSortBy,
    onSortChange: setFilterSortBy,
    onClose: () => closeCategoryDrawer('sortBy')
  }), FILTER_SECTIONS.filter(section => section.key !== 'dishType' && section.key !== 'cuisine' && section.key !== 'sortBy').map(section => activeCategoryDrawers.has(section.key) && /*#__PURE__*/React.createElement(CategoryFilterDrawer, {
    key: section.key,
    section: section,
    selectedFilters: selectedFilters,
    onToggleFilter: toggleFilter,
    onClose: () => closeCategoryDrawer(section.key)
  })), showSortFilterDrawer && /*#__PURE__*/React.createElement(SortFilterDrawer, {
    selectedFilters: selectedFilters,
    onToggleFilter: toggleFilter,
    onClose: () => setShowSortFilterDrawer(false),
    sortBy: filterSortBy,
    onSortChange: setFilterSortBy
  }), /*#__PURE__*/React.createElement(ProductDetailsDrawer, {
    meal: showProductDetails,
    isOpen: showProductDetails !== null,
    onClose: () => setShowProductDetails(null),
    quantity: showProductDetails ? cart[showProductDetails.id] || 0 : 0,
    onAddToBox: meal => {
      setCart(prev => ({
        ...prev,
        [meal.id]: (prev[meal.id] || 0) + 1
      }));
    },
    onRemoveFromBox: meal => {
      setCart(prev => {
        var next = Object.assign({}, prev);
        if (next[meal.id] > 1) {
          next[meal.id] -= 1;
        } else {
          delete next[meal.id];
        }
        return next;
      });
    }
  }), showSearchPage && /*#__PURE__*/React.createElement(SearchNestedPage, {
    isOpen: showSearchPage,
    onClose: function () {
      setShowSearchPage(false);
    },
    cart: cart,
    onAdd: handleAddMeal,
    onRemove: removeFromCart,
    onCardClick: function (meal) {
      setShowProductDetails(meal);
    },
    initialTab: searchInitialTab,
    weekLabel: "Wed, Mar 1st"
  }), showQuickEasyNestedPage && /*#__PURE__*/React.createElement("div", {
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
      background: '#1a5c35',
      display: 'flex',
      alignItems: 'center',
      padding: '48px 16px 14px',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowQuickEasyNestedPage(false),
    style: {
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      padding: '4px',
      marginRight: 8,
      display: 'flex',
      alignItems: 'center'
    }
  }, Icons.arrowLeft(22, 'white')), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 18,
      fontWeight: 'var(--fw-bold)',
      color: 'white'
    }
  }, "Quick and easy")), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowY: 'auto',
      flex: 1,
      padding: '12px 16px 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, familyFavouritesMeals.map(meal => /*#__PURE__*/React.createElement(ProductCard, {
    key: meal.id,
    meal: meal,
    quantity: cart[meal.id] || 0,
    onAdd: () => handleAddMeal(meal),
    onRemove: () => removeFromCart(meal.id),
    onCardClick: () => setShowProductDetails(meal)
  }))))), showNewMealsNestedPage && /*#__PURE__*/React.createElement("div", {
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
      background: '#1a5c35',
      display: 'flex',
      alignItems: 'center',
      padding: '48px 16px 14px',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowNewMealsNestedPage(false),
    style: {
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      padding: '4px',
      marginRight: 8,
      display: 'flex',
      alignItems: 'center'
    }
  }, Icons.arrowLeft(22, 'white')), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 18,
      fontWeight: 'var(--fw-bold)',
      color: 'white'
    }
  }, "New")), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowY: 'auto',
      flex: 1,
      padding: '12px 16px 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, newMealsMeals.map(meal => /*#__PURE__*/React.createElement(ProductCard, {
    key: meal.id,
    meal: meal,
    quantity: cart[meal.id] || 0,
    onAdd: () => handleAddMeal(meal),
    onRemove: () => removeFromCart(meal.id),
    onCardClick: () => setShowProductDetails(meal)
  }))))), showTop10NestedPage && /*#__PURE__*/React.createElement("div", {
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
      background: '#1a5c35',
      display: 'flex',
      alignItems: 'center',
      padding: '48px 16px 14px',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowTop10NestedPage(false),
    style: {
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      padding: '4px',
      marginRight: 8,
      display: 'flex',
      alignItems: 'center'
    }
  }, Icons.arrowLeft(22, 'white')), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 18,
      fontWeight: 'var(--fw-bold)',
      color: 'white'
    }
  }, "Top 10 meals in the US")), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowY: 'auto',
      flex: 1,
      padding: '12px 16px 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, yourTopRatedMeals.map(meal => /*#__PURE__*/React.createElement(ProductCard, {
    key: meal.id,
    meal: meal,
    quantity: cart[meal.id] || 0,
    onAdd: () => handleAddMeal(meal),
    onRemove: () => removeFromCart(meal.id),
    onCardClick: () => setShowProductDetails(meal),
    rank: meal.rank
  }))))), showHealthConsciousNestedPage && /*#__PURE__*/React.createElement("div", {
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
      background: '#1a5c35',
      display: 'flex',
      alignItems: 'center',
      padding: '48px 16px 14px',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowHealthConsciousNestedPage(false),
    style: {
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      padding: '4px',
      marginRight: 8,
      display: 'flex',
      alignItems: 'center'
    }
  }, Icons.arrowLeft(22, 'white')), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 18,
      fontWeight: 'var(--fw-bold)',
      color: 'white'
    }
  }, "Health conscious")), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowY: 'auto',
      flex: 1,
      padding: '12px 16px 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, healthConsciousMeals.map(meal => /*#__PURE__*/React.createElement(ProductCard, {
    key: meal.id,
    meal: meal,
    quantity: cart[meal.id] || 0,
    onAdd: () => handleAddMeal(meal),
    onRemove: () => removeFromCart(meal.id),
    onCardClick: () => setShowProductDetails(meal)
  }))))), showSpecialtiesNestedPage && /*#__PURE__*/React.createElement("div", {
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
      background: '#1a5c35',
      display: 'flex',
      alignItems: 'center',
      padding: '48px 16px 14px',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowSpecialtiesNestedPage(false),
    style: {
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      padding: '4px',
      marginRight: 8,
      display: 'flex',
      alignItems: 'center'
    }
  }, Icons.arrowLeft(22, 'white')), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 18,
      fontWeight: 'var(--fw-bold)',
      color: 'white'
    }
  }, "Specialties")), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowY: 'auto',
      flex: 1,
      padding: '12px 16px 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, specialtiesMeals.map(meal => /*#__PURE__*/React.createElement(ProductCard, {
    key: meal.id,
    meal: meal,
    quantity: cart[meal.id] || 0,
    onAdd: () => handleAddMeal(meal),
    onRemove: () => removeFromCart(meal.id),
    onCardClick: () => setShowProductDetails(meal)
  }))))), showYourFavNestedPage && /*#__PURE__*/React.createElement("div", {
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
      background: '#1a5c35',
      display: 'flex',
      flexDirection: 'column',
      padding: '48px 16px 16px',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowYourFavNestedPage(false),
    style: {
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      padding: '4px',
      marginRight: 8,
      display: 'flex',
      alignItems: 'center'
    }
  }, Icons.arrowLeft(22, 'white')), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 18,
      fontWeight: 'var(--fw-bold)',
      color: 'white'
    }
  }, "Your favorite recipes")), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'rgba(255,255,255,0.85)',
      fontSize: 13,
      paddingLeft: 38
    }
  }, "Based on what you liked before")), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowY: 'auto',
      flex: 1,
      padding: '12px 16px 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      background: '#f5f0e8',
      borderRadius: 12,
      padding: '14px 16px',
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 18
    }
  }, "\u2B50"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      color: '#333'
    }
  }, "Rate your recipes to get better recommendations.")), Icons.chevronRight(18, '#666')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, yourFavMeals.map(meal => /*#__PURE__*/React.createElement(ProductCard, {
    key: meal.id,
    meal: meal,
    quantity: cart[meal.id] || 0,
    onAdd: () => handleAddMeal(meal),
    onRemove: () => removeFromCart(meal.id),
    onCardClick: () => setShowProductDetails(meal)
  }))))), showAAPIWidgetPage && /*#__PURE__*/React.createElement("div", {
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
      overflowY: 'auto',
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "./assets/images/recipes/Widget Nested - AAPIHeritage_Widget_1x1-Image.webp",
    alt: "AAPI Heritage Month",
    style: {
      width: '100%',
      aspectRatio: '1/1',
      objectFit: 'cover',
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowAAPIWidgetPage(false),
    style: {
      position: 'absolute',
      top: 48,
      left: 16,
      width: 36,
      height: 36,
      borderRadius: '50%',
      background: 'white',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
    }
  }, Icons.arrowLeft(20, '#111')), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#1a5c35',
      borderRadius: '20px 20px 0 0',
      marginTop: -20,
      position: 'relative',
      padding: '24px 20px 20px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      fontFamily: 'var(--font-headline)',
      fontSize: 22,
      fontWeight: 700,
      color: 'white',
      marginBottom: 12
    }
  }, "AAPI Heritage Month"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: 'rgba(255,255,255,0.9)',
      lineHeight: 1.5
    }
  }, "Celebrate Asian American and Pacific Islander Heritage Month with recipes spotlighting rich, diverse flavors of the community."))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 16px 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, aapiMeals.map(meal => /*#__PURE__*/React.createElement(ProductCard, {
    key: meal.id,
    meal: meal,
    quantity: cart[meal.id] || 0,
    onAdd: () => handleAddMeal(meal),
    onRemove: () => removeFromCart(meal.id),
    onCardClick: () => setShowProductDetails(meal)
  })))))), showKidFriendlyNestedPage && /*#__PURE__*/React.createElement("div", {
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
      background: '#1a5c35',
      display: 'flex',
      alignItems: 'center',
      padding: '48px 16px 14px',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowKidFriendlyNestedPage(false),
    style: {
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      padding: '4px',
      marginRight: 8,
      display: 'flex',
      alignItems: 'center'
    }
  }, Icons.arrowLeft(22, 'white')), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 18,
      fontWeight: 'var(--fw-bold)',
      color: 'white'
    }
  }, "Kid Friendly")), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowY: 'auto',
      flex: 1,
      padding: '12px 16px 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, kidFriendlyMeals.map(meal => /*#__PURE__*/React.createElement(ProductCard, {
    key: meal.id,
    meal: meal,
    quantity: cart[meal.id] || 0,
    onAdd: () => handleAddMeal(meal),
    onRemove: () => removeFromCart(meal.id),
    onCardClick: () => setShowProductDetails(meal)
  }))))));
}

// === EXPOSE API ===
Object.assign(window, {
  MenuPage
});