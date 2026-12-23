var {
  useState,
  useEffect,
  useRef
} = React;
function CarouselSkeleton() {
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
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "skeleton-shimmer",
    style: {
      width: '40%',
      height: 20,
      borderRadius: 6
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "skeleton-shimmer",
    style: {
      width: 55,
      height: 14,
      borderRadius: 4
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--item-gap)',
      paddingLeft: 'var(--container-padding)',
      paddingRight: 'var(--container-padding)',
      overflow: 'hidden'
    }
  }, Array.from({
    length: 4
  }).map((_, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flexShrink: 0,
      width: 155
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "skeleton-shimmer",
    style: {
      width: 155,
      height: 155,
      borderRadius: 12,
      marginBottom: 8
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "skeleton-shimmer",
    style: {
      width: '80%',
      height: 12,
      borderRadius: 4,
      marginBottom: 6
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "skeleton-shimmer",
    style: {
      width: '50%',
      height: 10,
      borderRadius: 4
    }
  })))));
}
function YourMealsSkeleton() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 0 16px',
      background: '#EFE9DE'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 var(--container-padding)',
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "skeleton-shimmer",
    style: {
      width: 100,
      height: 18,
      borderRadius: 4
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 var(--container-padding)',
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "skeleton-shimmer",
    style: {
      width: '70%',
      height: 12,
      borderRadius: 4
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      paddingLeft: 'var(--container-padding)',
      paddingRight: 'var(--container-padding)',
      overflow: 'hidden'
    }
  }, Array.from({
    length: 3
  }).map((_, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flexShrink: 0,
      width: 140
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "skeleton-shimmer",
    style: {
      width: 140,
      height: 140,
      borderRadius: 12,
      marginBottom: 8
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "skeleton-shimmer",
    style: {
      width: '80%',
      height: 12,
      borderRadius: 4,
      marginBottom: 6
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "skeleton-shimmer",
    style: {
      width: '50%',
      height: 10,
      borderRadius: 4
    }
  })))));
}
function TabBarSkeleton() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--color-page-bg)',
      borderBottom: '1px solid #e5e5e5',
      padding: '14px 16px 12px',
      display: 'flex',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "skeleton-shimmer",
    style: {
      width: 120,
      height: 16,
      borderRadius: 4
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "skeleton-shimmer",
    style: {
      width: 100,
      height: 16,
      borderRadius: 4
    }
  }));
}
function FilterRowSkeleton() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px var(--container-padding) 12px',
      display: 'flex',
      gap: 8,
      overflow: 'hidden'
    }
  }, Array.from({
    length: 5
  }).map((_, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "skeleton-shimmer",
    style: {
      flexShrink: 0,
      width: 70 + i % 3 * 20,
      height: 32,
      borderRadius: 16
    }
  })));
}
function BenefitsSkeleton() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '16px var(--container-padding)',
      display: 'flex',
      gap: 12,
      overflow: 'hidden'
    }
  }, Array.from({
    length: 3
  }).map((_, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "skeleton-shimmer",
    style: {
      flexShrink: 0,
      width: 200,
      height: 70,
      borderRadius: 12
    }
  })));
}
function FullPageSkeleton() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 100
    }
  }, /*#__PURE__*/React.createElement(YourMealsSkeleton, null), /*#__PURE__*/React.createElement(TabBarSkeleton, null), /*#__PURE__*/React.createElement(FilterRowSkeleton, null), /*#__PURE__*/React.createElement(BenefitsSkeleton, null), /*#__PURE__*/React.createElement(CarouselSkeleton, null), /*#__PURE__*/React.createElement(CarouselSkeleton, null), /*#__PURE__*/React.createElement(CarouselSkeleton, null), /*#__PURE__*/React.createElement(CarouselSkeleton, null));
}
function LazySection({
  children,
  height = 220,
  scrollRoot = null,
  delayMs = 400
}) {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const ref = useRef(null);
  const timerRef = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !isVisible) {
        setIsVisible(true);
      }
    }, {
      threshold: 0.1,
      root: scrollRoot || null
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [scrollRoot]);
  useEffect(() => {
    if (isVisible && !isLoaded) {
      timerRef.current = setTimeout(() => setIsLoaded(true), delayMs);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isVisible, delayMs]);
  if (!isLoaded) {
    return /*#__PURE__*/React.createElement("div", {
      ref: ref,
      style: {
        minHeight: height
      }
    }, /*#__PURE__*/React.createElement(CarouselSkeleton, null));
  }
  return /*#__PURE__*/React.createElement("div", {
    ref: ref
  }, children);
}
Object.assign(window, {
  CarouselSkeleton,
  YourMealsSkeleton,
  TabBarSkeleton,
  FilterRowSkeleton,
  BenefitsSkeleton,
  FullPageSkeleton,
  LazySection
});