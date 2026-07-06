/* @ds-bundle: {"format":3,"namespace":"MasPacientesDesignSystem_727152","components":[{"name":"CredentialItem","sourcePath":"components/content/CredentialItem.jsx"},{"name":"ReviewCard","sourcePath":"components/content/ReviewCard.jsx"},{"name":"ServiceCard","sourcePath":"components/content/ServiceCard.jsx"},{"name":"StatBlock","sourcePath":"components/content/StatBlock.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"},{"name":"SectionLabel","sourcePath":"components/core/SectionLabel.jsx"},{"name":"Stars","sourcePath":"components/core/Stars.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"}],"sourceHashes":{"components/content/CredentialItem.jsx":"00d42de3f252","components/content/ReviewCard.jsx":"1495e64915b6","components/content/ServiceCard.jsx":"ca24a8ee10de","components/content/StatBlock.jsx":"3364564d36c1","components/core/Button.jsx":"563bae92e573","components/core/Input.jsx":"93fcc257281d","components/core/SectionLabel.jsx":"d512dbfd0a10","components/core/Stars.jsx":"b7ec29a2e9e0","components/core/Tag.jsx":"fbab1aabe40c","ui_kits/medical-website/About.jsx":"cce007086d8c","ui_kits/medical-website/Approach.jsx":"ee3ee1f28e56","ui_kits/medical-website/Booking.jsx":"e7d904c9dcf6","ui_kits/medical-website/Footer.jsx":"ceb1e9c84bca","ui_kits/medical-website/Header.jsx":"3cbeb7955ca1","ui_kits/medical-website/Hero.jsx":"30cdf749157c","ui_kits/medical-website/Locations.jsx":"860b6d61b32e","ui_kits/medical-website/Services.jsx":"f1523a6a2ded","ui_kits/medical-website/Testimonials.jsx":"9bc0bacda226","ui_kits/medical-website/kit-lib.jsx":"25dfecd4ea61"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.MasPacientesDesignSystem_727152 = window.MasPacientesDesignSystem_727152 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/content/CredentialItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Mas Pacientes · CredentialItem
 * The small label / title / subtitle stack used for formación,
 * residencia and certificación rows in the "Sobre mí" section.
 */
function CredentialItem({
  label,
  title,
  subtitle,
  tone = "default",
  style = {},
  ...rest
}) {
  const onDark = tone === "onDark";
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "3px",
      paddingLeft: "16px",
      borderLeft: "2px solid " + (onDark ? "var(--cyan-400)" : "var(--accent)"),
      ...style
    }
  }, rest), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-label)",
      fontSize: "var(--fs-label)",
      fontWeight: "var(--fw-semibold)",
      letterSpacing: "var(--ls-label)",
      textTransform: "uppercase",
      color: onDark ? "var(--cyan-300)" : "var(--text-accent)"
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--fs-body)",
      fontWeight: "var(--fw-semibold)",
      color: onDark ? "#fff" : "var(--text-primary)"
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--fs-sm)",
      color: onDark ? "var(--text-on-dark-dim)" : "var(--text-muted)"
    }
  }, subtitle));
}
Object.assign(__ds_scope, { CredentialItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/CredentialItem.jsx", error: String((e && e.message) || e) }); }

// components/content/StatBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Mas Pacientes · StatBlock
 * A large figure with a small label — trust metrics like "5.0
 * Promedio", "+425 reseñas", "30 min". Serif numeral by default.
 */
function StatBlock({
  value,
  label,
  sub,
  tone = "default",
  align = "left",
  style = {},
  ...rest
}) {
  const onDark = tone === "onDark";
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "4px",
      textAlign: align,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: "clamp(2.2rem, 1.4rem + 2vw, 3rem)",
      lineHeight: 1,
      letterSpacing: "var(--ls-tight)",
      color: onDark ? "#fff" : "var(--text-primary)"
    }
  }, value), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-label)",
      fontSize: "var(--fs-label)",
      fontWeight: "var(--fw-semibold)",
      letterSpacing: "var(--ls-label)",
      textTransform: "uppercase",
      color: onDark ? "var(--cyan-300)" : "var(--text-accent)"
    }
  }, label), sub && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "var(--fs-sm)",
      color: onDark ? "var(--text-on-dark-dim)" : "var(--text-muted)"
    }
  }, sub));
}
Object.assign(__ds_scope, { StatBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/StatBlock.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Mas Pacientes · Button
 * Primary CTA uses the petrol-teal accent; secondary is an outlined
 * navy; ghost is text-only; whatsapp is the brand-green contact action.
 */
function Button({
  children,
  variant = "primary",
  size = "md",
  full = false,
  icon = null,
  iconRight = null,
  as = "button",
  disabled = false,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: {
      padding: "8px 16px",
      fontSize: "var(--fs-sm)",
      gap: "8px"
    },
    md: {
      padding: "13px 24px",
      fontSize: "var(--fs-body)",
      gap: "10px"
    },
    lg: {
      padding: "17px 32px",
      fontSize: "1.0625rem",
      gap: "12px"
    }
  };
  const base = {
    display: full ? "flex" : "inline-flex",
    width: full ? "100%" : "auto",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "var(--font-sans)",
    fontWeight: "var(--fw-semibold)",
    letterSpacing: "var(--ls-snug)",
    lineHeight: 1,
    borderRadius: "var(--radius-pill)",
    border: "1px solid transparent",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
    transition: "background var(--dur) var(--ease-out), color var(--dur) var(--ease-out), border-color var(--dur) var(--ease-out), transform var(--dur-fast) var(--ease-out)",
    textDecoration: "none",
    whiteSpace: "nowrap",
    ...sizes[size]
  };
  const variants = {
    primary: {
      background: "var(--accent)",
      color: "#fff"
    },
    secondary: {
      background: "transparent",
      color: "var(--navy-800)",
      borderColor: "var(--border-strong)"
    },
    solidNavy: {
      background: "var(--navy-800)",
      color: "#fff"
    },
    ghost: {
      background: "transparent",
      color: "var(--navy-800)"
    },
    whatsapp: {
      background: "var(--whatsapp)",
      color: "#05391b"
    },
    onDark: {
      background: "rgba(255,255,255,0.10)",
      color: "#fff",
      borderColor: "var(--border-on-dark)"
    }
  };
  const Tag = as;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    disabled: as === "button" ? disabled : undefined,
    style: {
      ...base,
      ...variants[variant],
      ...style
    },
    onMouseEnter: e => {
      if (disabled) return;
      if (variant === "primary") e.currentTarget.style.background = "var(--accent-hover)";
      if (variant === "secondary") e.currentTarget.style.borderColor = "var(--navy-800)";
      if (variant === "solidNavy") e.currentTarget.style.background = "var(--navy-900)";
      if (variant === "ghost") e.currentTarget.style.background = "rgba(13,27,42,0.05)";
      if (variant === "onDark") e.currentTarget.style.background = "rgba(255,255,255,0.18)";
      e.currentTarget.style.transform = "translateY(-1px)";
    },
    onMouseLeave: e => {
      Object.assign(e.currentTarget.style, variants[variant]);
      e.currentTarget.style.transform = "translateY(0)";
    }
  }, rest), icon, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Mas Pacientes · Input
 * Form field for booking / contact forms. Optional label + hint.
 */
function Input({
  label,
  hint,
  id,
  type = "text",
  invalid = false,
  style = {},
  ...rest
}) {
  const fieldId = id || (label ? "fld-" + label.replace(/\s+/g, "-").toLowerCase() : undefined);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "6px",
      width: "100%"
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: fieldId,
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--fs-sm)",
      fontWeight: "var(--fw-medium)",
      color: "var(--text-secondary)"
    }
  }, label), /*#__PURE__*/React.createElement("input", _extends({
    id: fieldId,
    type: type,
    style: {
      width: "100%",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--fs-body)",
      color: "var(--text-primary)",
      background: "var(--white)",
      padding: "13px 16px",
      borderRadius: "var(--radius-sm)",
      border: "1px solid " + (invalid ? "var(--danger)" : "var(--border-strong)"),
      outline: "none",
      transition: "border-color var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out)",
      ...style
    },
    onFocus: e => {
      e.currentTarget.style.borderColor = "var(--accent)";
      e.currentTarget.style.boxShadow = "var(--shadow-glow)";
    },
    onBlur: e => {
      e.currentTarget.style.borderColor = invalid ? "var(--danger)" : "var(--border-strong)";
      e.currentTarget.style.boxShadow = "none";
    }
  }, rest)), hint && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--fs-xs)",
      color: invalid ? "var(--danger)" : "var(--text-muted)"
    }
  }, hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// components/core/SectionLabel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Mas Pacientes · SectionLabel
 * The eyebrow that opens every section ("Servicios", "Sobre mí",
 * "Cómo trabajo"). Optional leading rule and a step counter ("/ 01").
 */
