import { useState, useEffect } from "react"
import { Button } from "./ui"

const sections = [
  { id: "hero", label: "Home" },
  { id: "intro", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Projects" },
  { id: "interests", label: "Interests" },
  { id: "connect", label: "Contact" },
]

function ResumeButton({ compact = false }) {
  return (
    <Button
      as="a"
      variant="glass"
      compact={compact}
      href={encodeURI("/resume updated.pdf")}
      download="Hunain_Ahmed_Resume.pdf"
    >
      Get Resume
    </Button>
  )
}

export default function Navbar({ activeSection, onNavClick }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const isHero = activeSection === "hero"

  useEffect(() => {
    if (!mobileOpen) return
    const close = () => setMobileOpen(false)
    const onKey = (e) => e.key === "Escape" && close()
    const mq = window.matchMedia("(min-width: 1024px)")
    mq.addEventListener("change", close)
    window.addEventListener("keydown", onKey)
    return () => {
      mq.removeEventListener("change", close)
      window.removeEventListener("keydown", onKey)
    }
  }, [mobileOpen])

  const handleClick = (id) => {
    onNavClick(id)
    setMobileOpen(false)
  }

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed top-0 left-0 right-0 z-[100] w-full pt-4 sm:pt-6 pointer-events-none"
    >
      {/* Desktop — corner logo & Resume hide smoothly outside Hero; center glass pill stays identical */}
      <div className="site-container hidden lg:grid grid-cols-[1fr_auto_1fr] items-center gap-6">
        <button
          type="button"
          onClick={() => handleClick("hero")}
          tabIndex={isHero ? 0 : -1}
          aria-hidden={!isHero}
          className={`justify-self-start flex items-center flex-shrink-0 p-1 -ml-1 rounded-lg transition-all duration-300 ease-out ${
            isHero
              ? "opacity-100 translate-x-0 pointer-events-auto hover:opacity-80"
              : "opacity-0 -translate-x-2 pointer-events-none"
          }`}
          aria-label="Hunain Ahmed — scroll to hero"
          title="Back to top"
        >
          <span
            className="relative block overflow-hidden h-[34px]"
            style={{ aspectRatio: "42 / 34" }}
          >
            <img
              src="/logo/logo-white-solid-192.webp"
              srcSet="/logo/logo-white-solid-192.webp 1x, /logo/logo-white-solid-512.webp 2.5x"
              alt="Hunain Ahmed logo"
              width={192}
              height={192}
              fetchPriority="high"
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
        </button>

        {/* Consistent glassmorphic transparent pill across all sections */}
        <div className="pointer-events-auto flex items-center gap-0.5 rounded-full px-2 py-1.5 bg-white/10 backdrop-blur-md border border-white/25 shadow-[0_4px_24px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.06] transition-colors duration-300">
          {sections.map((s) => {
            const isActive = activeSection === s.id
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => handleClick(s.id)}
                data-cursor={isActive ? "dark" : undefined}
                aria-current={isActive ? "page" : undefined}
                className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ease-out whitespace-nowrap ${
                  isActive
                    ? "bg-white text-[var(--color-text)] shadow-sm"
                    : isHero
                      ? "text-white/80 hover:text-white"
                      : "text-neutral-700 hover:text-neutral-950"
                }`}
                style={{ fontWeight: isActive ? 600 : 500 }}
              >
                {s.label}
              </button>
            )
          })}
        </div>

        <div
          aria-hidden={!isHero}
          className={`justify-self-end transition-all duration-300 ease-out ${
            isHero
              ? "opacity-100 translate-x-0 pointer-events-auto"
              : "opacity-0 translate-x-2 pointer-events-none"
          }`}
        >
          <ResumeButton />
        </div>
      </div>

      {/* Mobile / tablet */}
      <div className="site-container lg:hidden flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => handleClick("hero")}
          tabIndex={isHero ? 0 : -1}
          aria-hidden={!isHero}
          className={`flex items-center flex-shrink-0 p-1 -ml-1 rounded-lg transition-all duration-300 ease-out ${
            isHero
              ? "opacity-100 translate-x-0 pointer-events-auto hover:opacity-80"
              : "opacity-0 -translate-x-2 pointer-events-none"
          }`}
          aria-label="Hunain Ahmed — scroll to hero"
          title="Back to top"
        >
          <span
            className="relative block overflow-hidden h-[30px]"
            style={{ aspectRatio: "42 / 34" }}
          >
            <img
              src="/logo/logo-white-solid-192.webp"
              srcSet="/logo/logo-white-solid-192.webp 1x, /logo/logo-white-solid-512.webp 2.5x"
              alt="Hunain Ahmed logo"
              width={192}
              height={192}
              fetchPriority="high"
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
        </button>

        <div className="flex items-center gap-2.5">
          <div
            aria-hidden={!isHero}
            className={`transition-all duration-300 ease-out ${
              isHero
                ? "opacity-100 translate-x-0 pointer-events-auto"
                : "opacity-0 translate-x-2 pointer-events-none"
            }`}
          >
            <ResumeButton compact />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className={`pointer-events-auto p-2.5 rounded-full border backdrop-blur-md bg-white/10 border-white/25 ring-1 ring-black/[0.06] transition-colors duration-300 ${
              isHero
                ? "text-white hover:bg-white/20"
                : "text-neutral-900 hover:bg-black/5"
            }`}
          >
            {mobileOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown — aligned to site-container horizontal margins */}
      {mobileOpen && (
        <div className="site-container lg:hidden mt-3">
          <div
            className={`pointer-events-auto backdrop-blur-md border rounded-[var(--radius-md)] p-2.5 space-y-0.5 shadow-xl ring-1 ring-black/[0.06] ${
              isHero
                ? "bg-white/15 border-white/25"
                : "bg-white/90 border-neutral-900/10"
            }`}
          >
            {sections.map((s) => {
              const isActive = activeSection === s.id
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleClick(s.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all duration-200 ${
                    isActive
                      ? "bg-white text-[var(--color-text)] shadow-sm"
                      : isHero
                        ? "text-white/85 hover:text-white hover:bg-white/10"
                        : "text-neutral-700 hover:text-neutral-950 hover:bg-neutral-900/5"
                  }`}
                  style={{ fontWeight: isActive ? 600 : 500 }}
                >
                  {s.label}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </nav>
  )
}
