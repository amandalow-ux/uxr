// ProfilePage — account hub with user card, plan settings, profile menu items
// Usage: <ProfilePage onOpenFoodProfile={fn} />

var {
  useState
} = React;

// ── User card in the green header ─────────────────────────────────────────────
function ProfileHeader({
  onNotificationClick
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--color-brand-default, #067A46)',
      padding: '16px 16px 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 56,
      height: 56,
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.25)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontWeight: 700,
      fontSize: 18,
      color: '#fff',
      letterSpacing: '0.5px'
    }
  }, "JC")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontWeight: 700,
      fontSize: 20,
      color: '#fff',
      marginBottom: 6
    }
  }, "Jessica"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20
    }
  }, [{
    label: 'Boxes',
    value: '0'
  }, {
    label: 'Box Streak',
    value: '$0'
  }, {
    label: 'Credit',
    value: '$0'
  }].map(function (stat) {
    return /*#__PURE__*/React.createElement("div", {
      key: stat.label
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: 'rgba(255,255,255,0.75)',
        fontSize: 11,
        fontFamily: 'var(--font-body)',
        marginBottom: 1
      }
    }, stat.label), /*#__PURE__*/React.createElement("div", {
      style: {
        color: '#fff',
        fontSize: 15,
        fontWeight: 700,
        fontFamily: 'var(--font-body)'
      }
    }, stat.value));
  }))), /*#__PURE__*/React.createElement("button", {
    onClick: onNotificationClick,
    style: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: 4,
      position: 'relative'
    }
  }, Icons.bell(28, '#fff'), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 4,
      right: 4,
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: '#E53E3E',
      border: '1.5px solid var(--color-brand-default, #067A46)'
    }
  }))));
}

// ── Single menu row — each is its own rounded card ───────────────────────────
function ProfileMenuItem({
  icon,
  label,
  badge,
  subtext,
  locked,
  onPress
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onPress,
    style: {
      display: 'flex',
      alignItems: 'center',
      width: '100%',
      padding: '14px 16px',
      background: 'var(--color-elevation-level-1, #EFE9DE)',
      border: 'none',
      cursor: 'pointer',
      borderRadius: 12,
      marginBottom: 8,
      textAlign: 'left',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 32,
      height: 32,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
      flexShrink: 0,
      color: 'var(--text-primary, #000)'
    }
  }, icon), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      fontWeight: 500,
      color: 'var(--text-primary, #000)'
    }
  }, label), badge && /*#__PURE__*/React.createElement("span", {
    style: {
      background: '#C0392B',
      color: '#fff',
      fontSize: 11,
      fontWeight: 700,
      fontFamily: 'var(--font-body)',
      padding: '2px 8px',
      borderRadius: 99,
      marginRight: 8,
      letterSpacing: '0.2px'
    }
  }, badge), subtext && !badge && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      color: 'var(--text-secondary, #6B6B6B)',
      marginRight: 8
    }
  }, subtext), locked ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-secondary, #6B6B6B)'
    }
  }, Icons.lock(18, 'currentColor')) : /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-secondary, #6B6B6B)'
    }
  }, Icons.chevronRight(18, 'currentColor')));
}

// ── Section wrapper — label + stacked individual item cards ──────────────────
function ProfileSection({
  title,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 8
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-secondary, #6B6B6B)',
      margin: '0 16px 8px'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px'
    }
  }, children));
}

// ── Main ProfilePage ──────────────────────────────────────────────────────────
function ProfilePage({
  onOpenFoodProfile,
  onOpenPlanSettings
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--color-page-bg, #F5F5F0)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(StatusBar, null), /*#__PURE__*/React.createElement(ProfileHeader, {
    onNotificationClick: function () {}
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      WebkitOverflowScrolling: 'touch',
      paddingBottom: 100 // space for bottom nav
    },
    className: "scroll-area"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      background: 'var(--color-elevation-level-1, #EFE9DE)',
      margin: '16px 16px 16px',
      borderRadius: 12,
      padding: '14px 16px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 32,
      height: 32,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
      flexShrink: 0
    }
  }, Icons.planSettings(22, '#000')), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      fontWeight: 500,
      color: 'var(--text-primary, #000)'
    }
  }, "Plan settings"), /*#__PURE__*/React.createElement("button", {
    onClick: onOpenPlanSettings,
    style: {
      background: '#000',
      color: '#fff',
      border: 'none',
      borderRadius: 8,
      padding: '8px 20px',
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 700,
      cursor: 'pointer'
    }
  }, "Edit")), /*#__PURE__*/React.createElement(ProfileSection, {
    title: "Profile setting"
  }, /*#__PURE__*/React.createElement(ProfileMenuItem, {
    icon: Icons.personalInfo(22, '#000'),
    label: "Personal info",
    onPress: function () {}
  }), /*#__PURE__*/React.createElement(ProfileMenuItem, {
    icon: Icons.foodProfile(22, '#000'),
    label: "Food profile",
    badge: "New",
    onPress: onOpenFoodProfile
  }), /*#__PURE__*/React.createElement(ProfileMenuItem, {
    icon: Icons.wallet(22, '#000'),
    label: "Wallet",
    onPress: function () {}
  }), /*#__PURE__*/React.createElement(ProfileMenuItem, {
    icon: Icons.rewards(22, '#000'),
    label: "Rewards",
    onPress: function () {}
  }), /*#__PURE__*/React.createElement(ProfileMenuItem, {
    icon: Icons.myRecipes(22, '#000'),
    label: "My Recipes",
    onPress: function () {}
  }), /*#__PURE__*/React.createElement(ProfileMenuItem, {
    icon: Icons.promo(22, '#000'),
    label: "Redeem Promo Code",
    onPress: function () {}
  }), /*#__PURE__*/React.createElement(ProfileMenuItem, {
    icon: Icons.payment(22, '#000'),
    label: "Payment methods",
    subtext: "Credit card",
    locked: true,
    onPress: function () {}
  }), /*#__PURE__*/React.createElement(ProfileMenuItem, {
    icon: Icons.orderHistory(22, '#000'),
    label: "Order history",
    onPress: function () {}
  })), /*#__PURE__*/React.createElement(ProfileSection, {
    title: "Help & Contact"
  }, /*#__PURE__*/React.createElement(ProfileMenuItem, {
    icon: Icons.helpCenter(22, '#000'),
    label: "Help Center",
    onPress: function () {}
  }), /*#__PURE__*/React.createElement(ProfileMenuItem, {
    icon: Icons.contact(22, '#000'),
    label: "Contact Us",
    onPress: function () {}
  }), /*#__PURE__*/React.createElement(ProfileMenuItem, {
    icon: Icons.feedback(22, '#000'),
    label: "Give Feedback",
    onPress: function () {}
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px 16px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      padding: '14px',
      background: '#fff',
      border: '1.5px solid var(--color-elevation-level-2, #E0D9CB)',
      borderRadius: 12,
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      fontWeight: 600,
      color: '#C0392B',
      cursor: 'pointer'
    }
  }, Icons.logout(20, '#C0392B'), "Log out"))));
}
Object.assign(window, {
  ProfilePage,
  ProfileMenuItem,
  ProfileSection
});