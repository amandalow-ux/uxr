var {
  useState,
  useRef,
  useEffect
} = React;

// ========== BUTTON ==========
// Variants: primary | secondary | tertiary | marketing | negative
// Sizes: sm | md (default) | lg
function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  fullWidth = false,
  leftIcon = null,
  rightIcon = null,
  onClick,
  children
}) {
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    fontFamily: 'var(--font-body)',
    fontWeight: 'var(--fw-semibold)',
    border: 'none',
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    borderRadius: 'var(--radius-md)',
    transition: 'background 0.15s ease, color 0.15s ease',
    width: fullWidth ? '100%' : undefined,
    outline: 'none',
    textDecoration: 'none',
    whiteSpace: 'nowrap'
  };
  const sizes = {
    sm: {
      fontSize: 'var(--fs-sm)',
      padding: '0.5rem 1rem',
      minHeight: '2rem'
    },
    md: {
      fontSize: 'var(--fs-sm)',
      padding: 'var(--button-padding-y) var(--button-padding-x)',
      minHeight: '2.75rem'
    },
    lg: {
      fontSize: 'var(--fs-md)',
      padding: '1rem 2rem',
      minHeight: '3rem'
    }
  };
  const variants = {
    primary: {
      background: disabled || loading ? 'var(--color-interactive-disabled-bg)' : 'var(--color-button-primary-bg)',
      color: disabled || loading ? 'var(--color-interactive-disabled-fg)' : 'var(--color-button-primary-fg)'
    },
    secondary: {
      background: 'transparent',
      color: disabled ? 'var(--color-interactive-disabled-bg)' : 'var(--color-button-secondary-fg)',
      border: disabled ? '1px solid var(--color-interactive-disabled-bg)' : '1px solid var(--color-button-secondary-border)'
    },
    tertiary: {
      background: 'transparent',
      color: disabled ? 'var(--color-interactive-disabled-bg)' : 'var(--color-neutral-fg-default)',
      textDecoration: 'underline'
    },
    marketing: {
      background: disabled ? 'var(--color-interactive-disabled-bg)' : 'var(--color-accent-default)',
      color: disabled ? 'var(--color-interactive-disabled-fg)' : 'var(--color-neutral-fg-default)'
    },
    negative: {
      background: disabled ? 'var(--color-interactive-disabled-bg)' : 'var(--color-button-negative-bg)',
      color: '#ffffff'
    }
  };
  return /*#__PURE__*/React.createElement("button", {
    onClick: !disabled && !loading ? onClick : undefined,
    disabled: disabled || loading,
    style: {
      ...base,
      ...sizes[size],
      ...variants[variant]
    }
  }, loading ? /*#__PURE__*/React.createElement(Spinner, {
    size: "sm",
    inline: true
  }) : leftIcon, children, !loading && rightIcon);
}

// ========== ICON BUTTON ==========
// Variants: primary | secondary | tertiary | over-media
function IconButton({
  variant = 'primary',
  size = 'md',
  disabled = false,
  'aria-label': ariaLabel,
  onClick,
  children
}) {
  const sizes = {
    sm: 32,
    md: 40,
    lg: 48
  };
  const dim = sizes[size];
  const variants = {
    primary: {
      background: 'var(--color-interactive-default)',
      color: '#ffffff',
      border: 'none'
    },
    secondary: {
      background: 'transparent',
      color: 'var(--color-interactive-default)',
      border: '1px solid var(--color-interactive-default)'
    },
    tertiary: {
      background: 'transparent',
      color: 'var(--color-interactive-default)',
      border: 'none'
    },
    'over-media': {
      background: 'rgba(255,255,255,0.85)',
      color: 'var(--color-interactive-default)',
      border: 'none',
      backdropFilter: 'blur(4px)'
    }
  };
  return /*#__PURE__*/React.createElement("button", {
    onClick: !disabled ? onClick : undefined,
    disabled: disabled,
    "aria-label": ariaLabel,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: dim,
      height: dim,
      borderRadius: '50%',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.4 : 1,
      transition: 'background 0.15s ease',
      flexShrink: 0,
      ...variants[variant]
    }
  }, children);
}

// ========== CLOSE BUTTON ==========
function CloseButton({
  size = 'md',
  variant = 'secondary',
  onClick,
  'aria-label': ariaLabel = 'Close'
}) {
  return /*#__PURE__*/React.createElement(IconButton, {
    variant: variant,
    size: size,
    onClick: onClick,
    "aria-label": ariaLabel
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 4L4 12M4 4l8 8",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round"
  })));
}