function SectionLabel({
  children,
  count,
  rule = true,
  tone = "default",
  style = {},
  ...rest
}) {
  const color = tone === "onDark" ? "var(--cyan-300)" : "var(--text-accent)";
  const ruleColor = tone === "onDark" ? "var(--border-on-dark)" : "rgba(21,96,110,0.35)";
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "12px",
      fontFamily: "var(--font-label)",
      fontSize: "var(--fs-label)",
      fontWeight: "var(--fw-semibold)",
      letterSpacing: "var(--ls-label)",
      textTransform: "uppercase",
      color,
      ...style
    }
  }, rest), rule && /*#__PURE__*/React.createElement("span", {
    style: {
      width: "28px",
      height: "1px",
      background: ruleColor,
      display: "inline-block"
    }
  }), children, count != null && /*#__PURE__*/React.createElement("span", {
    style: {
      color: tone === "onDark" ? "var(--text-on-dark-dim)" : "var(--text-muted)",
      fontWeight: "var(--fw-regular)"
    }
  }, "/ ", count));
}
Object.assign(__ds_scope, { SectionLabel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SectionLabel.jsx", error: String((e && e.message) || e) }); }

// components/core/Stars.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Mas Pacientes · Stars
 * Review rating row used with Google / Doctoralia social proof.
 */
function Stars({
  value = 5,
  max = 5,
  size = 18,
  showValue = false,
  style = {},
  ...rest
}) {
  const star = fill => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 2.5l2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.4l-5.8 3.05 1.1-6.47-4.7-4.58 6.5-.95L12 2.5z",
    fill: fill ? "var(--rating)" : "none",
    stroke: "var(--rating)",
    strokeWidth: "1.4",
    strokeLinejoin: "round"
  }));
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      gap: "2px"
    }
  }, Array.from({
    length: max
  }, (_, i) => /*#__PURE__*/React.createElement("span", {
    key: i
  }, star(i < Math.round(value))))), showValue && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-sans)",
      fontWeight: "var(--fw-semibold)",
      color: "var(--text-primary)"
    }
  }, value.toFixed(1)));
}
Object.assign(__ds_scope, { Stars });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Stars.jsx", error: String((e && e.message) || e) }); }

// components/content/ReviewCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Mas Pacientes · ReviewCard
 * A verified-patient testimonial — quote, author, specialty/source,
 * stars. Works on light surfaces and (tone="onDark") navy sections.
 */
