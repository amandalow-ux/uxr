// ========== SWIMLANE CONFIGS ==========
// Inlined from data/swimlane-configs.js — configs and arrays live together here.
// SWIMLANE_CONFIGS exported to window so existing <Swimlane {...SWIMLANE_CONFIGS.x} /> spread still works.
var SWIMLANE_CONFIGS = {
  familyFavourites: {
    title: 'Quick and easy',
    data: familyFavouritesMeals
  },
  topRated: {
    title: 'Top 10 meals in the US',
    data: yourTopRatedMeals,
    showRank: true
  },
  doubleProtein: {
    title: 'Double Protein',
    data: doubleProteinMeals
  },
  burgerRecipes: {
    title: 'Burger Recipes',
    data: burgerRecipesMeals
  },
  yourFavourites: {
    title: 'Your favorite recipes',
    subtitle: 'Based on what you liked before',
    data: yourFavMeals
  },
  newMeals: {
    title: 'New',
    data: newMealsMeals
  },
  healthConscious: {
    title: 'Health conscious',
    data: healthConsciousMeals
  },
  specialties: {
    title: 'Specialties',
    data: specialtiesMeals
  },
  kidFriendly: {
    title: 'Suggested for you',
    data: kidFriendlyMeals
  }
};

// ========== GENERIC SWIMLANE COMPONENT ==========
function Swimlane({
  title,
  subtitle,
  data,
  cart,
  onAdd,
  onRemove,
  onCardClick,
  onShowAll,
  showRank,
  gap
}) {
  var drag = useDragScroll();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 8,
      marginTop: 4,
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: subtitle ? 'flex-start' : 'center',
      padding: '0 var(--container-padding)',
      marginBottom: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 'var(--fs-lg)',
      fontWeight: 'var(--fw-bold)',
      color: 'var(--text-primary, #000000)',
      margin: 0
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      color: '#666',
      margin: '2px 0 0'
    }
  }, subtitle)), onShowAll && /*#__PURE__*/React.createElement("button", {
    onClick: onShowAll,
    style: {
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      padding: '4px 0',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-sm)',
      fontWeight: 'var(--fw-bold)',
      color: 'var(--text-primary, #000000)',
      textDecoration: 'underline'
    }
  }, "Show all"))), /*#__PURE__*/React.createElement("div", {
    ref: drag.ref,
    onMouseDown: drag.onMouseDown,
    onMouseLeave: drag.onMouseLeave,
    onMouseUp: drag.onMouseUp,
    onMouseMove: drag.onMouseMove,
    style: {
      display: 'flex',
      gap: gap || 'var(--card-gap)',
      overflowX: 'auto',
      paddingLeft: 'var(--container-padding)',
      paddingRight: 'var(--container-padding)',
      paddingBottom: 'var(--space-2)',
      cursor: 'grab'
    },
    className: "h-scroll"
  }, data && data.map(function (meal, index) {
    return /*#__PURE__*/React.createElement(SmallProductCard, {
      key: meal.id,
      meal: meal,
      quantity: cart ? cart[meal.id] || 0 : 0,
      onAdd: onAdd ? function () {
        onAdd(meal);
      } : undefined,
      onRemove: onRemove ? function () {
        onRemove(meal.id);
      } : undefined,
      onCardClick: onCardClick ? function () {
        onCardClick(meal);
      } : undefined,
      rank: showRank ? index + 1 : undefined
    });
  })));
}

// ========== AAPI HERITAGE WIDGET ==========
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

