var {
  Component
} = React;
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null
    };
  }
  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      error: error
    };
  }
  componentDidCatch(error, errorInfo) {
    this.setState({
      errorInfo: errorInfo
    });
  }
  render() {
    if (this.state.hasError) {
      return /*#__PURE__*/React.createElement("div", {
        style: {
          padding: 24,
          fontFamily: 'var(--font-body)',
          background: 'var(--color-page-bg)',
          minHeight: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          gap: 16
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 48,
          lineHeight: 1
        }
      }, "\u26A0\uFE0F"), /*#__PURE__*/React.createElement("h2", {
        style: {
          fontFamily: 'var(--font-headline)',
          fontSize: 'var(--fs-xl)',
          margin: 0,
          color: 'var(--color-neutral-fg-default)'
        }
      }, "Something broke"), /*#__PURE__*/React.createElement("p", {
        style: {
          fontSize: 'var(--fs-sm)',
          color: 'var(--text-secondary)',
          margin: 0,
          maxWidth: 280,
          lineHeight: 1.4
        }
      }, this.state.error && this.state.error.message), /*#__PURE__*/React.createElement("details", {
        style: {
          fontSize: 'var(--fs-xs)',
          color: 'var(--text-tertiary)',
          maxWidth: 300,
          textAlign: 'left',
          marginTop: 8
        }
      }, /*#__PURE__*/React.createElement("summary", {
        style: {
          cursor: 'pointer'
        }
      }, "Technical details"), /*#__PURE__*/React.createElement("pre", {
        style: {
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
          margin: '8px 0',
          fontSize: '10px',
          lineHeight: 1.3
        }
      }, this.state.errorInfo && this.state.errorInfo.componentStack)), /*#__PURE__*/React.createElement("button", {
        onClick: function () {
          location.reload();
        },
        style: {
          padding: '12px 24px',
          background: 'var(--color-interactive-default)',
          color: '#fff',
          border: 'none',
          borderRadius: 'var(--radius-md)',
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--fs-sm)',
          fontWeight: 'var(--fw-semibold)',
          cursor: 'pointer',
          marginTop: 8
        }
      }, "Reload prototype"));
    }
    return this.props.children;
  }
}
Object.assign(window, {
  ErrorBoundary
});