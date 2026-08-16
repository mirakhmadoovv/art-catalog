/* @ds-bundle: {"format":4,"namespace":"DesignSystem_9b75da","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Rule","sourcePath":"components/core/Rule.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"EmptyState","sourcePath":"components/feedback/EmptyState.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"SearchField","sourcePath":"components/forms/SearchField.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"ArtworkCard","sourcePath":"components/gallery/ArtworkCard.jsx"},{"name":"CollectionTile","sourcePath":"components/gallery/CollectionTile.jsx"},{"name":"ImageFrame","sourcePath":"components/gallery/ImageFrame.jsx"},{"name":"WallPlate","sourcePath":"components/gallery/WallPlate.jsx"},{"name":"Breadcrumb","sourcePath":"components/navigation/Breadcrumb.jsx"},{"name":"LanguageSwitcher","sourcePath":"components/navigation/LanguageSwitcher.jsx"},{"name":"NavBar","sourcePath":"components/navigation/NavBar.jsx"},{"name":"Pagination","sourcePath":"components/navigation/Pagination.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"327aa01a28d3","components/core/Button.jsx":"471f1393a846","components/core/Icon.jsx":"bffc129b5503","components/core/IconButton.jsx":"a28f4f1452e7","components/core/Rule.jsx":"ba59d1273c4c","components/core/Tag.jsx":"07b830583931","components/feedback/Dialog.jsx":"30dc6b6a40f6","components/feedback/EmptyState.jsx":"0ebdf669f60c","components/feedback/Tooltip.jsx":"688b50965b91","components/forms/Checkbox.jsx":"a24a7266bc3a","components/forms/Input.jsx":"442500a94bd4","components/forms/SearchField.jsx":"91a29848f2c9","components/forms/Select.jsx":"727caca48098","components/forms/Switch.jsx":"2a5738292f42","components/gallery/ArtworkCard.jsx":"611db2ad3ba3","components/gallery/CollectionTile.jsx":"6535124fae37","components/gallery/ImageFrame.jsx":"2a1ded1883b2","components/gallery/WallPlate.jsx":"12233bce754c","components/navigation/Breadcrumb.jsx":"7cd4eaa6086b","components/navigation/LanguageSwitcher.jsx":"c210410e9e6f","components/navigation/NavBar.jsx":"49b762eac9d2","components/navigation/Pagination.jsx":"7e80579fc357","components/navigation/Tabs.jsx":"0a5c7836dffb","ui_kits/catalog-mobile/FilterSheet.jsx":"6ffaa6d3b92f","ui_kits/catalog-mobile/MobileApp.jsx":"a1b5522942da","ui_kits/catalog-mobile/MobileAuthor.jsx":"7d89cdc60ddb","ui_kits/catalog-mobile/MobileCatalog.jsx":"949d54e9fbe5","ui_kits/catalog-mobile/MobileWork.jsx":"a349587e6a44","ui_kits/catalog/App.jsx":"1ff3f62e2109","ui_kits/catalog/Author.jsx":"a2e7483a98fd","ui_kits/catalog/Catalog.jsx":"9e939847cf6b","ui_kits/catalog/Work.jsx":"ee9ab89f5896","ui_kits/catalog/data.js":"a79ccb69acbd"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.DesignSystem_9b75da = window.DesignSystem_9b75da || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  neutral: {
    color: 'var(--text-muted)',
    border: 'var(--line-soft)',
    bg: 'transparent'
  },
  brass: {
    color: 'var(--brass-300)',
    border: 'var(--gild-line)',
    bg: 'rgba(212,180,87,.07)'
  },
  oxblood: {
    color: 'var(--parchment-100)',
    border: 'var(--oxblood-500)',
    bg: 'var(--oxblood-700)'
  },
  verdigris: {
    color: 'var(--verdigris-500)',
    border: 'rgba(78,127,107,.45)',
    bg: 'rgba(78,127,107,.10)'
  },
  lapis: {
    color: '#8AA6CE',
    border: 'rgba(63,92,135,.5)',
    bg: 'rgba(63,92,135,.14)'
  }
};
function Badge({
  tone = 'neutral',
  children,
  style,
  ...rest
}) {
  const t = TONES[tone] || TONES.neutral;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '4px 9px',
      font: 'var(--type-label)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--ls-label)',
      color: t.color,
      background: t.bg,
      border: `1px solid ${t.border}`,
      borderRadius: 'var(--radius-none)',
      whiteSpace: 'nowrap',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  sm: {
    padding: '7px 16px',
    fontSize: '11px',
    letterSpacing: 'var(--ls-label)'
  },
  md: {
    padding: '11px 24px',
    fontSize: '12px',
    letterSpacing: 'var(--ls-label)'
  },
  lg: {
    padding: '15px 34px',
    fontSize: '13px',
    letterSpacing: 'var(--ls-label)'
  }
};
const VARIANTS = {
  primary: {
    background: 'var(--accent)',
    color: 'var(--text-on-accent)',
    border: '1px solid var(--oxblood-500)',
    boxShadow: 'var(--shadow-plate)'
  },
  gilded: {
    background: 'transparent',
    color: 'var(--brass-300)',
    border: '1px solid var(--gild-line-strong)',
    boxShadow: 'none'
  },
  quiet: {
    background: 'transparent',
    color: 'var(--text-body)',
    border: '1px solid var(--line-soft)',
    boxShadow: 'none'
  },
  ghost: {
    background: 'transparent',
    color: 'var(--text-muted)',
    border: '1px solid transparent',
    boxShadow: 'none'
  }
};
const HOVER = {
  primary: {
    background: 'var(--accent-hover)',
    color: 'var(--parchment-50)',
    borderColor: 'var(--oxblood-400)'
  },
  gilded: {
    background: 'rgba(212,180,87,.10)',
    color: 'var(--brass-200)',
    borderColor: 'var(--brass-300)'
  },
  quiet: {
    background: 'rgba(226,213,190,.06)',
    color: 'var(--text-display)',
    borderColor: 'var(--line-strong)'
  },
  ghost: {
    background: 'rgba(226,213,190,.05)',
    color: 'var(--text-body)',
    borderColor: 'transparent'
  }
};
function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  iconLeft,
  iconRight,
  as = 'button',
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const Tag = as;
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    font: 'var(--type-label)',
    fontWeight: 'var(--fw-medium)',
    textTransform: 'uppercase',
    textDecoration: 'none',
    borderRadius: 'var(--radius-none)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    width: fullWidth ? '100%' : 'auto',
    opacity: disabled ? 0.38 : 1,
    transition: 'background var(--transition-base), color var(--transition-base), border-color var(--transition-base), transform var(--dur-fast) var(--ease-gallery)',
    transform: press && !disabled ? 'translateY(1px)' : 'none',
    ...SIZES[size],
    ...VARIANTS[variant],
    ...(hover && !disabled ? HOVER[variant] : null),
    ...style
  };
  return /*#__PURE__*/React.createElement(Tag, _extends({
    style: base,
    disabled: Tag === 'button' ? disabled : undefined,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false)
  }, rest), iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Lucide icon rendered as a CSS mask so it inherits currentColor. */
function Icon({
  name,
  size = 18,
  strokeless = false,
  style,
  ...rest
}) {
  const url = `https://unpkg.com/lucide-static@0.462.0/icons/${name}.svg`;
  return /*#__PURE__*/React.createElement("span", _extends({
    role: "img",
    "aria-label": name,
    style: {
      display: 'inline-block',
      width: size,
      height: size,
      flex: '0 0 auto',
      background: 'currentColor',
      opacity: strokeless ? 0.7 : 1,
      WebkitMask: `url("${url}") center / contain no-repeat`,
      mask: `url("${url}") center / contain no-repeat`,
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function IconButton({
  icon,
  label,
  size = 'md',
  variant = 'quiet',
  active = false,
  disabled = false,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const box = size === 'sm' ? 30 : size === 'lg' ? 46 : 38;
  const glyph = size === 'sm' ? 14 : size === 'lg' ? 22 : 18;
  const on = active || hover;
  return /*#__PURE__*/React.createElement("button", _extends({
    "aria-label": label,
    title: label,
    disabled: disabled,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      width: box,
      height: box,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'var(--radius-none)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.35 : 1,
      background: variant === 'solid' ? on ? 'var(--accent-hover)' : 'var(--accent)' : on ? 'rgba(226,213,190,.07)' : 'transparent',
      border: variant === 'bare' ? '1px solid transparent' : `1px solid ${on ? 'var(--gild-line)' : 'var(--line-hairline)'}`,
      color: variant === 'solid' ? 'var(--text-on-accent)' : on ? 'var(--brass-300)' : 'var(--text-muted)',
      transition: 'all var(--transition-base)',
      ...style
    }
  }, rest), typeof icon === 'string' ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: glyph
  }) : icon);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Rule.jsx
try { (() => {
/** Horizontal rule. `gilded` draws the brass hairline used between gallery sections;
 *  `ornament` centres a small brass lozenge on the line. */
function Rule({
  gilded = false,
  ornament = false,
  style
}) {
  if (!ornament) {
    return /*#__PURE__*/React.createElement("hr", {
      style: {
        border: 0,
        borderTop: `1px solid ${gilded ? 'var(--gild-line)' : 'var(--line-hairline)'}`,
        margin: 0,
        ...style
      }
    });
  }
  const line = {
    flex: 1,
    height: 1,
    background: gilded ? 'var(--gild-line)' : 'var(--line-hairline)'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--sp-4)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: line
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 5,
      height: 5,
      transform: 'rotate(45deg)',
      background: 'var(--brass-500)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: line
  }));
}
Object.assign(__ds_scope, { Rule });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Rule.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Filter chip / keyword tag. Removable when onRemove is given. */
function Tag({
  children,
  selected = false,
  onRemove,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("span", _extends({
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      padding: '6px 12px',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-body-sm)',
      lineHeight: 1.2,
      color: selected ? 'var(--parchment-50)' : hover ? 'var(--text-display)' : 'var(--text-muted)',
      background: selected ? 'var(--oxblood-700)' : hover ? 'rgba(226,213,190,.05)' : 'transparent',
      border: `1px solid ${selected ? 'var(--oxblood-500)' : 'var(--line-hairline)'}`,
      cursor: onClick ? 'pointer' : 'default',
      transition: 'all var(--transition-base)',
      ...style
    }
  }, rest), children, onRemove && /*#__PURE__*/React.createElement("span", {
    onClick: e => {
      e.stopPropagation();
      onRemove(e);
    },
    style: {
      cursor: 'pointer',
      opacity: .7,
      fontFamily: 'var(--font-body)'
    }
  }, "\xD7"));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function Dialog({
  open = true,
  title,
  eyebrow,
  onClose,
  footer,
  width = 520,
  children,
  style
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 'var(--z-overlay)',
      display: 'grid',
      placeItems: 'center',
      background: 'var(--surface-overlay)',
      backdropFilter: 'var(--blur-overlay)',
      WebkitBackdropFilter: 'var(--blur-overlay)',
      padding: 'var(--sp-6)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width,
      maxWidth: '100%',
      background: 'var(--espresso-700)',
      backgroundImage: 'var(--texture-paper)',
      border: '1px solid var(--gild-line)',
      boxShadow: 'var(--shadow-overlay)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 'var(--sp-4)',
      padding: 'var(--sp-5)',
      borderBottom: '1px solid var(--line-hairline)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, eyebrow && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-label)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--ls-eyebrow)',
      color: 'var(--brass-400)',
      marginBottom: 8
    }
  }, eyebrow), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-light)',
      fontSize: 'var(--fs-title-1)',
      color: 'var(--text-display)',
      lineHeight: 1.15
    }
  }, title)), onClose && /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "x",
    label: "Close",
    size: "sm",
    variant: "bare",
    onClick: onClose
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--sp-5)',
      color: 'var(--text-body)',
      fontSize: 'var(--fs-body)'
    }
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 'var(--sp-3)',
      padding: 'var(--sp-5)',
      borderTop: '1px solid var(--line-hairline)'
    }
  }, footer)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/EmptyState.jsx
