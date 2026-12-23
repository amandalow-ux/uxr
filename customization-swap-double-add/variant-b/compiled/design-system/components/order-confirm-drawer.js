function OrderConfirmDrawer({
  isOpen,
  onClose,
  onBrowseNextWeek,
  onGoHome,
  deliveryDate,
  cutoffDate
}) {
  if (!isOpen) return null;
  var backdropStyle = {
    position: 'absolute',
    inset: 0,
    background: 'rgba(0, 0, 0, 0.4)',
    zIndex: 1600,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    animation: 'fadeIn 200ms ease forwards'
  };
  var panelStyle = {
    background: '#FFFFFF',
    borderRadius: '16px 16px 0 0',
    boxShadow: '0 -4px 20px rgba(0,0,0,0.12)',
    paddingBottom: 24,
    animation: 'slideUpPanel 340ms cubic-bezier(0.16, 1, 0.3, 1) forwards'
  };
  var handleStyle = {
    width: 40,
    height: 4,
    background: '#D0D0D0',
    borderRadius: 2,
    margin: '10px auto 0'
  };
  var contentStyle = {
    padding: '20px 20px 8px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center'
  };
  var titleStyle = {
    fontFamily: 'var(--font-headline)',
    fontSize: 22,
    fontWeight: 800,
    color: '#232323',
    margin: '8px 0 12px',
    lineHeight: 1.2
  };
  var messageStyle = {
    fontFamily: 'var(--font-body)',
    fontSize: 15,
    color: '#404040',
    lineHeight: 1.5,
    margin: '0 0 16px'
  };
  var primaryBtnStyle = {
    width: '100%',
    height: 48,
    borderRadius: 8,
    fontFamily: 'var(--font-headline)',
    fontWeight: 700,
    fontSize: 16,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#232323',
    color: '#FFFFFF',
    border: '1px solid #232323'
  };
  var secondaryBtnStyle = {
    width: '100%',
    height: 48,
    borderRadius: 8,
    fontFamily: 'var(--font-headline)',
    fontWeight: 700,
    fontSize: 16,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#FFFFFF',
    color: '#232323',
    border: '1px solid #232323'
  };
  var illustrationStyle = {
    width: 120,
    height: 120,
    margin: '8px 0 12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    animation: 'scaleIn 500ms cubic-bezier(0.34, 1.56, 0.64, 1) 200ms both'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: backdropStyle,
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    style: panelStyle,
    onClick: function (e) {
      e.stopPropagation();
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: handleStyle
  }), /*#__PURE__*/React.createElement("div", {
    style: contentStyle
  }, /*#__PURE__*/React.createElement("div", {
    style: illustrationStyle
  }, /*#__PURE__*/React.createElement("svg", {
    width: "120",
    height: "120",
    viewBox: "0 0 120 120",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "30",
    cy: "22",
    r: "3",
    fill: "#F5A623",
    opacity: "0.8"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "92",
    cy: "18",
    r: "2.5",
    fill: "#F5A623",
    opacity: "0.6"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "18",
    cy: "50",
    r: "2",
    fill: "#F5A623",
    opacity: "0.7"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "102",
    cy: "45",
    r: "2.5",
    fill: "#F5A623",
    opacity: "0.7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M25 30l2-4 2 4-4 2 4 2-2 4-2-4-4-2z",
    fill: "#F5A623",
    opacity: "0.6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M95 28l1.5-3 1.5 3-3 1.5 3 1.5-1.5 3-1.5-3-3-1.5z",
    fill: "#F5A623",
    opacity: "0.5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "30",
    y: "52",
    width: "60",
    height: "42",
    rx: "4",
    fill: "#E8D5A3"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "30",
    y: "52",
    width: "60",
    height: "12",
    rx: "2",
    fill: "#D4B87A"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M30 52l8-8h44l8 8H30z",
    fill: "#C9A96A"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "44",
    y: "32",
    width: "4",
    height: "24",
    rx: "2",
    fill: "#067A46"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "52",
    y: "28",
    width: "3.5",
    height: "28",
    rx: "1.75",
    fill: "#0A9254"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "60",
    y: "34",
    width: "3",
    height: "22",
    rx: "1.5",
    fill: "#067A46"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "50",
    cy: "38",
    r: "6",
    fill: "#4CAF50"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "62",
    cy: "40",
    r: "5",
    fill: "#66BB6A"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "70",
    cy: "42",
    r: "4",
    fill: "#81C784"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "38",
    cy: "82",
    r: "12",
    fill: "#067A46"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M32 82l4 4 8-8",
    stroke: "#FFFFFF",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none"
  }))), /*#__PURE__*/React.createElement("h2", {
    style: titleStyle
  }, "Your order is saved!"), /*#__PURE__*/React.createElement("p", {
    style: messageStyle
  }, "Your delivery is scheduled for ", /*#__PURE__*/React.createElement("strong", null, deliveryDate || 'Wed, Mar 8'), ".", /*#__PURE__*/React.createElement("br", null), "You can still make changes until ", /*#__PURE__*/React.createElement("strong", null, cutoffDate || 'Sun, Mar 5'), "."), /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      background: 'var(--color-purple-100)',
      borderRadius: 'var(--radius-lg)',
      padding: '12px 14px',
      display: 'flex',
      alignItems: 'flex-start',
      gap: 10,
      marginBottom: 16,
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 28,
      height: 28,
      borderRadius: '50%',
      background: '#7B2FBE',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      marginTop: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
    fill: "#fff"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-sm)',
      color: '#3D1A6E',
      lineHeight: 1.4
    }
  }, "You saved ", /*#__PURE__*/React.createElement("strong", {
    style: {
      color: 'var(--color-reward-default)'
    }
  }, "$", CHECKOUT_CONFIG.savedAmount.toFixed(2)), " and you will be earning", ' ', /*#__PURE__*/React.createElement("strong", null, CHECKOUT_CONFIG.rewardsPoints.toLocaleString(), " points"), " with this order.", ' ', /*#__PURE__*/React.createElement("span", {
    style: {
      textDecoration: 'underline',
      cursor: 'pointer',
      fontWeight: 600
    }
  }, "View Rewards")))), /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onBrowseNextWeek,
    style: primaryBtnStyle
  }, "Browse next week's menu"), /*#__PURE__*/React.createElement("button", {
    onClick: onGoHome,
    style: secondaryBtnStyle
  }, "Go to Home")))));
}
Object.assign(window, {
  OrderConfirmDrawer
});