// ========== BADGE ==========
// Variants: positive | negative | warning | info | neutral | reward
// withStroke: adds a white border (for use on images)
function Badge({
  variant = 'neutral',
  withStroke = false,
  icon = null,
  children
}) {
  const bgMap = {
    positive: 'var(--color-badge-positive-bg)',
    negative: 'var(--color-badge-negative-bg)',
    warning: 'var(--color-badge-warning-bg)',
    info: 'var(--color-badge-info-bg)',
    neutral: 'var(--color-badge-neutral-bg)',
    reward: 'var(--color-badge-reward-bg)'
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.25rem',
      padding: icon && !children ? '0.25rem' : '0.125rem var(--badge-padding-x)',
      background: bgMap[variant],
      color: 'var(--color-badge-fg)',
      borderRadius: 'var(--badge-radius)',
      fontSize: 'var(--fs-xs)',
      fontFamily: 'var(--font-body)',
      fontWeight: 'var(--fw-semibold)',
      lineHeight: '1.25rem',
      border: withStroke ? '2px solid var(--color-badge-border)' : 'none',
      whiteSpace: 'nowrap'
    }
  }, icon, children);
}

// ========== TAG ==========
// Variants: interactive | static
// staticVariant: v0 (sand) | v1 (red) | v2 (green)
// deletable: shows × button
function Tag({
  variant = 'interactive',
  staticVariant = 'v0',
  selected = false,
  deletable = false,
  onDelete,
  onClick,
  children
}) {
  const isStatic = variant === 'static';
  const bgMap = {
    v0: 'var(--color-tag-static-bg-v0)',
    v1: 'var(--color-tag-static-bg-v1)',
    v2: 'var(--color-tag-static-bg-v2)'
  };
  const fgMap = {
    v0: 'var(--color-tag-static-fg-v0)',
    v1: 'var(--color-tag-static-fg-v1)',
    v2: 'var(--color-tag-static-fg-v2)'
  };
  const bg = isStatic ? bgMap[staticVariant] : selected ? 'var(--color-interactive-default)' : 'var(--color-tag-interactive-bg)';
  const fg = isStatic ? fgMap[staticVariant] : selected ? '#ffffff' : 'var(--color-tag-interactive-fg)';
  return /*#__PURE__*/React.createElement("span", {
    onClick: !isStatic ? onClick : undefined,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.25rem',
      padding: '0.25rem 0.625rem',
      background: bg,
      color: fg,
      borderRadius: 'var(--radius-pill)',
      fontSize: 'var(--fs-xs)',
      fontFamily: 'var(--font-body)',
      fontWeight: 'var(--fw-medium)',
      cursor: !isStatic ? 'pointer' : 'default',
      whiteSpace: 'nowrap',
      transition: 'background 0.15s ease, color 0.15s ease',
      border: !isStatic && selected ? 'none' : 'none'
    }
  }, children, deletable && /*#__PURE__*/React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      onDelete && onDelete();
    },
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: 0,
      color: 'inherit',
      marginLeft: 2
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 12 12",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M9 3L3 9M3 3l6 6",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round"
  }))));
}

// ========== TAG GROUP ==========
// mode: single | multi
function TagGroup({
  tags = [],
  mode = 'single',
  onChange
}) {
  const [selected, setSelected] = useState(mode === 'multi' ? [] : null);
  const handleClick = tag => {
    if (mode === 'single') {
      const next = selected === tag ? null : tag;
      setSelected(next);
      onChange && onChange(next);
    } else {
      const next = selected.includes(tag) ? selected.filter(t => t !== tag) : [...selected, tag];
      setSelected(next);
      onChange && onChange(next);
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.5rem'
    }
  }, tags.map(tag => /*#__PURE__*/React.createElement(Tag, {
    key: tag,
    variant: "interactive",
    selected: mode === 'single' ? selected === tag : selected.includes(tag),
    onClick: () => handleClick(tag)
  }, tag)));
}