// ========== RECIPE GRID CAROUSEL ==========
function RecipeGridCarousel({
  cart,
  onAdd,
  onRemove,
  onShowAAPI
}) {
  var allMeals = [...recipeGridMeals, ...recipeGridMeals2, ...recipeGridMeals3];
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
  }, allMeals.map((meal, index) => {
    const qty = cart[meal.id] || 0;
    const isSelected = qty > 0;
    const isIncluded = !meal.price || meal.price === 'Included';
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: meal.id
    }, index === 10 && /*#__PURE__*/React.createElement(AAPIWidget, {
      onOpen: onShowAAPI || (() => {})
    }), index === 20 && /*#__PURE__*/React.createElement(AsparagusSeasonWidget, null), /*#__PURE__*/React.createElement("div", {
      style: {
        background: isSelected ? '#f2ede4' : 'white',
        borderRadius: 14,
        overflow: 'hidden',
        boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
        display: 'flex',
        flexDirection: 'column'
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
      style: {
        display: 'flex',
        alignItems: 'center',
        background: 'rgba(255,255,255,0.92)',
        borderRadius: 10
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => onRemove(meal.id),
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
      onClick: () => onAdd(meal),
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
      onClick: () => onAdd(meal),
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

// ========== TALL CARD GRID (single-column BAU layout) ==========
function TallCardGrid({
  title,
  subtitle,
  meals,
  cart,
  onAdd,
  onRemove,
  onCardClick,
  onShowAll,
  videoMealIds,
  videoSrc
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 4,
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0 var(--container-padding)',
      marginBottom: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 'var(--fs-lg)',
      fontWeight: 'var(--fw-bold)',
      color: 'var(--text-primary, #000000)',
      margin: 0
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      color: '#666',
      marginTop: 2,
      margin: 0
    }
  }, subtitle)), onShowAll && /*#__PURE__*/React.createElement("button", {
    onClick: onShowAll,
    style: {
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      padding: '4px 0'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-sm)',
      fontWeight: 'var(--fw-bold)',
      color: 'var(--text-primary, #000000)',
      textDecoration: 'underline'
    }
  }, "Show all"))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 var(--container-padding)',
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, meals.map(function (meal) {
    return /*#__PURE__*/React.createElement(ProductCard, {
      key: meal.id,
      meal: meal,
      quantity: cart[meal.id] || 0,
      onAdd: function () {
        onAdd(meal);
      },
      onRemove: function () {
        onRemove(meal.id);
      },
      onCardClick: onCardClick ? function () {
        onCardClick(meal);
      } : undefined,
      videoSrc: videoMealIds && videoMealIds.includes(meal.id) ? videoSrc : undefined
    });
  })));
}
function YourMealsSwimlane({
  cart,
  onAdd,
  onRemove,
  onCardClick,
  customizations,
  onCartClick,
  onContinue,
  totalMeals,
  planSize,
  hasUserEdited,
  subtitle,
  isSkipped,
  onUnskip
}) {
  var scrollRef = React.useRef(null);
  var drag = useDragScroll();
  var yourMealsItems = Object.keys(cart).map(function (id) {
    return findMealById(id);
  }).filter(Boolean);
  var showActions = onCartClick && onContinue;
  var remaining = planSize ? Math.max(planSize - (totalMeals || 0), 0) : 0;
  var isEmpty = yourMealsItems.length === 0;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 0 0',
      background: isSkipped ? 'var(--color-error-light)' : '#EFE9DE'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingLeft: 16,
      paddingRight: 16,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: 'var(--font-body)',
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '0.5px',
      color: isSkipped ? '#B30000' : '#067A46',
      marginBottom: 4
    }
  }, isSkipped ? 'UNSKIP BY WED, JUN 28' : 'EDIT BY SAT, FEB 28'), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontSize: 20,
      fontWeight: 'var(--fw-bold)',
      color: '#111'
    }
  }, "Your meals")), showActions && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onCartClick,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 44,
      height: 44,
      padding: 0,
      border: 'none',
      borderRadius: '50%',
      background: '#067A46',
      cursor: 'pointer',
      position: 'relative',
      flexShrink: 0
    }
  }, Icons.cart(24, 'white'), totalMeals > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: -8,
      right: -10,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: 20,
      height: 20,
      padding: '0 6px',
      background: 'black',
      color: 'white',
      borderRadius: 999,
      border: '2px solid #EFE9DE',
      fontFamily: 'var(--font-body)',
      fontSize: 11,
      fontWeight: 'var(--fw-bold)'
    }
  }, totalMeals)), /*#__PURE__*/React.createElement("button", {
    onClick: yourMealsItems.length >= 2 ? onContinue : undefined,
    disabled: yourMealsItems.length < 2,
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      padding: '8px 24px',
      minWidth: 88,
      border: 'none',
      borderRadius: 'var(--radius-md)',
      background: yourMealsItems.length >= 2 ? 'black' : '#CCCCCC',
      color: yourMealsItems.length >= 2 ? 'white' : '#888',
      cursor: yourMealsItems.length >= 2 ? 'pointer' : 'not-allowed',
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      fontWeight: 'var(--fw-bold)',
      lineHeight: '24px'
    }
  }, "Continue"))), /*#__PURE__*/React.createElement("p", {
    style: {
      paddingLeft: 16,
      paddingRight: 16,
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-sm)',
      fontWeight: 'var(--fw-body)',
      color: 'var(--color-ink-subtle)',
      margin: '0 0 12px',
      lineHeight: 1.4
    }
  }, subtitle || function () {
    var itemCount = yourMealsItems.length;
    if (itemCount === 0) return 'Choose 2 meals to meet the minimum order size';
    if (itemCount === 1) return 'Choose 1 more to meet the minimum order size';
    if (itemCount === 2) return 'Choose 1 more to reach your plan size';
    return 'These meal picks are based on your preferences, including your food profile.';
  }()), isEmpty && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      padding: '16px 16px 24px'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "./assets/images/empty-bowl.png",
    alt: "Empty bowl illustration",
    style: {
      width: 96,
      height: 'auto'
    }
  })), !isEmpty && /*#__PURE__*/React.createElement("div", {
    ref: function (el) {
      scrollRef.current = el;
      drag.ref.current = el;
    },
    onMouseDown: drag.onMouseDown,
    onMouseLeave: drag.onMouseLeave,
    onMouseUp: drag.onMouseUp,
    onMouseMove: drag.onMouseMove,
    style: {
      display: 'flex',
      gap: 12,
      overflowX: 'auto',
      paddingLeft: 16,
      paddingRight: 16,
      paddingBottom: 16,
      scrollbarWidth: 'none',
      cursor: 'grab'
    }
  }, yourMealsItems.map(function (m) {
    return /*#__PURE__*/React.createElement(YourMealsCard, {
      key: m.id,
      meal: m,
      quantity: cart[m.id] || 0,
      onAdd: function () {
        onAdd(m);
      },
      onRemove: function () {
        onRemove(m.id);
      },
      onCardClick: onCardClick,
      isCustomized: customizations && customizations[m.id]
    });
  })));
}
Object.assign(window, {
  SWIMLANE_CONFIGS,
  Swimlane,
  AAPIWidget,
  AsparagusSeasonWidget,
  RecipeGridCarousel,
  YourMealsSwimlane,
  TallCardGrid
});