function ReviewCard({
  quote,
  author,
  meta,
  value = 5,
  source,
  style = {},
  tone = "default",
  ...rest
}) {
  const onDark = tone === "onDark";
  return /*#__PURE__*/React.createElement("figure", _extends({
    style: {
      margin: 0,
      background: onDark ? "rgba(255,255,255,0.04)" : "var(--surface-card)",
      border: onDark ? "1px solid var(--border-on-dark)" : "var(--border-card)",
      borderRadius: "var(--radius-lg)",
      padding: "28px 28px 26px",
      display: "flex",
      flexDirection: "column",
      gap: "18px",
      boxShadow: onDark ? "none" : "var(--shadow-sm)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Stars, {
    value: value,
    size: 16
  }), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontSize: "var(--fs-h3)",
      lineHeight: 1.4,
      letterSpacing: "var(--ls-snug)",
      color: onDark ? "#fff" : "var(--text-primary)"
    }
  }, "\u201C", quote, "\u201D"), /*#__PURE__*/React.createElement("figcaption", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "2px",
      marginTop: "auto"
    }
  }, author && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-sans)",
      fontWeight: "var(--fw-semibold)",
      fontSize: "var(--fs-sm)",
      color: onDark ? "#fff" : "var(--text-primary)"
    }
  }, author), (meta || source) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--fs-xs)",
      color: onDark ? "var(--text-on-dark-dim)" : "var(--text-muted)"
    }
  }, meta, meta && source ? " · " : "", source)));
}
Object.assign(__ds_scope, { ReviewCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ReviewCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Mas Pacientes · Tag
 * The small uppercase category label used on service cards and media
 * ("Oncología", "Láser Holmium", "30 min"). Tracked, understated.
 */
function Tag({
  children,
  tone = "default",
  style = {},
  ...rest
}) {
  const tones = {
    default: {
      color: "var(--text-accent)",
      borderColor: "rgba(21,96,110,0.28)"
    },
    muted: {
      color: "var(--text-muted)",
      borderColor: "var(--border-strong)"
    },
    onDark: {
      color: "var(--cyan-300)",
      borderColor: "var(--border-on-dark)"
    },
    solid: {
      color: "#fff",
      background: "var(--accent)",
      borderColor: "transparent"
    }
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      fontFamily: "var(--font-label)",
      fontSize: "var(--fs-label)",
      fontWeight: "var(--fw-semibold)",
      letterSpacing: "var(--ls-label)",
      textTransform: "uppercase",
      padding: "5px 11px",
      borderRadius: "var(--radius-pill)",
      border: "1px solid",
      lineHeight: 1,
      ...tones[tone],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/content/ServiceCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Mas Pacientes · ServiceCard
 * The procedure card from the services grid: a small specialty tag,
 * a title, and a plain-language description. Lifts gently on hover.
 */
function ServiceCard({
  tag,
  title,
  description,
  index,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("article", _extends({
    style: {
      position: "relative",
      background: "var(--surface-card)",
      border: "var(--border-card)",
      borderRadius: "var(--radius-lg)",
      padding: "26px 26px 28px",
      display: "flex",
      flexDirection: "column",
      gap: "12px",
      boxShadow: "var(--shadow-sm)",
      transition: "transform var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out), border-color var(--dur) var(--ease-out)",
      ...style
    },
    onMouseEnter: e => {
      e.currentTarget.style.transform = "translateY(-4px)";
      e.currentTarget.style.boxShadow = "var(--shadow-md)";
      e.currentTarget.style.borderColor = "rgba(21,96,110,0.22)";
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "var(--shadow-sm)";
      e.currentTarget.style.borderColor = "rgba(13,27,42,0.07)";
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, tag && /*#__PURE__*/React.createElement(__ds_scope.Tag, null, tag), index && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--fs-xs)",
      color: "var(--text-muted)"
    }
  }, index)), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-heading)",
      fontSize: "var(--fs-h3)",
      fontWeight: "var(--fw-semibold)",
      color: "var(--text-primary)",
      margin: 0
    }
  }, title), description && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "var(--fs-sm)",
      lineHeight: "var(--lh-body)",
      color: "var(--text-secondary)",
      margin: 0
    }
  }, description));
}
Object.assign(__ds_scope, { ServiceCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ServiceCard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/medical-website/About.jsx
try { (() => {
/* About — Sobre mí: portrait + narrative + credentials */
function About() {
  const {
    SectionLabel,
    CredentialItem,
    Button
  } = window.MasPacientesDesignSystem_727152;
  return /*#__PURE__*/React.createElement("section", {
    id: "sobre-mi",
    style: {
      background: "var(--bg-section)",
      padding: "var(--section-pad-y) var(--gutter)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container)",
      margin: "0 auto",
      display: "grid",
      gridTemplateColumns: "0.85fr 1.15fr",
      gap: "clamp(2rem,1rem+4vw,4.5rem)",
      alignItems: "center"
    },
    className: "about-grid"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: "var(--radius-xl)",
      overflow: "hidden",
      boxShadow: "var(--shadow-md)",
      aspectRatio: "4/5"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/img/hero-doctor.jpg",
    alt: "Dr. Carlos Campos",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionLabel, {
    style: {
      marginBottom: "18px"
    }
  }, "Sobre m\xED"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: "var(--fs-h1)",
      letterSpacing: "-.02em",
      margin: "0 0 18px",
      maxWidth: "20ch"
    }
  }, "Un ur\xF3logo que explica antes de operar."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--fs-body)",
      lineHeight: 1.65,
      color: "var(--text-secondary)",
      margin: "0 0 14px",
      maxWidth: "56ch"
    }
  }, "Soy el ", /*#__PURE__*/React.createElement("strong", {
    style: {
      color: "var(--text-primary)"
    }
  }, "Dr. Carlos Arturo Campos Gonz\xE1lez"), ", ur\xF3logo especialista en oncolog\xEDa urol\xF3gica, androlog\xEDa y cirug\xEDa m\xEDnimamente invasiva. Mi compromiso es simple: operar s\xF3lo cuando es estrictamente necesario."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--fs-body)",
      lineHeight: 1.65,
      color: "var(--text-secondary)",
      margin: "0 0 28px",
      maxWidth: "56ch"
    }
  }, "Durante la consulta te explico con dibujos detallados lo que est\xE1 sucediendo, y el acompa\xF1amiento no termina al salir del consultorio: mantengo contacto directo por WhatsApp."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: "20px",
      marginBottom: "28px"
    },
    className: "cred-grid"
  }, /*#__PURE__*/React.createElement(CredentialItem, {
    label: "Formaci\xF3n",
    title: "Universidad Panamericana",
    subtitle: "Escuela de Medicina"
  }), /*#__PURE__*/React.createElement(CredentialItem, {
    label: "Residencia",
    title: "CMN 20 de Noviembre",
    subtitle: "ISSSTE \xB7 Tercer Nivel"
  }), /*#__PURE__*/React.createElement(CredentialItem, {
    label: "Certificaci\xF3n",
    title: "Androlog\xEDa e Infertilidad",
    subtitle: "Inst. Nac. de Perinatolog\xEDa"
  })), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary"
  }, "Reservar una consulta"))));
}
window.About = About;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/medical-website/About.jsx", error: String((e && e.message) || e) }); }