// ========== NUMBER STEPPER ==========
// bounded: enforces min/max. unbounded: no upper limit
function NumberStepper({
  value = 0,
  min = 0,
  max = undefined,
  step = 1,
  onChange,
  size = 'md'
}) {
  const dec = () => {
    const n = value - step;
    if (n >= min) onChange && onChange(n);
  };
  const inc = () => {
    const n = value + step;
    if (max === undefined || n <= max) onChange && onChange(n);
  };
  const btnSize = size === 'sm' ? 28 : 36;
  const btnStyle = active => ({
    width: btnSize,
    height: btnSize,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: active ? 'var(--color-stepper-bg)' : 'var(--color-stepper-bg)',
    border: 'none',
    borderRadius: 'var(--radius-sm)',
    cursor: active ? 'pointer' : 'not-allowed',
    opacity: active ? 1 : 0.35,
    transition: 'opacity 0.1s ease',
    flexShrink: 0
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.25rem',
      background: 'var(--color-stepper-bg)',
      borderRadius: 'var(--radius-md)',
      padding: '0.25rem',
      border: '1px solid var(--color-stepper-border)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: dec,
    style: btnStyle(value > min),
    "aria-label": "Decrease"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 8h8",
    stroke: "var(--color-brand-darker)",
    strokeWidth: "1.5",
    strokeLinecap: "round"
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: size === 'sm' ? 24 : 28,
      textAlign: 'center',
      fontFamily: 'var(--font-body)',
      fontWeight: 'var(--fw-semibold)',
      fontSize: size === 'sm' ? 'var(--fs-sm)' : 'var(--fs-md)',
      color: 'var(--color-neutral-fg-default)'
    }
  }, value), /*#__PURE__*/React.createElement("button", {
    onClick: inc,
    style: btnStyle(max === undefined || value < max),
    "aria-label": "Increase"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8 4v8M4 8h8",
    stroke: "var(--color-brand-darker)",
    strokeWidth: "1.5",
    strokeLinecap: "round"
  }))));
}

// ========== SPINNER ==========
// variant: default | neutral-dark | inline
function Spinner({
  size = 'md',
  variant = 'default',
  inline = false
}) {
  const dim = {
    sm: 16,
    md: 24,
    lg: 40
  }[size] || 24;
  const color = variant === 'neutral-dark' ? '#ffffff' : 'var(--color-brand-default)';
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: inline ? 'inline-flex' : 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: dim,
    height: dim,
    viewBox: "0 0 24 24",
    fill: "none",
    style: {
      animation: 'spin 0.75s linear infinite'
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9",
    stroke: color,
    strokeOpacity: "0.25",
    strokeWidth: "2.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 3a9 9 0 019 9",
    stroke: color,
    strokeWidth: "2.5",
    strokeLinecap: "round"
  })));
}

// ========== INLINE MESSAGE ==========
// variant: info | success | warning | error
function InlineMessage({
  variant = 'info',
  showClose = false,
  onClose,
  isPill = false,
  children
}) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;
  const config = {
    info: {
      bg: 'var(--color-info-light)',
      fg: 'var(--color-info-default)',
      icon: 'ℹ'
    },
    success: {
      bg: 'var(--color-success-light)',
      fg: 'var(--color-success-default)',
      icon: '✓'
    },
    warning: {
      bg: 'var(--color-warning-light)',
      fg: 'var(--color-warning-default)',
      icon: '⚠'
    },
    error: {
      bg: 'var(--color-error-light)',
      fg: 'var(--color-error-default)',
      icon: '✕'
    }
  };
  const c = config[variant];
  const handleClose = () => {
    setVisible(false);
    onClose && onClose();
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '0.5rem',
      padding: '0.75rem 1rem',
      background: c.bg,
      color: c.fg,
      borderRadius: isPill ? 'var(--radius-pill)' : 'var(--radius-md)',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-sm)',
      lineHeight: 'var(--lh-sm)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flexShrink: 0,
      fontWeight: 'var(--fw-bold)',
      marginTop: 1
    }
  }, c.icon), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, children), showClose && /*#__PURE__*/React.createElement("button", {
    onClick: handleClose,
    style: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      color: 'inherit',
      padding: 0,
      flexShrink: 0,
      lineHeight: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M11 3L3 11M3 3l8 8",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round"
  }))));
}

// ========== DIVIDER ==========
// orientation: horizontal | vertical
function Divider({
  orientation = 'horizontal',
  spacing = 'md'
}) {
  const spacingMap = {
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem'
  };
  const m = spacingMap[spacing];
  if (orientation === 'vertical') {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width: 1,
        alignSelf: 'stretch',
        background: 'var(--color-divider)',
        flexShrink: 0,
        margin: `0 ${m}`
      }
    });
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      width: '100%',
      background: 'var(--color-divider)',
      margin: `${m} 0`
    }
  });
}