try { (() => {
/** Empty result state — an empty frame on the wall, not an illustration. */
function EmptyState({
  icon = 'frame',
  title,
  body,
  action,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      padding: 'var(--sp-9) var(--sp-6)',
      border: '1px dashed var(--line-hairline)',
      background: 'var(--surface-card)',
      backgroundImage: 'var(--texture-paper)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 64,
      height: 78,
      display: 'grid',
      placeItems: 'center',
      border: '1px solid var(--gild-line)',
      boxShadow: 'var(--shadow-inset-mat)',
      color: 'var(--brass-700)',
      marginBottom: 'var(--sp-5)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 22
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--fs-title-2)',
      color: 'var(--text-display)'
    }
  }, title), body && /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 10,
      marginBottom: 0,
      maxWidth: '44ch',
      fontSize: 'var(--fs-body-sm)',
      color: 'var(--text-muted)'
    }
  }, body), action && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--sp-5)'
    }
  }, action));
}
Object.assign(__ds_scope, { EmptyState });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/EmptyState.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
/** Small brass-hairline tooltip on hover. Wraps its child. */
function Tooltip({
  label,
  side = 'top',
  children,
  style
}) {
  const [show, setShow] = React.useState(false);
  const pos = side === 'bottom' ? {
    top: '100%',
    marginTop: 8,
    left: '50%',
    transform: 'translateX(-50%)'
  } : {
    bottom: '100%',
    marginBottom: 8,
    left: '50%',
    transform: 'translateX(-50%)'
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'inline-flex',
      ...style
    },
    onMouseEnter: () => setShow(true),
    onMouseLeave: () => setShow(false)
  }, children, show && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      ...pos,
      zIndex: 'var(--z-overlay)',
      whiteSpace: 'nowrap',
      padding: '6px 10px',
      background: 'var(--ink-1000)',
      border: '1px solid var(--gild-line)',
      color: 'var(--parchment-100)',
      font: 'var(--type-plate)',
      boxShadow: 'var(--shadow-frame)'
    }
  }, label));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Checkbox({
  label,
  count,
  checked = false,
  onChange,
  disabled = false,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("label", {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .4 : 1,
      padding: '5px 0',
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    checked: checked,
    onChange: onChange,
    disabled: disabled,
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 15,
      height: 15,
      flex: '0 0 auto',
      display: 'grid',
      placeItems: 'center',
      background: checked ? 'var(--accent)' : 'var(--surface-inset)',
      border: `1px solid ${checked ? 'var(--oxblood-500)' : hover ? 'var(--gild-line)' : 'var(--line-soft)'}`,
      transition: 'all var(--transition-base)'
    }
  }, checked && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 4,
      borderLeft: '1.5px solid var(--parchment-50)',
      borderBottom: '1.5px solid var(--parchment-50)',
      transform: 'rotate(-45deg) translate(1px,-1px)'
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 'var(--fs-body-sm)',
      color: checked ? 'var(--text-display)' : 'var(--text-body)'
    }
  }, label), count != null && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-plate)',
      color: 'var(--text-faint)'
    }
  }, count));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Input({
  label,
  hint,
  error,
  icon,
  type = 'text',
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'block',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      font: 'var(--type-label)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--ls-label)',
      color: 'var(--text-muted)',
      marginBottom: 'var(--sp-2)'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '0 12px',
      background: 'var(--surface-inset)',
      border: `1px solid ${error ? 'var(--rust-500)' : focus ? 'var(--gild-line-strong)' : 'var(--line-soft)'}`,
      boxShadow: focus ? 'inset 0 1px 10px rgba(0,0,0,.6)' : 'inset 0 1px 6px rgba(0,0,0,.45)',
      transition: 'border-color var(--transition-base)'
    }
  }, icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 16,
    style: {
      color: 'var(--text-faint)'
    }
  }), /*#__PURE__*/React.createElement("input", _extends({
    type: type,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      flex: 1,
      padding: '11px 0',
      background: 'transparent',
      border: 0,
      outline: 'none',
      color: 'var(--text-display)',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-body)'
    }
  }, rest))), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      marginTop: 6,
      fontSize: 'var(--fs-caption)',
      color: error ? 'var(--rust-500)' : 'var(--text-faint)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/SearchField.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Wide catalogue search field — the primary way into the collection. */
function SearchField({
  placeholder = 'Search the collection',
  value,
  onChange,
  size = 'md',
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const pad = size === 'lg' ? '18px 18px' : '12px 14px';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: pad,
      background: 'rgba(7,5,4,.6)',
      borderTop: '1px solid var(--line-hairline)',
      borderBottom: `1px solid ${focus ? 'var(--gild-line-strong)' : 'var(--line-strong)'}`,
      borderLeft: '1px solid var(--line-hairline)',
      borderRight: '1px solid var(--line-hairline)',
      transition: 'border-color var(--transition-base)',
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "search",
    size: size === 'lg' ? 20 : 16,
    style: {
      color: focus ? 'var(--brass-400)' : 'var(--text-faint)'
    }
  }), /*#__PURE__*/React.createElement("input", _extends({
    value: value,
    onChange: onChange,
    placeholder: placeholder,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      flex: 1,
      background: 'transparent',
      border: 0,
      outline: 'none',
      color: 'var(--text-display)',
      fontFamily: size === 'lg' ? 'var(--font-display)' : 'var(--font-body)',
      fontSize: size === 'lg' ? 'var(--fs-title-2)' : 'var(--fs-body)',
      fontWeight: size === 'lg' ? 'var(--fw-light)' : 'var(--fw-regular)'
    }
  }, rest)));
}
Object.assign(__ds_scope, { SearchField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SearchField.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Select({
  label,
  options = [],
  value,
  onChange,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'block',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      font: 'var(--type-label)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--ls-label)',
      color: 'var(--text-muted)',
      marginBottom: 'var(--sp-2)'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    value: value,
    onChange: onChange,
    style: {
      width: '100%',
      appearance: 'none',
      padding: '11px 36px 11px 12px',
      background: 'var(--surface-inset)',
      border: '1px solid var(--line-soft)',
      color: 'var(--text-display)',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-body)',
      borderRadius: 'var(--radius-none)',
      outline: 'none',
      cursor: 'pointer',
      boxShadow: 'inset 0 1px 6px rgba(0,0,0,.45)'
    }
  }, rest), options.map(o => {
    const opt = typeof o === 'string' ? {
      value: o,
      label: o
    } : o;
    return /*#__PURE__*/React.createElement("option", {
      key: opt.value,
      value: opt.value,
      style: {
        background: 'var(--espresso-700)'
      }
    }, opt.label);
  })), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-down",
    size: 15,
    style: {
      position: 'absolute',
      right: 12,
      top: '50%',
      marginTop: -7,
      color: 'var(--text-faint)',
      pointerEvents: 'none'
    }
  })));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function Switch({
  label,
  checked = false,
  onChange,
  disabled = false,
  style
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .4 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    onClick: () => !disabled && onChange && onChange(!checked),
    style: {
      width: 40,
      height: 20,
      flex: '0 0 auto',
      position: 'relative',
      display: 'block',
      background: checked ? 'var(--oxblood-700)' : 'var(--surface-inset)',
      border: `1px solid ${checked ? 'var(--oxblood-500)' : 'var(--line-soft)'}`,
      transition: 'all var(--transition-base)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 2,
      left: checked ? 21 : 2,
      width: 15,
      height: 14,
      background: checked ? 'var(--brass-400)' : 'var(--parchment-400)',
      transition: 'left var(--transition-base), background var(--transition-base)'
    }
  })), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-body-sm)',
      color: 'var(--text-body)'
    }
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/gallery/CollectionTile.jsx
try { (() => {
/** Wide tile for a collection, hall or exhibition. Text sits over a scrim, not the raw image. */
function CollectionTile({
  title,
  subtitle,
  count,
  image,
  height = 220,
  onClick,
  style
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      position: 'relative',
      height,
      overflow: 'hidden',
      cursor: onClick ? 'pointer' : 'default',
      border: `1px solid ${hover ? 'var(--gild-line)' : 'var(--line-hairline)'}`,
      background: 'var(--surface-inset)',
      backgroundImage: image ? undefined : 'var(--texture-marble)',
      transition: 'border-color var(--dur-slow) var(--ease-gallery)',
      ...style
    }
  }, image && /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: "",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      filter: hover ? 'saturate(.95) brightness(.82)' : 'saturate(.8) brightness(.62)',
      transform: hover ? 'scale(1.03)' : 'none',
      transition: 'all var(--dur-reveal) var(--ease-gallery)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      backgroundImage: 'var(--surface-scrim)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      padding: 'var(--sp-5)'
    }
  }, subtitle && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-label)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--ls-eyebrow)',
      color: 'var(--brass-400)',
      marginBottom: 8
    }
  }, subtitle), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-light)',
      fontSize: 'var(--fs-title-1)',
      color: 'var(--text-display)',
      lineHeight: 1.1
    }
  }, title), count != null && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      font: 'var(--type-plate)',
      color: 'var(--text-muted)'
    }
  }, count)));
}
Object.assign(__ds_scope, { CollectionTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/gallery/CollectionTile.jsx", error: String((e && e.message) || e) }); }

// components/gallery/ImageFrame.jsx
try { (() => {
const num = r => {
  if (typeof r === 'number') return r;
  const [a, b] = String(r).split('/').map(s => parseFloat(s));
  return b ? a / b : a;
};

/** Gilded picture frame with a mat. Renders a textured empty mat when no src is given.
 *  `contain` letterboxes a work of a different aspect ratio inside a uniform frame —
 *  the mat absorbs the difference, so a mixed-ratio grid still lines up. */
function ImageFrame({
  src,
  alt = '',
  ratio = '4 / 5',
  contain,
  mat = true,
  gild = true,
  children,
  style
}) {
  const inner = contain ? num(contain) : null;
  const wide = inner != null && inner >= num(ratio);
  const slot = inner != null ? {
    aspectRatio: String(inner),
    ...(wide ? {
      width: '100%'
    } : {
      height: '100%'
    })
  } : {
    width: '100%',
    height: '100%'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      aspectRatio: ratio,
      width: '100%',
      background: 'var(--surface-inset)',
      backgroundImage: 'var(--texture-marble)',
      padding: mat ? 'var(--frame-mat)' : 0,
      border: gild ? '1px solid var(--gild-line)' : '1px solid var(--line-hairline)',
      boxShadow: 'var(--shadow-frame), var(--shadow-inset-mat)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 4,
      border: gild ? '1px solid rgba(212,180,87,.22)' : 'none',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...slot,
      position: 'relative',
      overflow: 'hidden',
      background: 'rgba(0,0,0,.5)',
      boxShadow: inner != null ? '0 0 0 1px rgba(226,213,190,.10)' : 'none'
    }
  }, src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: '100%',
      display: 'grid',
      placeItems: 'center',
      padding: '8px',
      backgroundImage: 'var(--texture-paper), var(--texture-marble)',
      color: 'var(--text-faint)',
      font: 'var(--type-plate)',
      letterSpacing: 'var(--ls-label)',
      textTransform: 'uppercase',
      textAlign: 'center',
      lineHeight: 1.4
    }
  }, alt || 'Tasvir'), children)));
}
Object.assign(__ds_scope, { ImageFrame });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/gallery/ImageFrame.jsx", error: String((e && e.message) || e) }); }