// ui_kits/medical-website/Approach.jsx
try { (() => {
/* Approach — Cómo trabajo: three principles, navy band */
function Approach() {
  const {
    SectionLabel
  } = window.MasPacientesDesignSystem_727152;
  const steps = [["01", "Escucha activa", "Entender tu historia antes de cualquier diagnóstico."], ["02", "Dibujo explicativo", "Visualizar lo que pasa en tu cuerpo, con claridad."], ["03", "Opción conservadora", "Cirugía únicamente cuando es estrictamente necesaria."]];
  return /*#__PURE__*/React.createElement("section", {
    id: "enfoque",
    style: {
      background: "var(--navy-900)",
      color: "#fff",
      padding: "var(--section-pad-y) var(--gutter)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container)",
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "640px",
      marginBottom: "var(--section-gap)"
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, {
    tone: "onDark",
    style: {
      marginBottom: "18px"
    }
  }, "C\xF3mo trabajo"), /*#__PURE__*/React.createElement("h2", {
    style: {
      color: "#fff",
      fontSize: "var(--fs-h1)",
      fontWeight: 600,
      letterSpacing: "-.01em",
      margin: "0 0 14px"
    }
  }, "Tres principios. Una sola medicina."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--fs-lead)",
      color: "var(--text-on-dark)",
      margin: 0
    }
  }, "Cada consulta y cada procedimiento est\xE1 dise\xF1ado alrededor de lo mismo: que entiendas tu cuerpo y tomes decisiones informadas.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: "20px"
    },
    className: "approach-grid"
  }, steps.map(([n, title, desc]) => /*#__PURE__*/React.createElement("div", {
    key: n,
    style: {
      background: "rgba(255,255,255,0.04)",
      border: "1px solid var(--border-on-dark)",
      borderRadius: "var(--radius-lg)",
      padding: "28px 26px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: "44px",
      lineHeight: 1,
      color: "var(--cyan-400)",
      marginBottom: "16px"
    }
  }, n), /*#__PURE__*/React.createElement("h3", {
    style: {
      color: "#fff",
      fontSize: "var(--fs-h3)",
      fontWeight: 600,
      margin: "0 0 8px"
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--fs-sm)",
      lineHeight: 1.6,
      color: "var(--text-on-dark-dim)",
      margin: 0
    }
  }, desc))))));
}
window.Approach = Approach;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/medical-website/Approach.jsx", error: String((e && e.message) || e) }); }

