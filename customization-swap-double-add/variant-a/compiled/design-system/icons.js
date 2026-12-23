// Zest Design System Icons
// Each icon is a function: Icons.arrowLeft(size, color)

var Icons = {
  arrowLeft: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M19 12H5M5 12L12 19M5 12L12 5",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  chevronDown: (size = 16, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 16 16",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 6L8 10L12 6",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  chevronRight: (size = 16, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 16 16",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 4L10 8L6 12",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  chevronLeft: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M15 6L9 12L15 18",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  customize: (size = 16, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 16 16",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2 4H5M5 4C5 5.1 5.9 6 7 6C8.1 6 9 5.1 9 4C9 2.9 8.1 2 7 2C5.9 2 5 2.9 5 4ZM11 4H14M2 12H9M11 12C11 13.1 11.9 14 13 14C14.1 14 15 13.1 15 12C15 10.9 14.1 10 13 10C11.9 10 11 10.9 11 12ZM11 12H14",
    stroke: color,
    strokeWidth: "1.5",
    strokeLinecap: "round"
  })),
  check: (size = 16, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 16 16",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M13.5 4.5L6 12L2.5 8.5",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  star: (size = 16, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 16 16",
    fill: color
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8 0L9.79 5.53L16 5.53L11.1 8.94L12.89 14.47L8 11.06L3.11 14.47L4.9 8.94L0 5.53L6.21 5.53L8 0Z"
  })),
  diamond: (size = 16, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 16 16",
    fill: color
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8 1L15 8L8 15L1 8L8 1Z"
  })),
  sparkle: (size = 16, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 16 16",
    fill: color
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8 0L9 6L16 8L9 10L8 16L7 10L0 8L7 6L8 0Z"
  })),
  leaf: (size = 16, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 16 16",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M14 2C14 2 12 4 8 8C4 12 2 14 2 14M14 2C10 2 6 4 4 6C2 8 2 12 2 14M14 2C14 6 12 10 10 12C8 14 4 14 2 14",
    stroke: color,
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  heart: (size = 16, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 16 16",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8 14.25C7.8 14.25 7.6 14.18 7.44 14.04L2.08 9.04C0.64 7.68 0.64 5.32 2.08 3.96C3.52 2.6 5.76 2.6 7.2 3.96L8 4.72L8.8 3.96C10.24 2.6 12.48 2.6 13.92 3.96C15.36 5.32 15.36 7.68 13.92 9.04L8.56 14.04C8.4 14.18 8.2 14.25 8 14.25Z",
    stroke: color,
    strokeWidth: "1.2",
    fill: "none"
  })),
  plus: (size = 16, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 16 16",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8 3V13M3 8H13",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round"
  })),
  minus: (size = 16, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 16 16",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 8H13",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round"
  })),
  cart: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M9 22C9.55 22 10 21.55 10 21C10 20.45 9.55 20 9 20C8.45 20 8 20.45 8 21C8 21.55 8.45 22 9 22Z",
    stroke: color,
    strokeWidth: "1.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M20 22C20.55 22 21 21.55 21 21C21 20.45 20.55 20 20 20C19.45 20 19 20.45 19 21C19 21.55 19.45 22 20 22Z",
    stroke: color,
    strokeWidth: "1.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M1 1H5L7.68 14.39C7.77 14.83 8.02 15.22 8.38 15.5C8.74 15.78 9.19 15.92 9.64 15.9H19.36C19.81 15.92 20.26 15.78 20.62 15.5C20.98 15.22 21.23 14.83 21.32 14.39L23 6H6",
    stroke: color,
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  sort: (size = 16, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 16 16",
    fill: color
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2 3.5H14M4 7.5H12M6 11.5H10",
    stroke: color,
    strokeWidth: "1.8",
    strokeLinecap: "round"
  })),
  pause: (size = 16, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 16 16",
    fill: color
  }, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "2",
    width: "4",
    height: "12",
    rx: "1",
    fill: color
  }), /*#__PURE__*/React.createElement("rect", {
    x: "9",
    y: "2",
    width: "4",
    height: "12",
    rx: "1",
    fill: color
  })),
  home: (size = 20, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 9L12 2L21 9V20C21 20.55 20.55 21 20 21H4C3.45 21 3 20.55 3 20V9Z"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "9,22 9,12 15,12 15,22"
  })),
  fork_knife: (size = 20, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: color
  }, /*#__PURE__*/React.createElement("path", {
    d: "M7 2V9C7 10.1 6.1 11 5 11H4V22H2V2H4V9H5V2H7ZM18 2C16.9 2 16 3.8 16 6V11H18V22H20V2H18Z"
  })),
  recipeCard: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "4",
    y: "2",
    width: "16",
    height: "20",
    rx: "2"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "8",
    y1: "8",
    x2: "16",
    y2: "8"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "8",
    y1: "12",
    x2: "16",
    y2: "12"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "8",
    y1: "16",
    x2: "16",
    y2: "16"
  })),
  gift: (size = 20, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "8",
    width: "18",
    height: "4",
    rx: "1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 8V22M5 12V20C5 21.1 5.9 22 7 22H17C18.1 22 19 21.1 19 20V12"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 8C12 8 12 4 9 4C7.5 4 6 5 7 7C8 8 12 8 12 8Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 8C12 8 12 4 15 4C16.5 4 18 5 17 7C16 8 12 8 12 8Z"
  })),
  trophy: (size = 20, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 9H4C3 9 2 8 2 7V6C2 5 3 4 4 4H6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M18 9H20C21 9 22 8 22 7V6C22 5 21 4 20 4H18"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M6 4H18V10C18 13.31 15.31 16 12 16C8.69 16 6 13.31 6 10V4Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 16V19M8 22H16M10 19H14"
  })),
  profile: (size = 20, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "8",
    r: "4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M20 21C20 17.13 16.42 14 12 14C7.58 14 4 17.13 4 21"
  })),
  today: (size = 20, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M21.152 10.1539C21.0812 9.37505 21.2785 8.59298 21.7171 7.9303C21.7294 7.9117 21.7411 7.89269 21.7521 7.87331C22.0898 7.28036 22.0819 6.55501 21.7318 5.96958L21.7306 5.96749C21.3817 5.38718 20.755 5.04053 20.0889 5.03335C20.0679 5.03312 20.0469 5.03356 20.0259 5.03465C19.195 5.07809 18.3757 4.84897 17.6994 4.38807C17.692 4.38306 17.6846 4.37816 17.6772 4.37336C14.8938 2.5832 11.0196 2.50842 7.75617 4.35361C4.49104 6.19976 2.62003 9.52794 2.84347 12.7989C2.84452 12.8143 2.84591 12.8295 2.84763 12.8446C2.91856 13.6234 2.72148 14.4054 2.28307 15.0681C2.27086 15.0865 2.25927 15.1054 2.24832 15.1246C1.9102 15.7178 1.91795 16.4435 2.26807 17.0293C2.61624 17.6118 3.24386 17.9603 3.91144 17.9679C3.93264 17.9681 3.95383 17.9677 3.975 17.9666C4.80578 17.9232 5.62495 18.1524 6.30102 18.6134C6.32576 18.6302 6.35108 18.6459 6.37692 18.6603C9.15607 20.4172 13.0018 20.4805 16.2447 18.6458C19.5095 16.7987 21.3807 13.4702 21.1561 10.199C21.155 10.1838 21.1537 10.1688 21.152 10.1539Z",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  cookbook: (size = 20, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M15 2v6l-2-1.5L11 8V2",
    fill: color,
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  store: (size = 20, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 6h18",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 10a4 4 0 0 1-8 0",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  orders: (size = 20, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 4h18v18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4z",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 2v4",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 2v4",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 10h18",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  homeStore: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: color,
    xmlns: "http://www.w3.org/2000/svg"
  }, /*#__PURE__*/React.createElement("path", {
    d: "m12 2 8 6v14h-6v-6h-4v6H4V8l8-6Z"
  })),
  menuStore: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: color,
    xmlns: "http://www.w3.org/2000/svg"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M19 14.518h-4s-.004-.61 0-1l.012-1c.038-2.729.138-4.99.775-7.118.594-1.982 1.662-2.86 3.213-3.222a7.926 7.926 0 0 1 1-.16c.389-.04 1 0 1 0V22h-2v-7.482Zm0-2h-1.987c.04-2.713.139-4.705.69-6.544.268-.896.594-1.274.863-1.473.115-.085.255-.165.434-.236v8.253Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 9.017v-7h2v6h1v-6h2v6h1v-6h2v7a2 2 0 0 1-2 2H8V22H6V11.018H5a2 2 0 0 1-2-2Z"
  })),
  helloFriends: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: color,
    xmlns: "http://www.w3.org/2000/svg"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M22 7h-3.126A4 4 0 0 0 12 3.354 4 4 0 0 0 5.126 7H2v6h2v9h16v-9h2V7Zm-9 13h5v-7h-5v7Zm-2-7H6v7h5v-7Zm2-7c0 .364.097.706.268 1h3.464A2 2 0 1 0 13 6ZM7.268 7h3.464a2 2 0 1 0-3.465 0ZM20 11V9H4v2h16Z"
  })),
  bookmarkOutline: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: color,
    xmlns: "http://www.w3.org/2000/svg"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 3h12a1 1 0 0 1 1 1v17.382a.5.5 0 0 1-.724.447L12 18.618l-6.276 3.211A.5.5 0 0 1 5 21.382V4a1 1 0 0 1 1-1Zm1 2v14.764l5-2.556 5 2.556V5H7Z"
  })),
  settings: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: color,
    xmlns: "http://www.w3.org/2000/svg"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M10.292 2h3.416a1 1 0 0 1 .97.757l.459 1.836a8.02 8.02 0 0 1 1.943 1.123l1.81-.509a1 1 0 0 1 1.137.463l1.708 2.96a1 1 0 0 1-.167 1.22l-1.353 1.316a8.06 8.06 0 0 1 0 2.246l1.353 1.316a1 1 0 0 1 .167 1.22l-1.708 2.96a1 1 0 0 1-1.137.463l-1.81-.509a8.02 8.02 0 0 1-1.943 1.123l-.459 1.836a1 1 0 0 1-.97.757h-3.416a1 1 0 0 1-.97-.757l-.459-1.836a8.02 8.02 0 0 1-1.943-1.123l-1.81.509a1 1 0 0 1-1.137-.463l-1.708-2.96a1 1 0 0 1 .167-1.22l1.353-1.316a8.06 8.06 0 0 1 0-2.246L2.275 9.85a1 1 0 0 1-.167-1.22l1.708-2.96a1 1 0 0 1 1.137-.463l1.81.509a8.02 8.02 0 0 1 1.943-1.123l.459-1.836A1 1 0 0 1 10.292 2Zm.781 2-.389 1.557a1 1 0 0 1-.62.695 6.02 6.02 0 0 0-2.088 1.207 1 1 0 0 1-.927.21l-1.537-.432-.926 1.605 1.148 1.117a1 1 0 0 1 .296.884 6.06 6.06 0 0 0 0 2.314 1 1 0 0 1-.296.884l-1.148 1.117.926 1.605 1.537-.432a1 1 0 0 1 .927.21 6.02 6.02 0 0 0 2.088 1.207 1 1 0 0 1 .62.695l.389 1.557h1.854l.389-1.557a1 1 0 0 1 .62-.695 6.02 6.02 0 0 0 2.088-1.207 1 1 0 0 1 .927-.21l1.537.432.926-1.605-1.148-1.117a1 1 0 0 1-.296-.884 6.06 6.06 0 0 0 0-2.314 1 1 0 0 1 .296-.884l1.148-1.117-.926-1.605-1.537.432a1 1 0 0 1-.927-.21 6.02 6.02 0 0 0-2.088-1.207 1 1 0 0 1-.62-.695L12.927 4h-1.854Z"
  })),
  close: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M18 6L6 18M6 6L18 18",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  truck: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M16 3H1V16H16V3Z",
    stroke: color,
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 8H20L23 11V16H16V8Z",
    stroke: color,
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "5.5",
    cy: "18.5",
    r: "2.5",
    stroke: color,
    strokeWidth: "1.5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "18.5",
    cy: "18.5",
    r: "2.5",
    stroke: color,
    strokeWidth: "1.5"
  })),
  checkCircle: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.709 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.7649 14.1003 1.98232 16.07 2.85999",
    stroke: color,
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M22 4L12 14.01L9 11.01",
    stroke: color,
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  person: (size = 16, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 16 16",
    fill: "none"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "8",
    cy: "5",
    r: "3",
    stroke: color,
    strokeWidth: "1.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M13 14C13 11.24 10.76 9 8 9C5.24 9 3 11.24 3 14",
    stroke: color,
    strokeWidth: "1.5",
    strokeLinecap: "round"
  })),
  swap: (size = 12, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8.1064 5.0602C11.0969 3.30305 14.9801 3.73103 17.5357 6.34414C19.6425 8.4984 20.2969 11.5754 19.4989 14.3029L17.6256 13.4097L18.3492 18.9969L23 15.9723L21.2875 15.1557C22.4137 11.6791 21.6243 7.6958 18.919 4.9296C15.7233 1.66191 10.8666 1.12782 7.12797 3.32732L8.1064 5.0602Z",
    fill: color
  }), /*#__PURE__*/React.createElement("path", {
    d: "M15.8936 18.9398C12.9031 20.6969 9.01987 20.269 6.46434 17.6559C4.35755 15.5016 3.70315 12.4246 4.50114 9.69711L6.37436 10.5903L5.65084 5.00306L1 8.02772L2.71255 8.84428C1.58625 12.3209 2.37573 16.3042 5.08098 19.0704C8.27667 22.3381 13.1334 22.8722 16.872 20.6727L15.8936 18.9398Z",
    fill: color
  })),
  search: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m20 20-4.35-4.35"
  })),
  // ── Profile page icons ──────────────────────────────────────────────────
  bell: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M13.73 21a2 2 0 0 1-3.46 0"
  })),
  wallet: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "1",
    y: "4",
    width: "22",
    height: "16",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M1 10h22"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "17",
    cy: "15",
    r: "1.5",
    fill: color,
    stroke: "none"
  })),
  rewards: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "8",
    r: "6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"
  })),
  myRecipes: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "14 2 14 8 20 8"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "16",
    y1: "13",
    x2: "8",
    y2: "13"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "16",
    y1: "17",
    x2: "8",
    y2: "17"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "10 9 9 9 8 9"
  })),
  promo: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "7",
    y1: "7",
    x2: "7.01",
    y2: "7"
  })),
  payment: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "1",
    y: "4",
    width: "22",
    height: "16",
    rx: "2"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "1",
    y1: "10",
    x2: "23",
    y2: "10"
  })),
  orderHistory: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "14 2 14 8 20 8"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "8",
    y1: "13",
    x2: "16",
    y2: "13"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "8",
    y1: "17",
    x2: "16",
    y2: "17"
  })),
  helpCenter: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "12",
    y1: "17",
    x2: "12.01",
    y2: "17"
  })),
  contact: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
  })),
  feedback: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("polygon", {
    points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
  })),
  logout: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "16 17 21 12 16 7"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "21",
    y1: "12",
    x2: "9",
    y2: "12"
  })),
  // ── Food profile section icons (matched to GLP-1 prototype) ───────────────
  foodDiet: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 3c-1.5 0-2.5.5-3 1.5-.3.6-.3 1.2-.2 1.8-2.8.8-4.8 3.4-4.8 6.7 0 4 3 7 7 7h2c4 0 7-3 7-7 0-3.3-2-5.9-4.8-6.7.1-.6.1-1.2-.2-1.8-.5-1-1.5-1.5-3-1.5z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 13c0 1.5 1.5 3 3 3s3-1.5 3-3"
  })),
  household: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "5",
    r: "2.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 8.5v4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 20v-5.5a3 3 0 0 1 6 0V20"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "5",
    cy: "8",
    r: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M5 11v3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 20v-4a2 2 0 0 1 4 0v4"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "19",
    cy: "8",
    r: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M19 11v3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M17 20v-4a2 2 0 0 1 4 0v4"
  })),
  dietaryHabits: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 14a7 7 0 0 1 7 7H5a7 7 0 0 1 7-7z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 14V11"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 4c0-1 .5-2 2-2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 5c0-1.5.5-3 2-3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 4c0-1 .5-2 2-2"
  })),
  goals: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "13",
    r: "8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 9v4l2.5 2.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 2h6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 2v2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M19.5 6.5l1-1"
  })),
  cookingPrefs: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 2v20"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3v7"
  })),
  thumbUp: (size = 20, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 20 20",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M7 18H4a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h3m4-4v4h4a2 2 0 0 1 2 2l-1 5a2 2 0 0 1-2 2H7V8l4-4z",
    stroke: color,
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  thumbDown: (size = 20, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 20 20",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M13 2h3a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-3m-4 4v-4H5a2 2 0 0 1-2-2l1-5a2 2 0 0 1 2-2h6v8l-4 4z",
    stroke: color,
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  lock: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "11",
    width: "18",
    height: "11",
    rx: "2",
    ry: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 11V7a5 5 0 0 1 10 0v4"
  })),
  planSettings: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "14 2 14 8 20 8"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "8",
    y1: "13",
    x2: "16",
    y2: "13"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "8",
    y1: "17",
    x2: "16",
    y2: "17"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "8",
    y1: "9",
    x2: "10",
    y2: "9"
  })),
  personalInfo: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "7",
    r: "4"
  })),
  foodProfile: (size = 24, color = 'currentColor') => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M18 8h1a4 4 0 0 1 0 8h-1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "6",
    y1: "1",
    x2: "6",
    y2: "4"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "10",
    y1: "1",
    x2: "10",
    y2: "4"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "14",
    y1: "1",
    x2: "14",
    y2: "4"
  }))
};
Object.assign(window, {
  Icons
});