// ========== SEGMENTED BUTTON ==========
// options: [{ label, value }]
function SegmentedButton({
  options = [],
  value,
  onChange,
  disabled = false,
  size = 'md'
}) {
  const height = size === 'sm' ? 32 : size === 'lg' ? 44 : 36;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      background: 'var(--color-elevation-level-1)',
      borderRadius: 'var(--radius-md)',
      padding: '0.125rem',
      gap: '0.125rem',
      opacity: disabled ? 0.5 : 1
    }
  }, options.map(opt => {
    const active = value === opt.value;
    return /*#__PURE__*/React.createElement("button", {
      key: opt.value,
      onClick: () => !disabled && onChange && onChange(opt.value),
      style: {
        height,
        padding: '0 1rem',
        background: active ? '#ffffff' : 'transparent',
        border: 'none',
        borderRadius: 'calc(var(--radius-md) - 2px)',
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--fs-sm)',
        fontWeight: active ? 'var(--fw-semibold)' : 'var(--fw-regular)',
        color: active ? 'var(--color-neutral-fg-default)' : 'var(--color-neutral-fg-unselected)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'all 0.15s ease',
        whiteSpace: 'nowrap',
        boxShadow: active ? 'var(--shadow-sm)' : 'none'
      }
    }, opt.label);
  }));
}

// ========== LINK ==========
function Link({
  href = '#',
  inline = false,
  onClick,
  children
}) {
  return /*#__PURE__*/React.createElement("a", {
    href: href,
    onClick: onClick,
    style: {
      color: 'var(--color-brand-default)',
      fontFamily: 'var(--font-body)',
      fontSize: inline ? 'inherit' : 'var(--fs-sm)',
      fontWeight: 'var(--fw-semibold)',
      textDecoration: 'underline',
      cursor: 'pointer'
    }
  }, children);
}

// ========== PROGRESS TRACKER ==========
// steps: [{ label }], currentStep: 0-based index
function ProgressTracker({
  steps = [],
  currentStep = 0
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 0
    }
  }, steps.map((step, i) => {
    const done = i < currentStep;
    const active = i === currentStep;
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: i
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.25rem',
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 28,
        height: 28,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: done ? 'var(--color-brand-default)' : active ? 'var(--color-interactive-default)' : 'var(--color-elevation-level-1)',
        color: done || active ? '#ffffff' : 'var(--color-neutral-fg-unselected)',
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--fs-xs)',
        fontWeight: 'var(--fw-bold)',
        border: active ? '2px solid var(--color-interactive-default)' : 'none'
      }
    }, done ? '✓' : i + 1), step.label && /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--fs-xs)',
        fontWeight: active ? 'var(--fw-semibold)' : 'var(--fw-regular)',
        color: active ? 'var(--color-neutral-fg-default)' : 'var(--color-neutral-fg-unselected)',
        whiteSpace: 'nowrap'
      }
    }, step.label)), i < steps.length - 1 && /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        height: 2,
        minWidth: 16,
        background: i < currentStep ? 'var(--color-brand-default)' : 'var(--color-divider)',
        margin: step.label ? '0 0.25rem 1.25rem' : '0 0.25rem'
      }
    }));
  }));
}

// ========== CHECKBOX ==========
function Checkbox({
  checked = false,
  indeterminate = false,
  disabled = false,
  label,
  onChange
}) {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("input", {
    ref: ref,
    type: "checkbox",
    checked: checked,
    disabled: disabled,
    onChange: e => onChange && onChange(e.target.checked),
    style: {
      position: 'absolute',
      opacity: 0,
      width: '100%',
      height: '100%',
      margin: 0,
      cursor: 'inherit'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 20,
      height: 20,
      borderRadius: 'var(--radius-sm)',
      background: checked || indeterminate ? 'var(--color-interactive-default)' : 'transparent',
      border: checked || indeterminate ? 'none' : '2px solid var(--color-neutral-fg-darker)',
      pointerEvents: 'none'
    }
  }, (checked || indeterminate) && /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 12 12",
    fill: "none"
  }, indeterminate ? /*#__PURE__*/React.createElement("path", {
    d: "M3 6h6",
    stroke: "#fff",
    strokeWidth: "2",
    strokeLinecap: "round"
  }) : /*#__PURE__*/React.createElement("path", {
    d: "M2.5 6l2.5 2.5L9.5 3.5",
    stroke: "#fff",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })))), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-sm)',
      color: 'var(--color-neutral-fg-default)'
    }
  }, label));
}

