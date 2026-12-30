var {
  useState,
  useEffect,
  useRef
} = React;

// ========== DIALOG ==========
function Dialog({
  isOpen,
  headerText,
  bodyText,
  confirmText,
  cancelText,
  onConfirm,
  onCancel
}) {
  if (!isOpen) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'var(--dialog-overlay)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 999,
      padding: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-modal": "true",
    style: {
      background: 'white',
      borderRadius: 'var(--radius-dialog)',
      padding: 24,
      width: '100%',
      maxWidth: 350,
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, headerText && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-lg)',
      fontWeight: 'var(--fw-bold)',
      lineHeight: 'var(--lh-lg)',
      textAlign: 'center'
    }
  }, headerText), bodyText && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-sm)',
      fontWeight: 'var(--fw-regular)',
      lineHeight: 'var(--lh-sm)',
      textAlign: 'center',
      color: 'var(--text-primary, #000000)'
    }
  }, bodyText), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      marginTop: 12
    }
  }, confirmText && /*#__PURE__*/React.createElement("button", {
    onClick: onConfirm,
    style: {
      padding: '12px 24px',
      borderRadius: 'var(--radius-button)',
      border: 'none',
      background: 'var(--color-neutral-fg-darkest)',
      color: 'white',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-md)',
      lineHeight: 'var(--lh-md)',
      fontWeight: 'var(--fw-bold)',
      cursor: 'pointer',
      width: '100%'
    }
  }, confirmText), cancelText && /*#__PURE__*/React.createElement(SecondaryButton, {
    onClick: onCancel,
    style: {
      width: '100%',
      padding: '12px 24px'
    }
  }, cancelText))));
}

// === EXPOSE API ===
Object.assign(window, {
  Dialog
});