// components/gallery/ArtworkCard.jsx
try { (() => {
/** The signature object of the catalogue: a framed work with its wall label beneath.
 *  `contain` keeps a mixed-ratio grid aligned — every frame is the same shape,
 *  the work sits inside it at its own proportions. */
function ArtworkCard({
  title,
  artist,
  year,
  medium,
  inventory,
  image,
  ratio = '4 / 5',
  contain,
  badge,
  actions,
  onClick,
  reserveTitleLines = 2,
  style
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("article", {
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'flex',
      flexDirection: 'column',
      cursor: onClick ? 'pointer' : 'default',
      background: hover ? 'var(--surface-card)' : 'transparent',
      padding: 'var(--sp-4)',
      border: `1px solid ${hover ? 'var(--gild-line)' : 'transparent'}`,
      boxShadow: hover ? 'var(--shadow-lifted)' : 'none',
      transition: 'background var(--dur-slow) var(--ease-gallery), border-color var(--dur-slow) var(--ease-gallery), box-shadow var(--dur-slow) var(--ease-gallery), transform var(--dur-slow) var(--ease-gallery)',
      transform: hover ? 'translateY(-2px)' : 'none',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.ImageFrame, {
    src: image,
    alt: title,
    ratio: ratio,
    contain: contain
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      backgroundImage: 'var(--glow-warm)',
      opacity: hover ? 1 : 0,
      transition: 'opacity var(--dur-slow) var(--ease-gallery)',
      pointerEvents: 'none'
    }
  })), badge && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 18,
      left: 18
    }
  }, badge), actions && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 18,
      bottom: 18,
      display: 'flex',
      gap: 6,
      opacity: hover ? 1 : 0,
      transform: hover ? 'none' : 'translateY(4px)',
      transition: 'all var(--dur-base) var(--ease-gallery)'
    }
  }, actions)), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 'var(--sp-4)',
      flex: 1,
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-regular)',
      fontSize: 'var(--fs-title-3)',
      lineHeight: 1.24,
      textWrap: 'pretty',
      minHeight: reserveTitleLines ? `calc(var(--fs-title-3) * 1.24 * ${reserveTitleLines})` : 0,
      color: hover ? 'var(--brass-200)' : 'var(--text-display)',
      transition: 'color var(--transition-base)'
    }
  }, title), artist && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 4,
      fontSize: 'var(--fs-body-sm)',
      color: 'var(--text-muted)',
      fontStyle: 'italic',
      fontFamily: 'var(--font-display)'
    }
  }, artist, year ? `, ${year}` : ''), (medium || inventory) && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      paddingTop: 10,
      display: 'flex',
      justifyContent: 'space-between',
      gap: 12,
      font: 'var(--type-plate)',
      color: 'var(--text-faint)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, medium), /*#__PURE__*/React.createElement("span", {
    style: {
      whiteSpace: 'nowrap',
      flex: '0 0 auto'
    }
  }, inventory))));
}
Object.assign(__ds_scope, { ArtworkCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/gallery/ArtworkCard.jsx", error: String((e && e.message) || e) }); }

// components/gallery/WallPlate.jsx
try { (() => {
/** Museum wall label: the canonical way to present a work's tombstone data. */
function WallPlate({
  title,
  artist,
  dates,
  medium,
  dimensions,
  inventory,
  credit,
  rows = [],
  dense = false,
  style
}) {
  const line = (k, v) => v ? /*#__PURE__*/React.createElement("div", {
    key: k,
    style: dense ? {
      display: 'block',
      padding: '9px 0',
      borderTop: '1px solid var(--line-hairline)'
    } : {
      display: 'grid',
      gridTemplateColumns: '112px minmax(0, 1fr)',
      gap: 'var(--sp-3)',
      padding: '7px 0',
      borderTop: '1px solid var(--line-hairline)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: dense ? 'block' : 'inline',
      marginBottom: dense ? 4 : 0,
      font: 'var(--type-label)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--ls-label)',
      color: 'var(--text-faint)'
    }
  }, k), /*#__PURE__*/React.createElement("span", {
    style: {
      display: dense ? 'block' : 'inline',
      fontSize: 'var(--fs-body-sm)',
      color: 'var(--text-body)'
    }
  }, v)) : null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-card)',
      backgroundImage: 'var(--texture-paper)',
      border: '1px solid var(--line-hairline)',
      borderLeft: '2px solid var(--gild-line)',
      padding: 'var(--sp-5)',
      ...style
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--fs-title-2)',
      color: 'var(--text-display)',
      lineHeight: 1.2
    }
  }, title), artist && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6,
      marginBottom: 'var(--sp-4)',
      fontFamily: 'var(--font-display)',
      fontStyle: 'italic',
      color: 'var(--brass-300)'
    }
  }, artist, dates ? ` (${dates})` : ''), line('Техника', medium), line('Размер', dimensions), line('Инв. №', inventory), line('Поступление', credit), rows.map(r => line(r.label, r.value)));
}
Object.assign(__ds_scope, { WallPlate });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/gallery/WallPlate.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Breadcrumb.jsx
try { (() => {
function Breadcrumb({
  items = [],
  style
}) {
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      flexWrap: 'wrap',
      ...style
    }
  }, items.map((it, i) => {
    const last = i === items.length - 1;
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: i
    }, /*#__PURE__*/React.createElement("span", {
      onClick: it.onClick,
      style: {
        font: 'var(--type-label)',
        letterSpacing: 'var(--ls-label)',
        textTransform: 'uppercase',
        color: last ? 'var(--text-body)' : 'var(--text-faint)',
        cursor: it.onClick ? 'pointer' : 'default',
        borderBottom: 'none'
      }
    }, it.label), !last && /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--brass-700)',
        fontSize: 10
      }
    }, "\u25C6"));
  }));
}
Object.assign(__ds_scope, { Breadcrumb });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Breadcrumb.jsx", error: String((e && e.message) || e) }); }