// ========== RADIO ==========
function Radio({
  checked = false,
  disabled = false,
  label,
  value,
  name,
  onChange
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      width: 20,
      height: 20,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "radio",
    checked: checked,
    disabled: disabled,
    value: value,
    name: name,
    onChange: e => onChange && onChange(e.target.value),
    style: {
      position: 'absolute',
      opacity: 0,
      width: '100%',
      height: '100%',
      margin: 0,
      cursor: 'inherit'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 20,
      height: 20,
      borderRadius: '50%',
      border: checked ? '2px solid var(--color-interactive-default)' : '2px solid var(--color-neutral-fg-darker)',
      pointerEvents: 'none'
    }
  }, checked && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 10,
      height: 10,
      borderRadius: '50%',
      background: 'var(--color-interactive-default)'
    }
  }))), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-sm)',
      color: 'var(--color-neutral-fg-default)'
    }
  }, label));
}

// ========== RADIO GROUP ==========
function RadioGroup({
  options = [],
  value,
  name,
  onChange,
  disabled = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem'
    }
  }, options.map(opt => /*#__PURE__*/React.createElement(Radio, {
    key: opt.value,
    label: opt.label,
    value: opt.value,
    name: name,
    checked: value === opt.value,
    disabled: disabled,
    onChange: onChange
  })));
}

// ========== SWITCH ==========
function Switch({
  checked = false,
  disabled = false,
  label,
  onChange
}) {
  const width = 44,
    height = 24,
    knob = 18;
  const offset = checked ? width - knob - 3 : 3;
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      width,
      height,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: checked,
    disabled: disabled,
    onChange: e => onChange && onChange(e.target.checked),
    style: {
      position: 'absolute',
      opacity: 0,
      width: '100%',
      height: '100%',
      margin: 0,
      cursor: 'inherit'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      width,
      height,
      borderRadius: height / 2,
      background: checked ? 'var(--color-brand-default)' : 'var(--color-interactive-disabled-bg)',
      transition: 'background 0.2s ease',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: (height - knob) / 2,
      left: offset,
      width: knob,
      height: knob,
      borderRadius: '50%',
      background: '#ffffff',
      boxShadow: 'var(--shadow-sm)',
      transition: 'left 0.2s ease',
      pointerEvents: 'none'
    }
  })), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-sm)',
      color: 'var(--color-neutral-fg-default)'
    }
  }, label));
}

// ========== TEXT AREA ==========
function TextArea({
  value = '',
  placeholder = '',
  rows = 4,
  disabled = false,
  error = false,
  hint = '',
  label = '',
  onChange
}) {
  const [focused, setFocused] = useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.375rem',
      width: '100%'
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-sm)',
      fontWeight: 'var(--fw-semibold)',
      color: 'var(--color-neutral-fg-default)'
    }
  }, label), /*#__PURE__*/React.createElement("textarea", {
    value: value,
    placeholder: placeholder,
    rows: rows,
    disabled: disabled,
    onChange: e => onChange && onChange(e.target.value),
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      width: '100%',
      padding: '0.75rem 1rem',
      resize: 'vertical',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-sm)',
      lineHeight: 'var(--lh-md)',
      color: 'var(--color-neutral-fg-default)',
      background: '#ffffff',
      border: `1px solid ${error ? 'var(--color-error-default)' : focused ? 'var(--color-interactive-default)' : 'var(--color-card-outlined-border)'}`,
      borderRadius: 'var(--radius-md)',
      outline: 'none',
      opacity: disabled ? 0.5 : 1,
      cursor: disabled ? 'not-allowed' : 'auto',
      boxSizing: 'border-box'
    }
  }), hint && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-xs)',
      color: error ? 'var(--color-error-default)' : 'var(--color-neutral-fg-unselected)'
    }
  }, hint));
}