// ui_kits/medical-website/Booking.jsx
try { (() => {
/* Booking — live-ish calendar + slot picker + confirm. Interactive. */
const {
  useState
} = React;
function Booking({
  bookingRef
}) {
  const {
    SectionLabel,
    Button,
    Input,
    Stars
  } = window.MasPacientesDesignSystem_727152;
  const [day, setDay] = useState(null);
  const [slot, setSlot] = useState(null);
  const [done, setDone] = useState(false);

  // April-style month grid, starts on a Monday
  const dows = ["L", "M", "M", "J", "V", "S", "D"];
  const days = Array.from({
    length: 30
  }, (_, i) => i + 1);
  const offset = 1; // first day column
  const disabled = new Set([6, 7, 13, 14, 20, 21, 27, 28]); // weekends-ish
  const slots = ["09:00", "10:30", "12:00", "16:00", "17:30"];
  const perks = [["clock", "Consulta de 30 minutos", "Tiempo real para entender tu caso con dibujos claros."], ["shield-check", "Todos los seguros mayores", "GNP, AXA, MetLife, Monterrey y más. Pago directo o reembolso."], ["message-circle", "Seguimiento por WhatsApp", "Contacto directo con el doctor después de tu consulta."], ["bell", "Confirmación inmediata", "Al agendar recibes correo y recordatorio automático."]];
  return /*#__PURE__*/React.createElement("section", {
    id: "agenda",
    ref: bookingRef,
    style: {
      background: "var(--navy-800)",
      color: "#fff",
      padding: "var(--section-pad-y) var(--gutter)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container)",
      margin: "0 auto",
      display: "grid",
      gridTemplateColumns: "1fr 1.05fr",
      gap: "clamp(2rem,1rem+4vw,4.5rem)",
      alignItems: "start"
    },
    className: "agenda-grid"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionLabel, {
    tone: "onDark",
    style: {
      marginBottom: "18px"
    }
  }, "Agenda tu cita"), /*#__PURE__*/React.createElement("h2", {
    style: {
      color: "#fff",
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: "var(--fs-h1)",
      letterSpacing: "-.02em",
      margin: "0 0 16px"
    }
  }, "Reserva en minutos."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--fs-lead)",
      color: "var(--text-on-dark)",
      margin: "0 0 28px",
      maxWidth: "44ch"
    }
  }, "Elige el d\xEDa y horario que m\xE1s te convenga. Recibir\xE1s confirmaci\xF3n inmediata y mantendremos contacto por WhatsApp tras tu consulta."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gap: "16px"
    }
  }, perks.map(([icon, t, d]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: "flex",
      gap: "14px",
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: "none",
      width: "38px",
      height: "38px",
      borderRadius: "var(--radius-sm)",
      background: "rgba(95,183,206,0.14)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 18,
    color: "var(--cyan-300)"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: "var(--fs-sm)",
      color: "#fff"
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--fs-sm)",
      color: "var(--text-on-dark-dim)"
    }
  }, d)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#fff",
      color: "var(--navy-900)",
      borderRadius: "var(--radius-xl)",
      boxShadow: "var(--shadow-lg)",
      padding: "26px 26px 28px"
    }
  }, done ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      padding: "30px 10px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: "62px",
      height: "62px",
      margin: "0 auto 18px",
      borderRadius: "var(--radius-pill)",
      background: "var(--green-100)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 30,
    color: "var(--green-600)",
    strokeWidth: 2.4
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: "26px",
      fontWeight: 400,
      margin: "0 0 8px"
    }
  }, "\xA1Cita confirmada!"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--text-secondary)",
      fontSize: "var(--fs-sm)",
      margin: "0 0 6px"
    }
  }, "Abril ", day, " \xB7 ", slot, " \xB7 Consultorio Pedregal"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--text-muted)",
      fontSize: "var(--fs-xs)",
      margin: "0 0 22px"
    }
  }, "Recibir\xE1s un correo de confirmaci\xF3n y un recordatorio por WhatsApp."), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm",
    onClick: () => {
      setDone(false);
      setDay(null);
      setSlot(null);
    }
  }, "Agendar otra")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "16px"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600
    }
  }, "Abril 2026 \xB7 CDMX"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--fs-xs)",
      color: "var(--green-600)",
      display: "flex",
      alignItems: "center",
      gap: "6px",
      marginTop: "3px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: "7px",
      height: "7px",
      borderRadius: "50%",
      background: "var(--green-600)"
    }
  }), " Agenda disponible")), /*#__PURE__*/React.createElement(Stars, {
    value: 5,
    size: 14,
    showValue: true
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(7,1fr)",
      gap: "5px",
      marginBottom: "4px"
    }
  }, dows.map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      textAlign: "center",
      fontSize: "11px",
      fontWeight: 600,
      color: "var(--text-muted)",
      padding: "4px 0"
    }
  }, d))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(7,1fr)",
      gap: "5px"
    }
  }, Array.from({
    length: offset
  }).map((_, i) => /*#__PURE__*/React.createElement("div", {
    key: "o" + i
  })), days.map(d => {
    const off = disabled.has(d);
    const sel = day === d;
    return /*#__PURE__*/React.createElement("button", {
      key: d,
      disabled: off,
      onClick: () => {
        setDay(d);
        setSlot(null);
      },
      style: {
        aspectRatio: "1",
        borderRadius: "var(--radius-sm)",
        border: "1px solid " + (sel ? "var(--accent)" : "var(--border)"),
        background: sel ? "var(--accent)" : off ? "transparent" : "#fff",
        color: sel ? "#fff" : off ? "var(--slate-300)" : "var(--navy-900)",
        fontFamily: "var(--font-sans)",
        fontSize: "13px",
        fontWeight: 500,
        cursor: off ? "not-allowed" : "pointer",
        transition: "all var(--dur-fast)"
      },
      onMouseEnter: e => {
        if (!off && !sel) e.currentTarget.style.borderColor = "var(--accent)";
      },
      onMouseLeave: e => {
        if (!off && !sel) e.currentTarget.style.borderColor = "var(--border)";
      }
    }, d);
  })), day && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "18px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--fs-xs)",
      fontWeight: 600,
      letterSpacing: ".08em",
      textTransform: "uppercase",
      color: "var(--text-muted)",
      marginBottom: "10px"
    }
  }, "Horarios \xB7 Abril ", day), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "8px"
    }
  }, slots.map(s => /*#__PURE__*/React.createElement("button", {
    key: s,
    onClick: () => setSlot(s),
    style: {
      padding: "9px 15px",
      borderRadius: "var(--radius-pill)",
      fontFamily: "var(--font-mono)",
      fontSize: "13px",
      border: "1px solid " + (slot === s ? "var(--accent)" : "var(--border-strong)"),
      background: slot === s ? "var(--accent)" : "#fff",
      color: slot === s ? "#fff" : "var(--navy-900)",
      cursor: "pointer"
    }
  }, s)))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid var(--border)",
      margin: "20px 0 16px"
    }
  }), /*#__PURE__*/React.createElement(Button, {
    full: true,
    disabled: !day || !slot,
    onClick: () => setDone(true),
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "calendar-check",
      size: 18
    })
  }, day && slot ? `Confirmar · Abril ${day}, ${slot}` : "Selecciona día y horario"), /*#__PURE__*/React.createElement("p", {
    style: {
      textAlign: "center",
      fontSize: "var(--fs-xs)",
      color: "var(--text-muted)",
      margin: "12px 0 0"
    }
  }, "Reservaci\xF3n segura \xB7 SSL \xB7 Respuesta en < 5 min")))));
}
window.Booking = Booking;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/medical-website/Booking.jsx", error: String((e && e.message) || e) }); }