// components/navigation/LanguageSwitcher.jsx
try { (() => {
/** UZ / RU / EN switcher. Inline segmented form for the header, menu form for narrow chrome. */
function LanguageSwitcher({
  value = 'RU',
  languages = ['UZ', 'RU', 'EN'],
  onChange,
  variant = 'inline',
  style
}) {
  const [open, setOpen] = React.useState(false);
  if (variant === 'inline') {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        border: '1px solid var(--line-hairline)',
        ...style
      }
    }, languages.map((l, i) => {
      const on = l === value;
      return /*#__PURE__*/React.createElement("button", {
        key: l,
        onClick: () => onChange && onChange(l),
        style: {
          padding: '6px 11px',
          background: on ? 'rgba(212,180,87,.10)' : 'transparent',
          border: 0,
          borderLeft: i ? '1px solid var(--line-hairline)' : 0,
          color: on ? 'var(--brass-300)' : 'var(--text-faint)',
          font: 'var(--type-label)',
          letterSpacing: 'var(--ls-label)',
          textTransform: 'uppercase',
          cursor: 'pointer',
          transition: 'all var(--transition-base)'
        }
      }, l);
    }));
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      ...style
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(!open),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      padding: '7px 12px',
      background: 'transparent',
      border: '1px solid var(--line-hairline)',
      color: 'var(--text-muted)',
      font: 'var(--type-label)',
      letterSpacing: 'var(--ls-label)',
      textTransform: 'uppercase',
      cursor: 'pointer'
    }
  }, value, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      opacity: .7
    }
  }, "\u25BE")), open && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 0,
      top: '100%',
      marginTop: 4,
      background: 'var(--espresso-700)',
      border: '1px solid var(--gild-line)',
      boxShadow: 'var(--shadow-lifted)',
      zIndex: 'var(--z-overlay)',
      minWidth: 96
    }
  }, languages.map(l => /*#__PURE__*/React.createElement("button", {
    key: l,
    onClick: () => {
      onChange && onChange(l);
      setOpen(false);
    },
    style: {
      display: 'block',
      width: '100%',
      textAlign: 'left',
      padding: '9px 14px',
      background: 'transparent',
      border: 0,
      color: l === value ? 'var(--brass-300)' : 'var(--text-body)',
      font: 'var(--type-label)',
      letterSpacing: 'var(--ls-label)',
      textTransform: 'uppercase',
      cursor: 'pointer'
    }
  }, l))));
}
Object.assign(__ds_scope, { LanguageSwitcher });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/LanguageSwitcher.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavBar.jsx
try { (() => {
/** Sticky gallery header: wordmark, section links, language switcher, tools. */
function NavBar({
  brand = 'ЖИВОЙ МУЗЕЙ',
  items = [],
  active,
  onNavigate,
  lang = 'RU',
  onLang,
  right,
  style
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 'var(--z-sticky)',
      height: 'var(--header-h)',
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--sp-6)',
      padding: '0 var(--page-margin)',
      background: 'rgba(11,9,7,.82)',
      backdropFilter: 'var(--blur-chrome)',
      WebkitBackdropFilter: 'var(--blur-chrome)',
      borderBottom: '1px solid var(--line-hairline)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--fs-title-3)',
      fontWeight: 'var(--fw-medium)',
      letterSpacing: '0.16em',
      color: 'var(--parchment-100)',
      whiteSpace: 'nowrap'
    }
  }, brand), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 'var(--sp-5)',
      marginLeft: 'var(--sp-4)',
      flex: 1
    }
  }, items.map(it => {
    const item = typeof it === 'string' ? {
      value: it,
      label: it
    } : it;
    const on = item.value === active;
    return /*#__PURE__*/React.createElement("button", {
      key: item.value,
      onClick: () => onNavigate && onNavigate(item.value),
      style: {
        background: 'transparent',
        border: 0,
        padding: '4px 0',
        cursor: 'pointer',
        color: on ? 'var(--brass-300)' : 'var(--text-muted)',
        borderBottom: `1px solid ${on ? 'var(--gild-line-strong)' : 'transparent'}`,
        font: 'var(--type-label)',
        letterSpacing: 'var(--ls-label)',
        textTransform: 'uppercase',
        transition: 'color var(--transition-base), border-color var(--transition-base)'
      }
    }, item.label);
  })), right, /*#__PURE__*/React.createElement(__ds_scope.LanguageSwitcher, {
    value: lang,
    onChange: onLang
  }), /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "search",
    label: "Search",
    size: "sm",
    variant: "bare"
  }));
}
Object.assign(__ds_scope, { NavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavBar.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Pagination.jsx
try { (() => {
function Pagination({
  page = 1,
  pages = 1,
  onChange,
  style
}) {
  const cell = (content, opts = {}) => /*#__PURE__*/React.createElement("button", {
    key: opts.key,
    disabled: opts.disabled,
    onClick: opts.onClick,
    style: {
      minWidth: 34,
      height: 34,
      padding: '0 8px',
      background: opts.active ? 'var(--oxblood-700)' : 'transparent',
      border: `1px solid ${opts.active ? 'var(--oxblood-500)' : 'var(--line-hairline)'}`,
      color: opts.active ? 'var(--parchment-50)' : opts.disabled ? 'var(--text-faint)' : 'var(--text-body)',
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-caption)',
      cursor: opts.disabled ? 'not-allowed' : 'pointer',
      opacity: opts.disabled ? .4 : 1,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all var(--transition-base)'
    }
  }, content);
  const nums = [];
  const from = Math.max(1, Math.min(page - 2, pages - 4));
  for (let p = from; p < from + 5 && p <= pages; p++) {
    nums.push(cell(String(p).padStart(2, '0'), {
      key: p,
      active: p === page,
      onClick: () => onChange && onChange(p)
    }));
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      ...style
    }
  }, cell(/*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-left",
    size: 14
  }), {
    key: 'prev',
    disabled: page <= 1,
    onClick: () => onChange && onChange(page - 1)
  }), nums, cell(/*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-right",
    size: 14
  }), {
    key: 'next',
    disabled: page >= pages,
    onClick: () => onChange && onChange(page + 1)
  }));
}
Object.assign(__ds_scope, { Pagination });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Pagination.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
/** Underlined section tabs. The active tab carries a brass rule, never a filled pill. */
function Tabs({
  items = [],
  value,
  onChange,
  style
}) {
  const [hover, setHover] = React.useState(null);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--sp-6)',
      borderBottom: '1px solid var(--line-hairline)',
      ...style
    }
  }, items.map(it => {
    const item = typeof it === 'string' ? {
      value: it,
      label: it
    } : it;
    const on = item.value === value;
    return /*#__PURE__*/React.createElement("button", {
      key: item.value,
      onClick: () => onChange && onChange(item.value),
      onMouseEnter: () => setHover(item.value),
      onMouseLeave: () => setHover(null),
      style: {
        padding: '0 0 12px',
        background: 'transparent',
        border: 0,
        borderBottom: `1px solid ${on ? 'var(--gild-line-strong)' : 'transparent'}`,
        marginBottom: -1,
        cursor: 'pointer',
        color: on ? 'var(--brass-300)' : hover === item.value ? 'var(--text-display)' : 'var(--text-muted)',
        font: 'var(--type-label)',
        letterSpacing: 'var(--ls-label)',
        textTransform: 'uppercase',
        transition: 'color var(--transition-base), border-color var(--transition-base)',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8
      }
    }, item.label, item.count != null && /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--type-plate)',
        color: 'var(--text-faint)'
      }
    }, item.count));
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/catalog-mobile/FilterSheet.jsx
try { (() => {
const {
  Checkbox,
  Button,
  IconButton,
  Rule
} = window.DesignSystem_9b75da || {};

/** Full-height filter sheet, entered from the sticky toolbar. */
function FilterSheet({
  open,
  sel,
  onToggle,
  onReset,
  onClose,
  resultCount
}) {
  const t = T.UZ;
  if (!open) return null;
  const countFor = (key, v) => WORKS.filter(w => w[key] === v && FACETS.every(f => f.key === key || !sel[f.key].length || sel[f.key].includes(w[f.key]))).length;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      top: 0,
      bottom: 0,
      left: '50%',
      transform: 'translateX(-50%)',
      width: '100%',
      maxWidth: 390,
      zIndex: 'var(--z-overlay)',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--ink-900)',
      backgroundImage: 'var(--texture-paper)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 'var(--sp-4)',
      padding: '14px 16px',
      borderBottom: '1px solid var(--gild-line)',
      flex: '0 0 auto'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-label)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--ls-eyebrow)',
      color: 'var(--brass-400)'
    }
  }, t.filters), /*#__PURE__*/React.createElement(IconButton, {
    icon: "x",
    label: "Yopish",
    size: "sm",
    variant: "bare",
    onClick: onClose
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      padding: '4px 16px 20px'
    }
  }, FACETS.map((f, i) => /*#__PURE__*/React.createElement("div", {
    key: f.key,
    style: {
      padding: 'var(--sp-5) 0',
      borderBottom: i === FACETS.length - 1 ? 'none' : '1px solid var(--line-hairline)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-label)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--ls-label)',
      color: 'var(--text-faint)',
      marginBottom: 'var(--sp-3)'
    }
  }, f.label), f.values.map(v => /*#__PURE__*/React.createElement(Checkbox, {
    key: v,
    label: f.labelOf ? f.labelOf(v) : v,
    count: countFor(f.key, v),
    checked: sel[f.key].includes(v),
    onChange: () => onToggle(f.key, v),
    style: {
      padding: '11px 0'
    }
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '0 0 auto',
      display: 'flex',
      gap: 'var(--sp-3)',
      padding: '12px 16px',
      borderTop: '1px solid var(--line-hairline)',
      background: 'var(--ink-1000)'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "quiet",
    size: "lg",
    onClick: onReset,
    style: {
      flex: '0 0 auto'
    }
  }, t.reset), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    fullWidth: true,
    onClick: onClose
  }, String(resultCount).padStart(2, '0'), " ", t.results)));
}
Object.assign(window, {
  FilterSheet
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/catalog-mobile/FilterSheet.jsx", error: String((e && e.message) || e) }); }

// ui_kits/catalog-mobile/MobileApp.jsx
try { (() => {
const {
  LanguageSwitcher,
  IconButton,
  Rule
} = window.DesignSystem_9b75da || {};
function MobileApp() {
  const t = T.UZ;
  const [lang, setLang] = React.useState('UZ');
  const [menu, setMenu] = React.useState(false);
  const [route, setRoute] = React.useState({
    name: 'catalog'
  });
  const go = r => {
    setRoute(r);
    setMenu(false);
    window.scrollTo(0, 0);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      overflowX: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 'calc(var(--z-sticky) + 1)',
      height: 56,
      flex: '0 0 auto',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '0 12px 0 16px',
      background: 'rgba(11,9,7,.9)',
      backdropFilter: 'var(--blur-chrome)',
      WebkitBackdropFilter: 'var(--blur-chrome)',
      borderBottom: '1px solid var(--line-hairline)'
    }
  }, route.name === 'catalog' ? /*#__PURE__*/React.createElement(IconButton, {
    icon: "menu",
    label: "Menyu",
    size: "sm",
    variant: "bare",
    onClick: () => setMenu(true)
  }) : /*#__PURE__*/React.createElement(IconButton, {
    icon: "chevron-left",
    label: "Orqaga",
    size: "sm",
    variant: "bare",
    onClick: () => go({
      name: 'catalog'
    })
  }), /*#__PURE__*/React.createElement("div", {
    onClick: () => go({
      name: 'catalog'
    }),
    style: {
      flex: 1,
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--fs-body-lg)',
      fontWeight: 'var(--fw-medium)',
      letterSpacing: '0.14em',
      color: 'var(--parchment-100)',
      cursor: 'pointer'
    }
  }, "JONLI MUZEY"), /*#__PURE__*/React.createElement(LanguageSwitcher, {
    value: lang,
    onChange: setLang,
    variant: "menu"
  })), lang !== 'UZ' && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '9px 16px',
      background: 'var(--oxblood-900)',
      borderBottom: '1px solid var(--oxblood-700)',
      font: 'var(--type-plate)',
      color: 'var(--parchment-300)'
    }
  }, lang, " lokali hali to\u2018ldirilmagan \u2014 matnlar uz lokalida."), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, route.name === 'catalog' && /*#__PURE__*/React.createElement(MobileCatalog, {
    onOpenWork: id => go({
      name: 'work',
      id
    }),
    onOpenAuthor: id => go({
      name: 'author',
      id
    })
  }), route.name === 'work' && /*#__PURE__*/React.createElement(MobileWork, {
    work: WORKS.find(w => w.id === route.id),
    onOpenWork: id => go({
      name: 'work',
      id
    }),
    onOpenAuthor: id => go({
      name: 'author',
      id
    }),
    onCatalog: () => go({
      name: 'catalog'
    })
  }), route.name === 'author' && /*#__PURE__*/React.createElement(MobileAuthor, {
    author: AUTHORS[route.id],
    onOpenWork: id => go({
      name: 'work',
      id
    }),
    onCatalog: () => go({
      name: 'catalog'
    })
  })), route.name === 'catalog' && /*#__PURE__*/React.createElement("footer", {
    style: {
      borderTop: '1px solid var(--line-hairline)',
      background: 'var(--ink-1000)',
      padding: '24px 16px 28px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--fs-body-lg)',
      letterSpacing: '0.14em',
      color: 'var(--parchment-100)'
    }
  }, "JONLI MUZEY"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '10px 0 0',
      fontSize: 'var(--fs-body-sm)',
      color: 'var(--text-faint)'
    }
  }, "To\u2018plamning raqamli katalogi. Ma\u2019lumotlar Strapi\u2019dan olinadi.")), menu && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      top: 0,
      bottom: 0,
      left: '50%',
      transform: 'translateX(-50%)',
      width: '100%',
      maxWidth: 390,
      zIndex: 'var(--z-overlay)',
      background: 'var(--surface-overlay)',
      backdropFilter: 'var(--blur-overlay)',
      WebkitBackdropFilter: 'var(--blur-overlay)'
    },
    onClick: () => setMenu(false)
  }, /*#__PURE__*/React.createElement("nav", {
    onClick: e => e.stopPropagation(),
    style: {
      width: '82%',
      maxWidth: 320,
      height: '100%',
      padding: '18px 20px',
      background: 'var(--espresso-700)',
      backgroundImage: 'var(--texture-paper)',
      borderRight: '1px solid var(--gild-line)',
      boxShadow: 'var(--shadow-overlay)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 26
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--fs-body-lg)',
      letterSpacing: '0.14em',
      color: 'var(--parchment-100)'
    }
  }, "JONLI MUZEY"), /*#__PURE__*/React.createElement(IconButton, {
    icon: "x",
    label: "Yopish",
    size: "sm",
    variant: "bare",
    onClick: () => setMenu(false)
  })), [t.catalog, t.authors, t.museums, t.about].map((l, i) => /*#__PURE__*/React.createElement("div", {
    key: l,
    onClick: () => go({
      name: 'catalog'
    }),
    style: {
      padding: '15px 0',
      borderTop: i ? '1px solid var(--line-hairline)' : 'none',
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--fs-title-2)',
      fontWeight: 'var(--fw-light)',
      color: i === 0 ? 'var(--brass-300)' : 'var(--text-body)',
      cursor: 'pointer'
    }
  }, l)), /*#__PURE__*/React.createElement(Rule, {
    gilded: true,
    style: {
      margin: '24px 0 16px'
    }
  }), /*#__PURE__*/React.createElement(LanguageSwitcher, {
    value: lang,
    onChange: setLang
  }))));
}
Object.assign(window, {
  MobileApp
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/catalog-mobile/MobileApp.jsx", error: String((e && e.message) || e) }); }

// ui_kits/catalog-mobile/MobileAuthor.jsx
try { (() => {
const {
  ArtworkCard,
  Breadcrumb,
  Badge
} = window.DesignSystem_9b75da || {};
function MobileAuthor({
  author,
  onOpenWork,
  onCatalog
}) {
  const t = T.UZ;
  const works = WORKS.filter(w => w.author === author.id);
  const years = works.map(w => w.year);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 16px 32px'
    }
  }, /*#__PURE__*/React.createElement(Breadcrumb, {
    items: [{
      label: t.catalog,
      onClick: onCatalog
    }, {
      label: t.authors,
      onClick: onCatalog
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-label)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--ls-eyebrow)',
      color: 'var(--brass-400)',
      marginTop: 24
    }
  }, author.country), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: '12px 0 0',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-light)',
      fontSize: 'var(--fs-display-3)',
      lineHeight: 1.06,
      color: 'var(--text-display)'
    }
  }, author.name), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      font: 'var(--type-plate)',
      color: 'var(--text-muted)'
    }
  }, author.dates), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 16,
      fontSize: 'var(--fs-body-sm)',
      color: 'var(--text-muted)'
    }
  }, author.note), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '6px var(--sp-5)',
      padding: '12px 0',
      borderTop: '1px solid var(--line-hairline)',
      borderBottom: '1px solid var(--line-hairline)',
      font: 'var(--type-plate)',
      color: 'var(--text-faint)'
    }
  }, /*#__PURE__*/React.createElement("span", null, String(works.length).padStart(2, '0'), " ", t.results), /*#__PURE__*/React.createElement("span", null, Math.min(...years), "\u2013", Math.max(...years))), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-label)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--ls-eyebrow)',
      color: 'var(--brass-400)',
      margin: '24px 0 14px'
    }
  }, t.works), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--sp-5)'
    }
  }, works.map(w => /*#__PURE__*/React.createElement(ArtworkCard, {
    key: w.id,
    title: w.title,
    artist: MUSEUMS[w.museum].name,
    year: w.year,
    medium: w.technique,
    inventory: fmtSize(w),
    ratio: "4 / 3",
    contain: w.ratio,
    reserveTitleLines: 0,
    badge: /*#__PURE__*/React.createElement(Badge, {
      tone: "neutral"
    }, w.genre),
    onClick: () => onOpenWork(w.id),
    style: {
      padding: 0
    }
  }))));
}
Object.assign(window, {
  MobileAuthor
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/catalog-mobile/MobileAuthor.jsx", error: String((e && e.message) || e) }); }

// ui_kits/catalog-mobile/MobileCatalog.jsx
try { (() => {
const {
  SearchField,
  Tag,
  Button,
  IconButton,
  ArtworkCard,
  Rule,
  EmptyState,
  Icon
} = window.DesignSystem_9b75da || {};
function MobileCatalog({
  onOpenWork,
  onOpenAuthor
}) {
  const t = T.UZ;
  const [sel, setSel] = React.useState({
    genre: [],
    country: [],
    museum: [],
    technique: []
  });
  const [q, setQ] = React.useState('');
  const [sheet, setSheet] = React.useState(false);
  const toggle = (key, v) => setSel(s => ({
    ...s,
    [key]: s[key].includes(v) ? s[key].filter(x => x !== v) : [...s[key], v]
  }));
  const reset = () => {
    setSel({
      genre: [],
      country: [],
      museum: [],
      technique: []
    });
    setQ('');
  };
  const results = WORKS.filter(w => FACETS.every(f => !sel[f.key].length || sel[f.key].includes(w[f.key])) && (!q || `${w.title} ${AUTHORS[w.author].name} ${MUSEUMS[w.museum].name}`.toLowerCase().includes(q.toLowerCase())));
  const chips = FACETS.flatMap(f => sel[f.key].map(v => ({
    key: f.key,
    v,
    label: f.labelOf ? f.labelOf(v) : v
  })));
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      top: 56,
      zIndex: 'var(--z-sticky)',
      padding: '12px 16px',
      background: 'rgba(11,9,7,.94)',
      backdropFilter: 'var(--blur-chrome)',
      WebkitBackdropFilter: 'var(--blur-chrome)',
      borderBottom: '1px solid var(--line-hairline)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'stretch'
    }
  }, /*#__PURE__*/React.createElement(SearchField, {
    style: {
      flex: 1,
      minWidth: 0
    },
    placeholder: t.search,
    value: q,
    onChange: e => setQ(e.target.value)
  }), /*#__PURE__*/React.createElement(Button, {
    variant: chips.length ? 'primary' : 'quiet',
    size: "md",
    onClick: () => setSheet(true),
    iconLeft: /*#__PURE__*/React.createElement(Icon, {
      name: "sliders-horizontal",
      size: 14
    }),
    style: {
      flex: '0 0 auto',
      padding: '0 14px'
    }
  }, chips.length ? String(chips.length) : t.filters)), chips.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 10,
      overflowX: 'auto',
      paddingBottom: 2
    }
  }, chips.map(c => /*#__PURE__*/React.createElement(Tag, {
    key: c.key + c.v,
    selected: true,
    onRemove: () => toggle(c.key, c.v),
    style: {
      flex: '0 0 auto'
    }
  }, c.label)))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 16px 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginBottom: 10,
      font: 'var(--type-plate)',
      color: 'var(--text-muted)'
    }
  }, /*#__PURE__*/React.createElement("span", null, String(results.length).padStart(2, '0'), " ", t.results), /*#__PURE__*/React.createElement("span", {
    onClick: reset,
    style: {
      color: 'var(--text-faint)',
      cursor: 'pointer',
      display: chips.length || q ? 'block' : 'none'
    }
  }, t.reset)), /*#__PURE__*/React.createElement(Rule, {
    style: {
      marginBottom: 16
    }
  }), results.length ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--sp-5)'
    }
  }, results.map(w => /*#__PURE__*/React.createElement(ArtworkCard, {
    key: w.id,
    title: w.title,
    artist: AUTHORS[w.author].name,
    year: w.year,
    medium: w.genre,
    inventory: fmtSize(w),
    ratio: "4 / 3",
    contain: w.ratio,
    reserveTitleLines: 0,
    onClick: () => onOpenWork(w.id),
    style: {
      padding: 0
    }
  }))) : /*#__PURE__*/React.createElement(EmptyState, {
    title: t.empty,
    body: t.emptyBody,
    action: /*#__PURE__*/React.createElement(Button, {
      variant: "gilded",
      size: "sm",
      onClick: reset
    }, t.reset),
    style: {
      padding: 'var(--sp-7) var(--sp-4)'
    }
  })), /*#__PURE__*/React.createElement(FilterSheet, {
    open: sheet,
    sel: sel,
    onToggle: toggle,
    onReset: reset,
    onClose: () => setSheet(false),
    resultCount: results.length
  }));
}
Object.assign(window, {
  MobileCatalog
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/catalog-mobile/MobileCatalog.jsx", error: String((e && e.message) || e) }); }

// ui_kits/catalog-mobile/MobileWork.jsx
try { (() => {
const {
  ImageFrame,
  WallPlate,
  Badge,
  Button,
  IconButton,
  Breadcrumb,
  Rule,
  ArtworkCard,
  Icon
} = window.DesignSystem_9b75da || {};
function MobileWork({
  work,
  onOpenWork,
  onOpenAuthor,
  onCatalog
}) {
  const t = T.UZ;
  const [saved, setSaved] = React.useState(false);
  const author = AUTHORS[work.author];
  const museum = MUSEUMS[work.museum];
  const more = WORKS.filter(w => w.author === work.author && w.id !== work.id);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 84
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 16px 12px'
    }
  }, /*#__PURE__*/React.createElement(Breadcrumb, {
    items: [{
      label: t.catalog,
      onClick: onCatalog
    }, {
      label: author.name,
      onClick: () => onOpenAuthor(author.id)
    }]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      padding: '0 16px'
    }
  }, /*#__PURE__*/React.createElement(ImageFrame, {
    src: work.image,
    alt: work.title,
    ratio: "4 / 3",
    contain: work.ratio
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 14,
      left: 30
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "brass"
  }, work.genre)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 30,
      bottom: 14,
      display: 'flex',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "zoom-in",
    label: "Kattalashtirish",
    variant: "solid"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '10px 16px 0',
      font: 'var(--type-plate)',
      color: 'var(--text-faint)'
    }
  }, /*#__PURE__*/React.createElement("span", null, fmtSize(work)), /*#__PURE__*/React.createElement("span", null, work.ratio.toFixed(2), " : 1")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '22px 16px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-label)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--ls-eyebrow)',
      color: 'var(--brass-400)'
    }
  }, work.year), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: '12px 0 0',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-light)',
      fontSize: 'var(--fs-title-1)',
      lineHeight: 1.1,
      color: 'var(--text-display)',
      textWrap: 'pretty'
    }
  }, work.title), /*#__PURE__*/React.createElement("div", {
    onClick: () => onOpenAuthor(author.id),
    style: {
      marginTop: 12,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      padding: '6px 0',
      cursor: 'pointer',
      fontFamily: 'var(--font-display)',
      fontStyle: 'italic',
      fontSize: 'var(--fs-body-lg)',
      color: 'var(--brass-300)',
      borderBottom: '1px solid var(--gild-line)'
    }
  }, author.name, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 13
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 18,
      fontSize: 'var(--fs-body)',
      color: 'var(--text-body)'
    }
  }, work.description), /*#__PURE__*/React.createElement(WallPlate, {
    dense: true,
    style: {
      marginTop: 4
    },
    rows: [{
      label: t.genre,
      value: work.genre
    }, {
      label: t.technique,
      value: work.technique
    }, {
      label: t.size,
      value: fmtSize(work)
    }, {
      label: t.museum,
      value: museum.name
    }, {
      label: t.city,
      value: work.city
    }, {
      label: t.country,
      value: work.country
    }]
  })), more.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '28px 16px 0'
    }
  }, /*#__PURE__*/React.createElement(Rule, {
    gilded: true,
    style: {
      marginBottom: 20
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-label)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--ls-eyebrow)',
      color: 'var(--brass-400)',
      marginBottom: 14
    }
  }, t.allWorks), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      overflowX: 'auto',
      paddingBottom: 4
    }
  }, more.map(w => /*#__PURE__*/React.createElement(ArtworkCard, {
    key: w.id,
    title: w.title,
    artist: String(w.year),
    medium: w.genre,
    ratio: "4 / 3",
    contain: w.ratio,
    reserveTitleLines: 2,
    onClick: () => onOpenWork(w.id),
    style: {
      padding: 0,
      flex: '0 0 62%'
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      bottom: 0,
      left: '50%',
      transform: 'translateX(-50%)',
      width: '100%',
      maxWidth: 390,
      zIndex: 'var(--z-sticky)',
      display: 'flex',
      gap: 10,
      padding: '12px 16px',
      background: 'rgba(7,5,4,.94)',
      backdropFilter: 'var(--blur-chrome)',
      WebkitBackdropFilter: 'var(--blur-chrome)',
      borderTop: '1px solid var(--line-hairline)'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    fullWidth: true
  }, "Tasvir so\u2018rash"), /*#__PURE__*/React.createElement(IconButton, {
    icon: "bookmark",
    label: "Saqlash",
    size: "lg",
    active: saved,
    onClick: () => setSaved(!saved)
  }), /*#__PURE__*/React.createElement(IconButton, {
    icon: "share-2",
    label: "Ulashish",
    size: "lg"
  })));
}
Object.assign(window, {
  MobileWork
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/catalog-mobile/MobileWork.jsx", error: String((e && e.message) || e) }); }

// ui_kits/catalog/App.jsx
try { (() => {
const {
  NavBar,
  LanguageSwitcher
} = window.DesignSystem_9b75da || {};
function App() {
  const t = T.UZ;
  const [lang, setLang] = React.useState('UZ');
  const [route, setRoute] = React.useState({
    name: 'catalog'
  });
  const go = r => {
    setRoute(r);
    window.scrollTo(0, 0);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement(NavBar, {
    brand: "JONLI MUZEY",
    lang: lang,
    onLang: setLang,
    active: route.name === 'catalog' ? 'catalog' : route.name === 'author' ? 'authors' : 'catalog',
    onNavigate: () => go({
      name: 'catalog'
    }),
    items: [{
      value: 'catalog',
      label: t.catalog
    }, {
      value: 'authors',
      label: t.authors
    }, {
      value: 'museums',
      label: t.museums
    }, {
      value: 'about',
      label: t.about
    }]
  }), lang !== 'UZ' && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '10px var(--page-margin)',
      background: 'var(--oxblood-900)',
      borderBottom: '1px solid var(--oxblood-700)',
      font: 'var(--type-plate)',
      color: 'var(--parchment-300)'
    }
  }, lang, " lokali hali Strapi\u2019da to\u2018ldirilmagan \u2014 matnlar uz lokalida ko\u2018rsatilmoqda."), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, route.name === 'catalog' && /*#__PURE__*/React.createElement(Catalog, {
    onOpenWork: id => go({
      name: 'work',
      id
    }),
    onOpenAuthor: id => go({
      name: 'author',
      id
    })
  }), route.name === 'work' && /*#__PURE__*/React.createElement(Work, {
    work: WORKS.find(w => w.id === route.id),
    onOpenWork: id => go({
      name: 'work',
      id
    }),
    onOpenAuthor: id => go({
      name: 'author',
      id
    }),
    onCatalog: () => go({
      name: 'catalog'
    })
  }), route.name === 'author' && /*#__PURE__*/React.createElement(Author, {
    author: AUTHORS[route.id],
    onOpenWork: id => go({
      name: 'work',
      id
    }),
    onCatalog: () => go({
      name: 'catalog'
    })
  })), /*#__PURE__*/React.createElement(Footer, {
    lang: lang,
    setLang: setLang
  }));
}
function Footer({
  lang,
  setLang
}) {
  const t = T.UZ;
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      borderTop: '1px solid var(--line-hairline)',
      background: 'var(--ink-1000)',
      padding: 'var(--sp-7) var(--page-margin)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--content-max)',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: 'minmax(0, 2fr) 1fr 1fr auto',
      gap: 'var(--sp-6)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--fs-title-3)',
      letterSpacing: '0.16em',
      color: 'var(--parchment-100)'
    }
  }, "JONLI MUZEY"), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 'var(--sp-3)',
      maxWidth: '40ch',
      fontSize: 'var(--fs-body-sm)',
      color: 'var(--text-faint)'
    }
  }, "To\u2018plamning raqamli katalogi. Ma\u2019lumotlar Strapi\u2019dan olinadi va uz / ru / en lokallarida yuritiladi.")), [[t.catalog, [t.catalog, t.authors, t.museums]], [t.about, ['API', 'Huquqlar', 'Aloqa']]].map(([head, links]) => /*#__PURE__*/React.createElement("div", {
    key: head
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-label)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--ls-label)',
      color: 'var(--text-faint)',
      marginBottom: 'var(--sp-3)'
    }
  }, head), links.map(l => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      padding: '4px 0',
      fontSize: 'var(--fs-body-sm)',
      color: 'var(--text-muted)',
      cursor: 'pointer'
    }
  }, l)))), /*#__PURE__*/React.createElement(LanguageSwitcher, {
    value: lang,
    onChange: setLang,
    variant: "menu",
    style: {
      alignSelf: 'start'
    }
  })));
}
Object.assign(window, {
  App,
  Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/catalog/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/catalog/Author.jsx
try { (() => {
const {
  ArtworkCard,
  Breadcrumb,
  Rule,
  Badge,
  IconButton
} = window.DesignSystem_9b75da || {};
function Author({
  author,
  onOpenWork,
  onCatalog
}) {
  const t = T.UZ;
  const works = WORKS.filter(w => w.author === author.id);
  const years = works.map(w => w.year);
  const museums = [...new Set(works.map(w => w.museum))];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--content-max)',
      margin: '0 auto',
      padding: 'var(--sp-6) var(--page-margin) var(--sp-9)'
    }
  }, /*#__PURE__*/React.createElement(Breadcrumb, {
    items: [{
      label: t.catalog,
      onClick: onCatalog
    }, {
      label: t.authors,
      onClick: onCatalog
    }, {
      label: author.name
    }],
    style: {
      marginBottom: 'var(--sp-6)'
    }
  }), /*#__PURE__*/React.createElement("header", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0, 1.4fr) minmax(0, 1fr)',
      gap: 'var(--sp-7)',
      alignItems: 'end',
      paddingBottom: 'var(--sp-6)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-label)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--ls-eyebrow)',
      color: 'var(--brass-400)'
    }
  }, author.country), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: '18px 0 0',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-light)',
      fontSize: 'var(--fs-display-2)',
      lineHeight: 1.04,
      color: 'var(--text-display)'
    }
  }, author.name), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      font: 'var(--type-plate)',
      color: 'var(--text-muted)'
    }
  }, author.dates)), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 'var(--fs-body)',
      color: 'var(--text-muted)'
    }
  }, author.note)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--sp-6)',
      padding: 'var(--sp-4) 0',
      borderTop: '1px solid var(--line-hairline)',
      borderBottom: '1px solid var(--line-hairline)',
      font: 'var(--type-plate)',
      color: 'var(--text-faint)'
    }
  }, /*#__PURE__*/React.createElement("span", null, String(works.length).padStart(2, '0'), " ", t.results), /*#__PURE__*/React.createElement("span", null, Math.min(...years), "\u2013", Math.max(...years)), /*#__PURE__*/React.createElement("span", null, museums.map(m => MUSEUMS[m].name).join(' · '))), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-label)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--ls-eyebrow)',
      color: 'var(--brass-400)',
      margin: 'var(--sp-6) 0 var(--sp-4)'
    }
  }, t.works), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
      gap: 'var(--sp-4)'
    }
  }, works.map(w => /*#__PURE__*/React.createElement(ArtworkCard, {
    key: w.id,
    title: w.title,
    artist: MUSEUMS[w.museum].name,
    year: w.year,
    medium: w.technique,
    inventory: fmtSize(w),
    ratio: "4 / 3",
    contain: w.ratio,
    badge: /*#__PURE__*/React.createElement(Badge, {
      tone: "neutral"
    }, w.genre),
    onClick: () => onOpenWork(w.id)
  }))));
}
Object.assign(window, {
  Author
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/catalog/Author.jsx", error: String((e && e.message) || e) }); }

// ui_kits/catalog/Catalog.jsx
try { (() => {
const {
  SearchField,
  Select,
  Checkbox,
  Tag,
  Button,
  IconButton,
  ArtworkCard,
  Rule,
  EmptyState,
  Breadcrumb
} = window.DesignSystem_9b75da || {};
function Catalog({
  onOpenWork,
  onOpenAuthor
}) {
  const t = T.UZ;
  const [sel, setSel] = React.useState({
    genre: [],
    country: [],
    museum: [],
    technique: []
  });
  const [q, setQ] = React.useState('');
  const toggle = (key, v) => setSel(s => ({
    ...s,
    [key]: s[key].includes(v) ? s[key].filter(x => x !== v) : [...s[key], v]
  }));
  const reset = () => {
    setSel({
      genre: [],
      country: [],
      museum: [],
      technique: []
    });
    setQ('');
  };
  const match = w => FACETS.every(f => !sel[f.key].length || sel[f.key].includes(w[f.key])) && (!q || `${w.title} ${AUTHORS[w.author].name} ${MUSEUMS[w.museum].name}`.toLowerCase().includes(q.toLowerCase()));
  const results = WORKS.filter(match);
  const countFor = (key, v) => WORKS.filter(w => w[key] === v && FACETS.every(f => f.key === key || !sel[f.key].length || sel[f.key].includes(w[f.key]))).length;
  const chips = FACETS.flatMap(f => sel[f.key].map(v => ({
    key: f.key,
    v,
    label: f.labelOf ? f.labelOf(v) : v
  })));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'var(--rail-w) minmax(0, 1fr)',
      maxWidth: 'var(--content-max)',
      margin: '0 auto',
      minHeight: '100%'
    }
  }, /*#__PURE__*/React.createElement("aside", {
    style: {
      borderRight: '1px solid var(--line-hairline)',
      padding: 'var(--sp-6) var(--sp-5) var(--sp-8)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginBottom: 'var(--sp-5)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-label)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--ls-eyebrow)',
      color: 'var(--brass-400)'
    }
  }, t.filters), /*#__PURE__*/React.createElement("span", {
    onClick: reset,
    style: {
      font: 'var(--type-plate)',
      color: 'var(--text-faint)',
      cursor: 'pointer'
    }
  }, t.reset)), FACETS.map((f, i) => /*#__PURE__*/React.createElement("div", {
    key: f.key,
    style: {
      paddingBottom: 'var(--sp-5)',
      marginBottom: 'var(--sp-5)',
      borderBottom: i === FACETS.length - 1 ? 'none' : '1px solid var(--line-hairline)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-label)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--ls-label)',
      color: 'var(--text-faint)',
      marginBottom: 'var(--sp-3)'
    }
  }, f.label), f.values.map(v => /*#__PURE__*/React.createElement(Checkbox, {
    key: v,
    label: f.labelOf ? f.labelOf(v) : v,
    count: countFor(f.key, v),
    checked: sel[f.key].includes(v),
    onChange: () => toggle(f.key, v)
  }))))), /*#__PURE__*/React.createElement("main", {
    style: {
      padding: 'var(--sp-6) var(--page-margin) var(--sp-8) var(--sp-6)'
    }
  }, /*#__PURE__*/React.createElement(Breadcrumb, {
    items: [{
      label: t.catalog
    }],
    style: {
      marginBottom: 'var(--sp-4)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--sp-4)',
      alignItems: 'flex-end',
      marginBottom: 'var(--sp-5)'
    }
  }, /*#__PURE__*/React.createElement(SearchField, {
    style: {
      flex: 1
    },
    placeholder: t.search,
    value: q,
    onChange: e => setQ(e.target.value)
  }), /*#__PURE__*/React.createElement(Select, {
    style: {
      width: 200
    },
    options: t.sortOpts
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4,
      paddingBottom: 1
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "layout-grid",
    label: "Grid",
    active: true
  }), /*#__PURE__*/React.createElement(IconButton, {
    icon: "list",
    label: "List"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      flexWrap: 'wrap',
      minHeight: 32,
      marginBottom: 'var(--sp-4)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-plate)',
      color: 'var(--text-muted)'
    }
  }, String(results.length).padStart(2, '0'), " ", t.results), chips.map(c => /*#__PURE__*/React.createElement(Tag, {
    key: c.key + c.v,
    selected: true,
    onRemove: () => toggle(c.key, c.v)
  }, c.label))), /*#__PURE__*/React.createElement(Rule, {
    style: {
      marginBottom: 'var(--sp-5)'
    }
  }), results.length ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
      gap: 'var(--sp-4)'
    }
  }, results.map(w => /*#__PURE__*/React.createElement(ArtworkCard, {
    key: w.id,
    title: w.title,
    artist: AUTHORS[w.author].name,
    year: w.year,
    medium: w.genre,
    inventory: fmtSize(w),
    ratio: "4 / 3",
    contain: w.ratio,
    actions: /*#__PURE__*/React.createElement(IconButton, {
      icon: "user",
      label: AUTHORS[w.author].name,
      size: "sm",
      onClick: e => {
        e.stopPropagation();
        onOpenAuthor(w.author);
      }
    }),
    onClick: () => onOpenWork(w.id)
  }))) : /*#__PURE__*/React.createElement(EmptyState, {
    title: t.empty,
    body: t.emptyBody,
    action: /*#__PURE__*/React.createElement(Button, {
      variant: "gilded",
      size: "sm",
      onClick: reset
    }, t.reset)
  })));
}
Object.assign(window, {
  Catalog
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/catalog/Catalog.jsx", error: String((e && e.message) || e) }); }

// ui_kits/catalog/Work.jsx
try { (() => {
const {
  ImageFrame,
  WallPlate,
  Badge,
  Button,
  IconButton,
  Tooltip,
  Breadcrumb,
  Rule,
  ArtworkCard,
  Icon
} = window.DesignSystem_9b75da || {};
function Work({
  work,
  onOpenWork,
  onOpenAuthor,
  onCatalog
}) {
  const t = T.UZ;
  const [saved, setSaved] = React.useState(false);
  const author = AUTHORS[work.author];
  const museum = MUSEUMS[work.museum];
  const more = WORKS.filter(w => w.author === work.author && w.id !== work.id);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--content-max)',
      margin: '0 auto',
      padding: 'var(--sp-6) var(--page-margin) var(--sp-9)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 'var(--sp-5)'
    }
  }, /*#__PURE__*/React.createElement(Breadcrumb, {
    items: [{
      label: t.catalog,
      onClick: onCatalog
    }, {
      label: author.name,
      onClick: () => onOpenAuthor(author.id)
    }, {
      label: String(work.year)
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Tooltip, {
    label: "Saqlash"
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "bookmark",
    label: "Saqlash",
    active: saved,
    onClick: () => setSaved(!saved)
  })), /*#__PURE__*/React.createElement(Tooltip, {
    label: "Ulashish"
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "share-2",
    label: "Ulashish"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0, 1.5fr) minmax(0, 1fr)',
      gap: 'var(--sp-7)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(ImageFrame, {
    src: work.image,
    alt: work.title,
    ratio: "4 / 3",
    contain: work.ratio
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 20,
      left: 20
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "brass"
  }, work.genre)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 20,
      bottom: 20,
      display: 'flex',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "zoom-in",
    label: "Kattalashtirish",
    variant: "solid"
  }), /*#__PURE__*/React.createElement(IconButton, {
    icon: "maximize-2",
    label: "To\u2018liq ekran"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--sp-3)',
      display: 'flex',
      justifyContent: 'space-between',
      font: 'var(--type-plate)',
      color: 'var(--text-faint)'
    }
  }, /*#__PURE__*/React.createElement("span", null, fmtSize(work), " \xB7 ", work.technique), /*#__PURE__*/React.createElement("span", null, work.ratio.toFixed(2), " : 1"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-label)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--ls-eyebrow)',
      color: 'var(--brass-400)'
    }
  }, work.year), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: '16px 0 0',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-light)',
      fontSize: 'var(--fs-display-3)',
      lineHeight: 1.08,
      color: 'var(--text-display)',
      textWrap: 'pretty'
    }
  }, work.title), /*#__PURE__*/React.createElement("div", {
    onClick: () => onOpenAuthor(author.id),
    style: {
      marginTop: 12,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      cursor: 'pointer',
      fontFamily: 'var(--font-display)',
      fontStyle: 'italic',
      fontSize: 'var(--fs-title-3)',
      color: 'var(--brass-300)',
      borderBottom: '1px solid var(--gild-line)'
    }
  }, author.name, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 14
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 'var(--sp-5)',
      fontSize: 'var(--fs-body)',
      color: 'var(--text-body)'
    }
  }, work.description), /*#__PURE__*/React.createElement(WallPlate, {
    rows: [{
      label: t.genre,
      value: work.genre
    }, {
      label: t.technique,
      value: work.technique
    }, {
      label: t.size,
      value: fmtSize(work)
    }, {
      label: t.museum,
      value: museum.name
    }, {
      label: t.city,
      value: work.city
    }, {
      label: t.country,
      value: work.country
    }],
    style: {
      marginTop: 'var(--sp-5)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--sp-3)',
      marginTop: 'var(--sp-5)'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary"
  }, "Tasvir so\u2018rash"), /*#__PURE__*/React.createElement(Button, {
    variant: "gilded",
    iconLeft: /*#__PURE__*/React.createElement(Icon, {
      name: "quote",
      size: 13
    })
  }, "Iqtibos")))), more.length > 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Rule, {
    gilded: true,
    style: {
      margin: 'var(--sp-8) 0 var(--sp-6)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-label)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--ls-eyebrow)',
      color: 'var(--brass-400)',
      marginBottom: 'var(--sp-4)'
    }
  }, t.allWorks), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
      gap: 'var(--sp-4)'
    }
  }, more.map(w => /*#__PURE__*/React.createElement(ArtworkCard, {
    key: w.id,
    title: w.title,
    artist: AUTHORS[w.author].name,
    year: w.year,
    medium: w.genre,
    inventory: fmtSize(w),
    ratio: "4 / 3",
    contain: w.ratio,
    onClick: () => onOpenWork(w.id)
  })))));
}
Object.assign(window, {
  Work
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/catalog/Work.jsx", error: String((e && e.message) || e) }); }

// ui_kits/catalog/data.js
try { (() => {
// Каталог — 6 работ, локаль uz. Соответствует модели Strapi.
// Тексты описаний — заглушки нужной длины (190–290 симв.), до подключения Strapi.
const LANGS = ['UZ', 'RU', 'EN'];
const T = {
  UZ: {
    catalog: 'Katalog',
    authors: 'Mualliflar',
    museums: 'Muzeylar',
    about: 'Loyiha haqida',
    search: 'Nom, muallif, muzey',
    results: 'ta asar',
    filters: 'Filtrlar',
    reset: 'Tozalash',
    genre: 'Janr',
    country: 'Mamlakat',
    museum: 'Muzey',
    technique: 'Texnika',
    year: 'Yil',
    size: 'O‘lchami',
    city: 'Shahar',
    works: 'Asarlar',
    empty: 'Hech narsa topilmadi',
    emptyBody: 'Filtrlarni o‘zgartiring yoki qidiruvni tozalang.',
    allWorks: 'Muallifning barcha asarlari',
    description: 'Tavsif',
    sort: 'Saralash',
    sortOpts: ['Yil bo‘yicha', 'Nom bo‘yicha', 'Muallif bo‘yicha']
  }
};
const WORKS = [{
  id: 'w-1',
  slug: 'yulduzli-tun',
  title: 'Yulduzli tun',
  author: 'a-2',
  year: 1889,
  museum: 'm-2',
  city: 'Nyu-York',
  country: 'Niderlandiya',
  genre: 'Postimpressionizm',
  technique: 'Moybo‘yoq xolst',
  width: 92.1,
  height: 73.7,
  ratio: 1.26,
  description: 'Rassom Sen-Remi shifoxonasi derazasidan ko‘rgan tungi osmonni xotiradan chizgan. Yulduzlar va oy aylanma harakatda, quyida esa tinch qishloq va baland sarv daraxti tasvirlangan.'
}, {
  id: 'w-2',
  slug: 'urush-apofeozi',
  title: 'Urush apofeozi',
  author: 'a-1',
  year: 1871,
  museum: 'm-1',
  city: 'Moskva',
  country: 'Rossiya',
  genre: 'Realizm',
  technique: 'Moybo‘yoq xolst',
  width: 202,
  height: 127,
  ratio: 1.59,
  description: 'Turkiston yurishlari taassurotlari asosida yozilgan. Cho‘l o‘rtasida bosh suyaklaridan uyilgan tepalik, ustida qarg‘alar aylanadi. Ramkasida rassomning bag‘ishlovi saqlangan: barcha buyuk fotihlarga.'
}, {
  id: 'w-3',
  slug: 'taassurot-quyosh-chiqishi',
  title: 'Taassurot. Quyosh chiqishi',
  author: 'a-4',
  year: 1872,
  museum: 'm-4',
  city: 'Parij',
  country: 'Fransiya',
  genre: 'Impressionizm',
  technique: 'Moybo‘yoq xolst',
  width: 63,
  height: 48,
  ratio: 1.29,
  description: 'Le-Havr portining tumanli tongi. Aynan shu asar nomidan butun yo‘nalish nomi kelib chiqqan. Suvdagi aks etish qisqa, tez zarblar bilan berilgan, quyosh diski esa yagona to‘yingan dog‘ bo‘lib qolgan.'
}, {
  id: 'w-4',
  slug: 'temur-darvozalari',
  title: 'Temur darvozalari (Tamerlan)',
  author: 'a-1',
  year: 1872,
  museum: 'm-1',
  city: 'Moskva',
  country: 'Rossiya',
  genre: 'Orientalizm',
  technique: 'Moybo‘yoq xolst',
  width: 190,
  height: 240,
  ratio: 0.79,
  description: 'Ikki qorovul o‘ymakor darvoza oldida qimirlamay turibdi. Rassom yog‘och o‘ymakorligi va matolar naqshini eng mayda tafsilotigacha ishlagan, figuralar esa deyarli soyada qolgan.'
}, {
  id: 'w-5',
  slug: 'qala-devori-oldida',
  title: 'Qal\u2019a devori oldida. «Kirsinlar»',
  author: 'a-1',
  year: 1871,
  museum: 'm-1',
  city: 'Moskva',
  country: 'Rossiya',
  genre: 'Realizm',
  technique: 'Moybo‘yoq xolst',
  width: 170,
  height: 100,
  ratio: 1.70,
  description: 'Samarqand qamali turkumidan. Devor panasidagi askarlar hujumni kutmoqda. Kompozitsiya gorizontal cho‘zilgan, harakat esa kadr tashqarisida qolgan: tomoshabin faqat kutishni ko‘radi.'
}, {
  id: 'w-6',
  slug: 'kanagava-tolqini',
  title: 'Kanagava sohilidagi ulkan to‘lqin',
  author: 'a-3',
  year: 1831,
  museum: 'm-3',
  city: 'Nyu-York',
  country: 'Yaponiya',
  genre: 'Ukiyo-e',
  technique: 'Yog‘och bosma',
  width: 37.9,
  height: 25.7,
  ratio: 1.48,
  description: '«Fudzining o‘ttiz olti ko‘rinishi» turkumining birinchi varag‘i. To‘lqin tirnoqlari uchta qayiq ustida osilib turibdi, uzoqda esa Fudzi cho‘qqisi ko‘rinadi — u to‘lqin ko‘pigidan kichikroq tasvirlangan.'
}];
const AUTHORS = {
  'a-1': {
    id: 'a-1',
    name: 'Vasiliy Vereshchagin',
    dates: '1842–1904',
    country: 'Rossiya',
    note: 'Harbiy rassom va sayyoh. Turkiston, Hindiston va Bolqon yurishlarida qatnashgan; asarlarining katta qismi shu safarlar davomida to‘plangan etyudlarga asoslanadi.'
  },
  'a-2': {
    id: 'a-2',
    name: 'Vinsent van Gog',
    dates: '1853–1890',
    country: 'Niderlandiya',
    note: 'O‘n yildan sal ko‘proq vaqt ichida ikki mingdan ortiq ish yaratgan. Kech davri Arl va Sen-Remida o‘tgan, aynan o‘sha yillarda rangning to‘yinganligi eng yuqori nuqtaga chiqqan.'
  },
  'a-3': {
    id: 'a-3',
    name: 'Katsusika Hokusay',
    dates: '1760–1849',
    country: 'Yaponiya',
    note: 'Ukiyo-e ustasi. Yetmish yoshdan keyin yaratgan manzara turkumlari uni Yaponiyadan tashqarida ham mashhur qilgan va yevropa rassomlariga sezilarli ta’sir ko‘rsatgan.'
  },
  'a-4': {
    id: 'a-4',
    name: 'Klod Mone',
    dates: '1840–1926',
    country: 'Fransiya',
    note: 'Impressionizm asoschilaridan biri. Bir manzarani turli yorug‘likda qayta-qayta yozgan: pichan g‘aramlari, Ruan sobori, Jivernidagi suv nilufarlari.'
  }
};
const MUSEUMS = {
  'm-1': {
    id: 'm-1',
    name: 'Davlat Tretyakov galereyasi',
    city: 'Moskva'
  },
  'm-2': {
    id: 'm-2',
    name: 'Zamonaviy san’at muzeyi (MoMA)',
    city: 'Nyu-York'
  },
  'm-3': {
    id: 'm-3',
    name: 'Metropoliten san’at muzeyi',
    city: 'Nyu-York'
  },
  'm-4': {
    id: 'm-4',
    name: 'Marmottan Mone muzeyi',
    city: 'Parij'
  }
};
const FACETS = [{
  key: 'genre',
  label: 'Janr',
  values: ['Realizm', 'Orientalizm', 'Postimpressionizm', 'Ukiyo-e', 'Impressionizm']
}, {
  key: 'country',
  label: 'Mamlakat',
  values: ['Rossiya', 'Niderlandiya', 'Yaponiya', 'Fransiya']
}, {
  key: 'museum',
  label: 'Muzey',
  values: ['m-1', 'm-2', 'm-3', 'm-4'],
  labelOf: v => MUSEUMS[v].name
}, {
  key: 'technique',
  label: 'Texnika',
  values: ['Moybo‘yoq xolst', 'Yog‘och bosma']
}];
const fmtSize = w => `${String(w.height).replace('.', ',')} × ${String(w.width).replace('.', ',')} sm`;
Object.assign(window, {
  LANGS,
  T,
  WORKS,
  AUTHORS,
  MUSEUMS,
  FACETS,
  fmtSize
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/catalog/data.js", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Rule = __ds_scope.Rule;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.EmptyState = __ds_scope.EmptyState;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.SearchField = __ds_scope.SearchField;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.ArtworkCard = __ds_scope.ArtworkCard;

__ds_ns.CollectionTile = __ds_scope.CollectionTile;

__ds_ns.ImageFrame = __ds_scope.ImageFrame;

__ds_ns.WallPlate = __ds_scope.WallPlate;

__ds_ns.Breadcrumb = __ds_scope.Breadcrumb;

__ds_ns.LanguageSwitcher = __ds_scope.LanguageSwitcher;

__ds_ns.NavBar = __ds_scope.NavBar;

__ds_ns.Pagination = __ds_scope.Pagination;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