// ========== FORM CONTROL ==========
// Full interactive text input with label, hint/error, focus ring, clear button.
// Mirrors ZestInputField from HxD/Zest iOS design system.
// States: default, focused, filled, error, disabled
function FormControl({
  label = '',
  hint = '',
  error = '',
  required = false,
  placeholder = '',
  value: controlledValue,
  onChange,
  disabled = false,
  type = 'text',
  clearable = true,
  children
}) {
  var [internalValue, setInternalValue] = useState(controlledValue || '');
  var [isFocused, setIsFocused] = useState(false);
  var inputRef = useRef(null);
  var currentValue = controlledValue !== undefined ? controlledValue : internalValue;
  var handleChange = function (e) {
    var val = e.target.value;
    if (controlledValue === undefined) setInternalValue(val);
    if (onChange) onChange(val);
  };
  var handleClear = function (e) {
    e.stopPropagation();
    if (controlledValue === undefined) setInternalValue('');
    if (onChange) onChange('');
    if (inputRef.current) inputRef.current.focus();
  };
  var borderColor = error ? 'var(--color-error-default)' : isFocused ? 'var(--color-brand-default)' : 'var(--color-divider)';
  var ringStyle = isFocused && !error ? '0 0 0 2px rgba(6, 122, 70, 0.15)' : error ? '0 0 0 2px rgba(229, 70, 44, 0.1)' : 'none';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.375rem',
      width: '100%',
      opacity: disabled ? 0.5 : 1
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-sm)',
      fontWeight: 'var(--fw-semibold)',
      color: 'var(--color-neutral-fg-default)'
    }
  }, label, required && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-error-default)',
      marginLeft: 2
    }
  }, "*")), children || /*#__PURE__*/React.createElement("div", {
    onClick: function () {
      if (!disabled && inputRef.current) inputRef.current.focus();
    },
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '12px 14px',
      border: '1.5px solid ' + borderColor,
      borderRadius: 10,
      background: disabled ? 'var(--color-neutral-bg-subtle)' : '#ffffff',
      boxShadow: ringStyle,
      transition: 'border-color 0.15s, box-shadow 0.15s',
      cursor: disabled ? 'not-allowed' : 'text'
    }
  }, /*#__PURE__*/React.createElement("input", {
    ref: inputRef,
    type: type,
    value: currentValue,
    placeholder: placeholder,
    disabled: disabled,
    onChange: handleChange,
    onFocus: function () {
      setIsFocused(true);
    },
    onBlur: function () {
      setIsFocused(false);
    },
    style: {
      flex: 1,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-md)',
      color: 'var(--color-neutral-fg-default)',
      cursor: disabled ? 'not-allowed' : 'text'
    }
  }), clearable && currentValue && !disabled && /*#__PURE__*/React.createElement("button", {
    onClick: handleClear,
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 20,
      height: 20,
      borderRadius: 10,
      background: 'var(--color-neutral-bg-subtle)',
      border: 'none',
      cursor: 'pointer',
      padding: 0,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "10",
    height: "10",
    viewBox: "0 0 12 12",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M9 3L3 9M3 3l6 6",
    stroke: "var(--color-neutral-fg-unselected)",
    strokeWidth: "1.5",
    strokeLinecap: "round"
  })))), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-xs)',
      color: error ? 'var(--color-error-default)' : 'var(--color-neutral-fg-unselected)'
    }
  }, error || hint));
}