// ui_kits/medical-website/Footer.jsx
try { (() => {
/* Footer */
function Footer() {
  const nav = [["Sobre mí", "sobre-mi"], ["Enfoque", "enfoque"], ["Testimonios", "testimonios"], ["Servicios", "servicios"], ["Consultorios", "consultorios"], ["Agenda cita", "agenda"]];
  const go = id => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({
      top: el.offsetTop - 70,
      behavior: "smooth"
    });
  };
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: "var(--navy-900)",
      color: "var(--text-on-dark-dim)",
      padding: "56px var(--gutter) 30px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container)",
      margin: "0 auto",
      display: "grid",
      gridTemplateColumns: "1.4fr 1fr 1fr 1fr",
      gap: "36px"
    },
    className: "footer-grid"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/img/logo-drcarlos.png",
    alt: "Logo",
    style: {
      height: "48px",
      marginBottom: "16px"
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--fs-sm)",
      lineHeight: 1.6,
      maxWidth: "34ch",
      margin: "0 0 12px"
    }
  }, "Ur\xF3logo especialista en oncolog\xEDa urol\xF3gica, androlog\xEDa y cirug\xEDa m\xEDnimamente invasiva en la Ciudad de M\xE9xico."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--fs-xs)",
      margin: 0
    }
  }, "C\xE9d. Prof. 11975939 \xB7 Esp. 8894579")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#fff",
      fontWeight: 600,
      fontSize: "var(--fs-sm)",
      marginBottom: "14px"
    }
  }, "Navegaci\xF3n"), nav.map(([l, id]) => /*#__PURE__*/React.createElement("a", {
    key: id,
    href: "#" + id,
    onClick: e => {
      e.preventDefault();
      go(id);
    },
    style: {
      display: "block",
      color: "var(--text-on-dark-dim)",
      fontSize: "var(--fs-sm)",
      textDecoration: "none",
      padding: "4px 0"
    }
  }, l))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#fff",
      fontWeight: 600,
      fontSize: "var(--fs-sm)",
      marginBottom: "14px"
    }
  }, "Contacto"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--fs-sm)",
      margin: "0 0 8px"
    }
  }, "+52 55 9962 8178"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--fs-sm)",
      margin: "0 0 8px"
    }
  }, "camposgca8@gmail.com"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--fs-sm)",
      margin: 0
    }
  }, "@drcampos.urologo")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#fff",
      fontWeight: 600,
      fontSize: "var(--fs-sm)",
      marginBottom: "14px"
    }
  }, "Ubicaciones"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--fs-sm)",
      margin: "0 0 10px"
    }
  }, /*#__PURE__*/React.createElement("strong", {
    style: {
      color: "#fff"
    }
  }, "Pedregal"), /*#__PURE__*/React.createElement("br", null), "Av. San Jer\xF3nimo 496"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--fs-sm)",
      margin: 0
    }
  }, /*#__PURE__*/React.createElement("strong", {
    style: {
      color: "#fff"
    }
  }, "M\xE9dica Sur"), /*#__PURE__*/React.createElement("br", null), "Puente de Piedra 150, T1 Cons. 404"))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container)",
      margin: "32px auto 0",
      paddingTop: "20px",
      borderTop: "1px solid var(--border-on-dark)",
      display: "flex",
      justifyContent: "space-between",
      fontSize: "var(--fs-xs)"
    },
    className: "footer-base"
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Dr. Carlos Campos \xB7 Consulta segura"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "7px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: "7px",
      height: "7px",
      borderRadius: "50%",
      background: "var(--green-600)"
    }
  }), " Sistema operativo \xB7 Agenda disponible")));
}
window.Footer = Footer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/medical-website/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/medical-website/Header.jsx
try { (() => {
/* Header — sticky nav with logo, links, Agendar cita CTA */
function Header({
  onBook
}) {
  const {
    Button
  } = window.MasPacientesDesignSystem_727152;
  const links = [["Sobre mí", "sobre-mi"], ["Procedimientos", "servicios"], ["Enfoque", "enfoque"], ["Testimonios", "testimonios"], ["Consultorios", "consultorios"]];
  const go = id => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({
      top: el.offsetTop - 70,
      behavior: "smooth"
    });
  };
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: "sticky",
      top: 0,
      zIndex: 40,
      background: "rgba(247,248,247,0.82)",
      backdropFilter: "var(--blur-glass)",
      borderBottom: "1px solid var(--border)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container)",
      margin: "0 auto",
      padding: "12px var(--gutter)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "24px"
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#top",
    onClick: e => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    },
    style: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      textDecoration: "none"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/img/logo-drcarlos.png",
    alt: "Logo",
    style: {
      height: "40px",
      width: "auto"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: "18px",
      color: "var(--navy-900)",
      letterSpacing: "-.01em"
    }
  }, "Dr. Carlos Campos")), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "28px"
    },
    className: "kit-nav"
  }, links.map(([label, id]) => /*#__PURE__*/React.createElement("a", {
    key: id,
    href: "#" + id,
    onClick: e => {
      e.preventDefault();
      go(id);
    },
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--fs-sm)",
      fontWeight: 500,
      color: "var(--text-secondary)",
      textDecoration: "none"
    },
    onMouseEnter: e => e.currentTarget.style.color = "var(--text-accent)",
    onMouseLeave: e => e.currentTarget.style.color = "var(--text-secondary)"
  }, label))), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    onClick: onBook
  }, "Agendar cita")));
}
window.Header = Header;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/medical-website/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/medical-website/Hero.jsx
try { (() => {
/* Hero — navy editorial hero with portrait + floating social proof */
function Hero({
  onBook
}) {
  const {
    Button,
    SectionLabel,
    Stars
  } = window.MasPacientesDesignSystem_727152;
  return /*#__PURE__*/React.createElement("section", {
    id: "top",
    style: {
      background: "var(--navy-800)",
      color: "#fff",
      position: "relative",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: "-160px",
      right: "-120px",
      width: "520px",
      height: "520px",
      background: "radial-gradient(circle, rgba(95,183,206,0.22), transparent 65%)",
      pointerEvents: "none"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container)",
      margin: "0 auto",
      padding: "clamp(3rem,2rem+4vw,5.5rem) var(--gutter) clamp(3rem,2rem+4vw,5rem)",
      display: "grid",
      gridTemplateColumns: "1.05fr 0.95fr",
      gap: "clamp(2rem,1rem+4vw,4.5rem)",
      alignItems: "center",
      position: "relative"
    },
    className: "hero-grid"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionLabel, {
    tone: "onDark",
    rule: false,
    style: {
      marginBottom: "20px"
    }
  }, "Urolog\xEDa \xB7 Oncolog\xEDa \xB7 Androlog\xEDa"), /*#__PURE__*/React.createElement("h1", {
    className: "mp-display",
    style: {
      color: "#fff",
      margin: "0 0 18px",
      maxWidth: "12ch"
    }
  }, "Ur\xF3logo especialista en CDMX"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--fs-lead)",
      lineHeight: 1.6,
      color: "var(--text-on-dark)",
      maxWidth: "46ch",
      margin: "0 0 30px"
    }
  }, "Dr. Carlos Arturo Campos Gonz\xE1lez. Enfoque \xE9tico y cercano, especialista en oncolog\xEDa urol\xF3gica, androlog\xEDa y cirug\xEDa m\xEDnimamente invasiva."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "12px",
      marginBottom: "26px"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    onClick: onBook
  }, "Agenda tu consulta"), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    variant: "onDark",
    icon: /*#__PURE__*/React.createElement(WhatsApp, {
      size: 18
    }),
    as: "a",
    href: "https://wa.me/525599628178",
    target: "_blank"
  }, "WhatsApp")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--fs-xs)",
      color: "var(--text-on-dark-dim)",
      margin: 0
    }
  }, "C\xE9d. Prof. 11975939 \xB7 Esp. 8894579 \xB7 M\xE9dica Sur \xB7 Seguros mayores")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: "var(--radius-xl)",
      overflow: "hidden",
      boxShadow: "var(--shadow-lg)",
      aspectRatio: "4/5"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/img/dr-vertical.jpg",
    alt: "Dr. Carlos Campos",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: "-22px",
      bottom: "26px",
      background: "#fff",
      color: "var(--navy-900)",
      borderRadius: "var(--radius-lg)",
      padding: "16px 18px",
      boxShadow: "var(--shadow-lg)",
      width: "230px"
    },
    className: "proof-card"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      marginBottom: "6px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: "30px",
      lineHeight: 1
    }
  }, "5.0"), /*#__PURE__*/React.createElement(Stars, {
    value: 5,
    size: 15
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--fs-xs)",
      color: "var(--text-muted)",
      margin: "0 0 10px"
    }
  }, "Basado en +425 rese\xF1as verificadas"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "12px",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/img/google-white.png",
    alt: "Google",
    style: {
      height: "15px",
      filter: "invert(1) brightness(0.4)"
    }
  }), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/img/doctoralia-white.png",
    alt: "Doctoralia",
    style: {
      height: "14px",
      filter: "invert(1) brightness(0.4)"
    }
  }))))));
}
window.Hero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/medical-website/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/medical-website/Locations.jsx
try { (() => {
/* Locations — two consultorios */
function Locations() {
  const {
    SectionLabel,
    Tag,
    Button
  } = window.MasPacientesDesignSystem_727152;
  const offices = [["Consultorio principal", "Consultorio Pedregal", "Av. San Jerónimo 496, Jardines del Pedregal, Álvaro Obregón", "+52 55 9962 8178"], ["Hospital · Tercer nivel", "Médica Sur", "Puente de Piedra 150, Torre 1, Cons. 404, Tlalpan", "+52 55 9962 8178"]];
  return /*#__PURE__*/React.createElement("section", {
    id: "consultorios",
    style: {
      background: "var(--bg-section)",
      padding: "var(--section-pad-y) var(--gutter)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container)",
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "640px",
      marginBottom: "var(--section-gap)"
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, {
    style: {
      marginBottom: "18px"
    }
  }, "Consultorios"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: "var(--fs-h1)",
      fontWeight: 600,
      letterSpacing: "-.01em",
      margin: "0 0 14px"
    }
  }, "Dos direcciones. Ciudad de M\xE9xico."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--fs-lead)",
      color: "var(--text-secondary)",
      margin: 0
    }
  }, "Disponible para consulta y cirug\xEDa en M\xE9dica Sur, Tlalpan.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "20px"
    },
    className: "loc-grid"
  }, offices.map(([kicker, name, addr, tel], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      background: "#fff",
      border: "var(--border-card)",
      borderRadius: "var(--radius-lg)",
      overflow: "hidden",
      boxShadow: "var(--shadow-sm)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: "150px",
      background: "var(--mist)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/img/consultorio-horizontal.jpg",
    alt: "",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      opacity: 0.92
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      right: "12px",
      top: "12px"
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    tone: "solid"
  }, name))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "22px 24px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-label)",
      fontSize: "11px",
      fontWeight: 600,
      letterSpacing: ".12em",
      textTransform: "uppercase",
      color: "var(--text-accent)"
    }
  }, kicker), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: "var(--fs-h3)",
      fontWeight: 600,
      margin: "8px 0 10px"
    }
  }, name), /*#__PURE__*/React.createElement("p", {
    style: {
      display: "flex",
      gap: "8px",
      alignItems: "flex-start",
      fontSize: "var(--fs-sm)",
      color: "var(--text-secondary)",
      margin: "0 0 8px"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "map-pin",
    size: 16,
    color: "var(--text-accent)"
  }), " ", addr), /*#__PURE__*/React.createElement("p", {
    style: {
      display: "flex",
      gap: "8px",
      alignItems: "center",
      fontFamily: "var(--font-mono)",
      fontSize: "var(--fs-sm)",
      color: "var(--text-secondary)",
      margin: "0 0 16px"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "phone",
    size: 15,
    color: "var(--text-accent)"
  }), " ", tel), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "10px"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "secondary",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "map",
      size: 15
    })
  }, "Ver en Maps"), /*#__PURE__*/React.createElement(Button, {
    size: "sm"
  }, "Agendar aqu\xED"))))))));
}
window.Locations = Locations;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/medical-website/Locations.jsx", error: String((e && e.message) || e) }); }

