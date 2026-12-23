var {
  useState,
  useEffect,
  useRef
} = React;

// ========== STATUS BAR ==========
function StatusBar() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: 50,
      padding: '14px 16px 6px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      background: 'var(--color-brand-green-500)'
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
  }))));
}

// ========== DRAG-TO-SCROLL HOOK ==========
function useDragScroll() {
  const ref = useRef(null);
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);
  const dragEl = useRef(null);
  const onMouseDown = e => {
    dragEl.current = e.currentTarget;
    isDown.current = true;
    startX.current = e.pageX;
    scrollStart.current = e.currentTarget.scrollLeft;
    e.currentTarget.style.cursor = 'grabbing';
  };
  const onMouseLeave = e => {
    isDown.current = false;
    e.currentTarget.style.cursor = 'grab';
  };
  const onMouseUp = e => {
    isDown.current = false;
    if (dragEl.current) dragEl.current.style.cursor = 'grab';
  };
  const onMouseMove = e => {
    if (!isDown.current || !dragEl.current) return;
    e.preventDefault();
    dragEl.current.scrollLeft = scrollStart.current - (e.pageX - startX.current);
  };
  return {
    ref,
    onMouseDown,
    onMouseLeave,
    onMouseUp,
    onMouseMove
  };
}
Object.assign(window, {
  StatusBar,
  useDragScroll
});