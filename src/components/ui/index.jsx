/**
 * Shared Portfolio UI Primitives
 * Built on CSS design tokens in src/index.css and Framer Motion presets in src/lib/motion.js.
 */
import { motion } from "framer-motion"
import { headingReveal, SPRING_JELLY, VIEWPORT } from "../../lib/motion"

export function Container({ children, className = "" }) {
  return <div className={`ef-container ${className}`}>{children}</div>
}

export function SectionWrapper({ id, children, className = "", sectionRef, style }) {
  return (
    <section ref={sectionRef} id={id} className={`ef-section ${className}`} style={style}>
      <Container>{children}</Container>
    </section>
  )
}

export function SectionHeader({
  title,
  accent,
  subtitle,
  align = "center",
}) {
  const isCenter = align !== "left"

  return (
    <motion.header
      variants={headingReveal}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      className={`flex flex-col ${
        isCenter ? "items-center text-center mx-auto" : "items-start text-left"
      }`}
      style={{
        paddingBottom: "var(--space-4)",
        marginBottom: "var(--space-6)",
      }}
    >
      <h2
        style={{
          fontFamily: "var(--font-name)",
          fontSize: "var(--fs-section-heading)",
          fontWeight: 800,
          lineHeight: 0.95,
          letterSpacing: "-0.02em",
          color: "var(--color-text)",
          margin: 0,
        }}
      >
        <span style={{ color: "var(--color-heading-silver)" }}>{title}</span>
        {accent && (
          <>
            {" "}
            <span style={{ color: "var(--color-heading-accent)" }}>{accent}</span>
          </>
        )}
      </h2>

      {subtitle && (
        <p
          style={{
            marginTop: "var(--space-4)",
            fontFamily: "var(--font-sans)",
            fontSize: "var(--fs-body-lg)",
            fontWeight: 400,
            lineHeight: "var(--lh-body)",
            color: "var(--color-text-muted)",
            maxWidth: "var(--measure-subtitle)",
          }}
        >
          {subtitle}
        </p>
      )}
    </motion.header>
  )
}

export function Card({ children, className = "", hover = false, onClick, ...rest }) {
  return (
    <div
      onClick={onClick}
      className={`ef-card ${hover ? "ef-card--interactive" : ""} ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}

const BUTTON_VARIANT_CLASS = {
  primary: "ef-btn--primary",
  secondary: "ef-btn--secondary",
  glass: "ef-btn--glass",
}

export function Button({
  children,
  variant = "secondary",
  compact = false,
  as = "button",
  className = "",
  ...props
}) {
  const Component = as === "a" ? motion.a : motion.button
  const cursorAttr = variant === "glass" ? "dark-on-hover" : undefined
  const variantClass = BUTTON_VARIANT_CLASS[variant] || BUTTON_VARIANT_CLASS.secondary

  return (
    <Component
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={SPRING_JELLY}
      data-cursor={cursorAttr}
      className={`ef-btn ${variantClass} ${compact ? "ef-btn--compact" : ""} ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}

export function TechPill({ children, className = "", as = "span", ...rest }) {
  const El = as
  return (
    <El className={`ef-tech-pill ${className}`} {...rest}>
      {children}
    </El>
  )
}