// ui_kits/medical-website/Services.jsx
try { (() => {
/* Services — grid of procedure cards */
function Services() {
  const {
    ServiceCard,
    SectionLabel
  } = window.MasPacientesDesignSystem_727152;
  const items = [["Oncología", "Oncología Urológica", "Cáncer de próstata, riñón, vejiga y testículo. Diagnóstico integral y cirugía oncológica."], ["Robótica", "Prostatectomía Radical", "Cirugía oncológica por vía robótica o laparoscópica con preservación nerviosa."], ["HPB", "Hiperplasia Prostática Benigna", "Manejo integral del crecimiento prostático: médico, láser HoLEP o enucleación."], ["Láser Holmium", "HoLEP Láser de Próstata", "Enucleación con láser Holmium: precisión, menos sangrado y recuperación rápida."], ["Andrología", "Andrología", "Infertilidad masculina, baja testosterona y salud sexual del hombre."], ["Microcirugía", "Varicocele e Hidrocele", "Cirugía microquirúrgica para preservar fertilidad y aliviar molestia escrotal."], ["Ambulatorio", "Vasectomía sin Bisturí", "Procedimiento ambulatorio, sin cortes y con recuperación inmediata."], ["Diagnóstico", "Infecciones Urinarias", "Estudio de infecciones recurrentes, cultivos dirigidos y tratamiento a la medida."]];
  return /*#__PURE__*/React.createElement("section", {
    id: "servicios",
    style: {
      background: "var(--bg-page)",
      padding: "var(--section-pad-y) var(--gutter)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container)",
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "640px",
      marginBottom: "var(--section-gap)"
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, {
    style: {
      marginBottom: "18px"
    }
  }, "Servicios"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: "var(--fs-h1)",
      fontWeight: 600,
      letterSpacing: "-.01em",
      margin: "0 0 14px"
    }
  }, "Procedimientos de alta especialidad."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--fs-lead)",
      color: "var(--text-secondary)",
      margin: 0
    }
  }, "Cirug\xEDa m\xEDnimamente invasiva realizada en hospitales de tercer nivel: M\xE9dica Sur.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "16px"
    },
    className: "svc-grid"
  }, items.map(([tag, title, desc], i) => /*#__PURE__*/React.createElement(ServiceCard, {
    key: i,
    tag: tag,
    title: title,
    description: desc,
    index: String(i + 1).padStart(2, "0") + " / " + String(items.length).padStart(2, "0")
  })))));
}
window.Services = Services;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/medical-website/Services.jsx", error: String((e && e.message) || e) }); }

