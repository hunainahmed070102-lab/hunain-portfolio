import { ArrowUpRight } from "lucide-react"
import { Button } from "./ui"

const quickLinks = [
  { id: "hero", label: "Home" },
  { id: "intro", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Projects" },
  { id: "interests", label: "Interests" },
  { id: "connect", label: "Contact" },
]

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/hunain-ahmed-4546713ab/" },
  { label: "GitHub", href: "https://github.com/hunainahmed070102-lab" },
  { label: "Instagram", href: "https://www.instagram.com/hu.nain_ahmed/" },
  { label: "WhatsApp", href: "https://wa.me/923129660714" },
]

export default function Footer({ onNavClick }) {
  const handleScrollToTop = () => {
    if (onNavClick) onNavClick("hero")
    else window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleLinkClick = (id) => {
    if (onNavClick) {
      onNavClick(id)
    } else if (id === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <footer
      id="footer"
      className="footer-glossy-bg relative overflow-hidden text-white"
    >
      {/* Glossy top highlight line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"
      />

      {/* Ambient top-left glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20"
        style={{ background: "#ffcc33" }}
      />

      <div className="site-container relative z-10 pt-14 sm:pt-20 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-8 sm:pb-10 border-b border-white/20">
          {/* Brand */}
          <div className="lg:col-span-5 space-y-5">
            <button
              type="button"
              onClick={handleScrollToTop}
              className="group inline-flex items-center gap-3 sm:gap-3.5 text-left"
              aria-label="Hunain — back to top"
            >
              <span
                className="relative block overflow-hidden h-[26px] sm:h-[34px] lg:h-[44px] flex-shrink-0"
                style={{ aspectRatio: "42 / 34" }}
              >
                <img
                  src="/logo/logo-white-solid-192.webp"
                  srcSet="/logo/logo-white-solid-192.webp 1x, /logo/logo-white-solid-512.webp 2.5x"
                  alt="Hunain Ahmed logo"
                  width={192}
                  height={192}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="absolute select-none"
                  style={{
                    width: "128%",
                    height: "182.86%",
                    maxWidth: "none",
                    left: "-14%",
                    top: "-41.43%",
                  }}
                />
              </span>

              <span
                className="text-white lowercase leading-none transition-opacity duration-300 group-hover:opacity-90"
                style={{
                  fontFamily: "var(--font-name)",
                  fontWeight: 800,
                  fontSize: "clamp(2.2rem, 3.6vw, 3.5rem)",
                  letterSpacing: "-0.02em",
                }}
              >
                hunain
              </span>
            </button>

            <p
              className="text-sm sm:text-base text-white/90 leading-relaxed max-w-md"
              style={{ fontFamily: "var(--font-sans)", fontWeight: 400 }}
            >
              MERN Stack Developer &amp; UI Designer based in Kotli, AJK. Building
              fast, clean web applications.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h2
              className="text-xs uppercase tracking-[0.2em] text-white/80"
              style={{ fontFamily: "var(--font-mono)", fontWeight: 500 }}
            >
              Quick Links
            </h2>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(link.id)}
                    className="text-sm text-white/90 hover:text-white transition-colors duration-200"
                    style={{ fontFamily: "var(--font-sans)", fontWeight: 500 }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Stay Connected */}
          <div className="lg:col-span-2 space-y-4">
            <h2
              className="text-xs uppercase tracking-[0.2em] text-white/80"
              style={{ fontFamily: "var(--font-mono)", fontWeight: 500 }}
            >
              Stay Connected
            </h2>
            <ul className="space-y-2.5">
              {socialLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm text-white/90 hover:text-white transition-colors duration-200"
                    style={{ fontFamily: "var(--font-sans)", fontWeight: 500 }}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-white/80 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Start a Conversation */}
          <div className="lg:col-span-3 space-y-4">
            <h2
              className="text-xs uppercase tracking-[0.2em] text-white/80"
              style={{ fontFamily: "var(--font-mono)", fontWeight: 500 }}
            >
              Start a Conversation
            </h2>
            <p
              className="text-sm text-white/90 leading-relaxed"
              style={{ fontFamily: "var(--font-sans)", fontWeight: 400 }}
            >
              Have a project in mind or just want to say hello? Reach out
              anytime.
            </p>
            <Button
              as="a"
              variant="glass"
              href="mailto:hunainahmed070102@gmail.com"
            >
              hunainahmed070102@gmail.com
            </Button>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-5 text-center">
          <p
            className="text-sm text-white/90"
            style={{ fontFamily: "var(--font-sans)", fontWeight: 400 }}
          >
            © 2026 Hunain Ahmed. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