// ========== DROPDOWN ==========
// options: [{ label, value }]
// multi: allow multiple selections
function Dropdown({
  options = [],
  value = null,
  multi = false,
  placeholder = 'Select...',
  disabled = false,
  onChange
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const selected = multi ? value || [] : value;
  useEffect(() => {
    const handler = e => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);
  const getLabel = () => {
    if (multi) {
      if (!selected || selected.length === 0) return placeholder;
      if (selected.length === 1) return options.find(o => o.value === selected[0])?.label || placeholder;
      return `${selected.length} selected`;
    }
    return options.find(o => o.value === selected)?.label || placeholder;
  };
  const toggle = val => {
    if (multi) {
      const next = selected.includes(val) ? selected.filter(v => v !== val) : [...selected, val];
      onChange && onChange(next);
    } else {
      onChange && onChange(val);
      setOpen(false);
    }
  };
  const isSelected = val => multi ? selected.includes(val) : selected === val;
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      position: 'relative',
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => !disabled && setOpen(o => !o),
    disabled: disabled,
    style: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0.75rem 1rem',
      background: '#ffffff',
      cursor: disabled ? 'not-allowed' : 'pointer',
      border: `1px solid ${open ? 'var(--color-interactive-default)' : 'var(--color-card-outlined-border)'}`,
      borderRadius: 'var(--radius-md)',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-sm)',
      color: selected && (!multi || selected.length > 0) ? 'var(--color-neutral-fg-default)' : 'var(--color-neutral-fg-unselected)',
      opacity: disabled ? 0.5 : 1,
      outline: 'none'
    }
  }, /*#__PURE__*/React.createElement("span", null, getLabel()), /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    fill: "none",
    style: {
      transform: open ? 'rotate(180deg)' : 'none',
      transition: 'transform 0.15s ease',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 6l4 4 4-4",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), open && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 'calc(100% + 4px)',
      left: 0,
      right: 0,
      zIndex: 100,
      background: '#ffffff',
      border: '1px solid var(--color-card-outlined-border)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-lg)',
      maxHeight: 220,
      overflowY: 'auto'
    }
  }, options.map(opt => /*#__PURE__*/React.createElement("div", {
    key: opt.value,
    onClick: () => toggle(opt.value),
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0.625rem 1rem',
      cursor: 'pointer',
      background: isSelected(opt.value) ? 'var(--color-elevation-level-1)' : 'transparent',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-sm)',
      fontWeight: isSelected(opt.value) ? 'var(--fw-semibold)' : 'var(--fw-regular)',
      color: 'var(--color-neutral-fg-default)'
    }
  }, /*#__PURE__*/React.createElement("span", null, opt.label), isSelected(opt.value) && /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2.5 7l3 3L11.5 4",
    stroke: "var(--color-brand-default)",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))))));
}

// ========== DRAWER SHELL ==========
// Unified iOS-style bottom-sheet primitive. All drawers animate.
// Props: onClose (required), size ("auto"|"large"|"full"), maxHeight (override)
// Children: render prop (handleClose) => content
function DrawerShell({
  onClose,
  size,
  maxHeight,
  children
}) {
  var sizeValue = size || 'auto';
  var [isOpen, setIsOpen] = useState(false);
  var [isAnimating, setIsAnimating] = useState(false);
  useEffect(function () {
    setIsAnimating(true);
    var openTimer = setTimeout(function () {
      setIsOpen(true);
    }, 10);
    var cleanupTimer = setTimeout(function () {
      setIsAnimating(false);
    }, 150);
    return function () {
      clearTimeout(openTimer);
      clearTimeout(cleanupTimer);
    };
  }, []);
  var handleClose = function () {
    setIsAnimating(true);
    setIsOpen(false);
    setTimeout(function () {
      setIsAnimating(false);
      onClose();
    }, 100);
  };
  var panelStyle = {};
  if (maxHeight) {
    panelStyle.maxHeight = maxHeight;
  } else if (sizeValue === 'full') {
    panelStyle.maxHeight = '100%';
    panelStyle.borderRadius = '0';
    panelStyle.height = '100%';
  } else if (sizeValue === 'large') {
    panelStyle.maxHeight = 'calc(100% - 56px)';
  }
  var panelClass = 'modern-drawer-panel' + (isAnimating ? ' animating' : '') + (sizeValue === 'full' ? ' full' : '');
  return /*#__PURE__*/React.createElement("div", {
    className: 'modern-drawer-container ' + (isOpen ? 'open' : '')
  }, sizeValue !== 'full' && /*#__PURE__*/React.createElement("div", {
    className: "modern-drawer-backdrop",
    onClick: handleClose
  }), /*#__PURE__*/React.createElement("div", {
    className: panelClass,
    style: panelStyle
  }, sizeValue !== 'full' && /*#__PURE__*/React.createElement("div", {
    className: "modern-drawer-handle",
    onClick: handleClose
  }, /*#__PURE__*/React.createElement("div", {
    className: "modern-drawer-handle-bar"
  })), typeof children === 'function' ? children(handleClose) : children));
}
Object.assign(window, {
  Button,
  IconButton,
  CloseButton,
  Badge,
  Tag,
  TagGroup,
  NumberStepper,
  Spinner,
  InlineMessage,
  Divider,
  SegmentedButton,
  Link,
  ProgressTracker,
  Checkbox,
  Radio,
  RadioGroup,
  Switch,
  TextArea,
  FormControl,
  Dropdown,
  DrawerShell
});