// ui_kits/medical-website/Testimonials.jsx
try { (() => {
/* Testimonials — two media testimonials + review cards */
function Testimonials() {
  const {
    SectionLabel,
    ReviewCard
  } = window.MasPacientesDesignSystem_727152;
  const media = [["../../assets/img/testimonial-1.jpg", "Andrología", "Testimonio 01"], ["../../assets/img/testimonial-2.jpg", "Oncología urológica", "Testimonio 02"]];
  return /*#__PURE__*/React.createElement("section", {
    id: "testimonios",
    style: {
      background: "var(--bg-page)",
      padding: "var(--section-pad-y) var(--gutter)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container)",
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "640px",
      marginBottom: "var(--section-gap)"
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, {
    style: {
      marginBottom: "18px"
    }
  }, "Voces reales"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: "var(--fs-h1)",
      letterSpacing: "-.02em",
      margin: "0 0 14px"
    }
  }, "Historias de pacientes que confiaron."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--fs-lead)",
      color: "var(--text-secondary)",
      margin: 0
    }
  }, "Testimonios en primera persona. Basado en +425 rese\xF1as verificadas con promedio de 5.0.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "20px"
    },
    className: "test-grid"
  }, media.map(([src, tag, label], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      position: "relative",
      borderRadius: "var(--radius-lg)",
      overflow: "hidden",
      aspectRatio: "16/10"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: "",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "var(--scrim-ink)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: "20px",
      top: "18px",
      display: "flex",
      gap: "8px",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-label)",
      fontSize: "11px",
      fontWeight: 600,
      letterSpacing: ".12em",
      textTransform: "uppercase",
      color: "var(--cyan-300)"
    }
  }, tag), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "11px",
      color: "rgba(255,255,255,0.75)"
    }
  }, "\xB7 ", label)), /*#__PURE__*/React.createElement("button", {
    "aria-label": "Reproducir",
    style: {
      position: "absolute",
      left: "20px",
      bottom: "20px",
      width: "52px",
      height: "52px",
      borderRadius: "var(--radius-pill)",
      background: "rgba(255,255,255,0.92)",
      border: "none",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "play",
    size: 22,
    color: "var(--navy-900)"
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "20px",
      marginTop: "20px"
    },
    className: "test-grid"
  }, /*#__PURE__*/React.createElement(ReviewCard, {
    quote: "Por primera vez un m\xE9dico se tom\xF3 el tiempo de explicarme todo con claridad.",
    author: "Paciente verificado",
    meta: "Androlog\xEDa",
    source: "Google"
  }), /*#__PURE__*/React.createElement(ReviewCard, {
    quote: "El trato humano y el seguimiento despu\xE9s de la consulta hicieron toda la diferencia.",
    author: "Paciente verificado",
    meta: "Oncolog\xEDa urol\xF3gica",
    source: "Doctoralia"
  }))));
}
window.Testimonials = Testimonials;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/medical-website/Testimonials.jsx", error: String((e && e.message) || e) }); }

// ui_kits/medical-website/kit-lib.jsx
try { (() => {
/* Mas Pacientes UI kit · shared helpers
   Icon = thin wrapper over Lucide (loaded from CDN in index.html).
   Documented icon set for the brand: Lucide (1.75 stroke). */
const {
  useEffect,
  useRef
} = React;
function Icon({
  name,
  size = 20,
  color = "currentColor",
  strokeWidth = 1.75,
  style = {}
}) {
  const ref = useRef(null);
  useEffect(() => {
    if (window.lucide && ref.current) {
      ref.current.innerHTML = "";
      const i = document.createElement("i");
      i.setAttribute("data-lucide", name);
      ref.current.appendChild(i);
      window.lucide.createIcons({
        attrs: {
          width: size,
          height: size,
          stroke: color,
          "stroke-width": strokeWidth
        },
        nameAttr: "data-lucide"
      });
    }
  }, [name, size, color, strokeWidth]);
  return /*#__PURE__*/React.createElement("span", {
    ref: ref,
    style: {
      display: "inline-flex",
      lineHeight: 0,
      ...style
    }
  });
}

/* WhatsApp brand glyph (not in Lucide) */
function WhatsApp({
  size = 20,
  color = "currentColor"
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: color,
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.13c-.24.68-1.42 1.32-1.95 1.36-.5.05-1.13.21-3.66-.79-3.07-1.21-5.04-4.34-5.19-4.54-.15-.2-1.24-1.65-1.24-3.15 0-1.5.79-2.24 1.07-2.54.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.83 2.03.9 2.18.07.15.12.32.02.52-.1.2-.15.32-.29.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.02 1.12 1 2.07 1.31 2.36 1.46.3.15.47.13.64-.08.17-.2.74-.86.94-1.16.2-.3.39-.25.66-.15.27.1 1.71.81 2 .96.3.15.5.22.57.34.07.13.07.73-.17 1.41Z"
  }));
}
window.Icon = Icon;
window.WhatsApp = WhatsApp;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/medical-website/kit-lib.jsx", error: String((e && e.message) || e) }); }

__ds_ns.CredentialItem = __ds_scope.CredentialItem;

__ds_ns.ReviewCard = __ds_scope.ReviewCard;

__ds_ns.ServiceCard = __ds_scope.ServiceCard;

__ds_ns.StatBlock = __ds_scope.StatBlock;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.SectionLabel = __ds_scope.SectionLabel;

__ds_ns.Stars = __ds_scope.Stars;

__ds_ns.Tag = __ds_scope.Tag;

})();
