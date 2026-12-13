import { useEffect, useState } from "react"
import Navbar from "./components/Navbar"
import HeroSection from "./components/HeroSection"
import AboutSection from "./components/AboutSection"
import SkillsSection from "./components/SkillsSection"
import WorkSectionNew from "./components/WorkSectionNew"
import InterestsSection from "./components/InterestsSection"
import ContactSection from "./components/ContactSection"
import Footer from "./components/Footer"
import CustomCursor from "./components/CustomCursor"

const SECTION_IDS = ["intro", "skills", "work", "interests", "connect"]

export default function App() {
  const [activeSection, setActiveSection] = useState("hero")

  /* Always start at Hero on fresh page reload unless navigating back to a hash */
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual"
    }
    if (!window.location.hash) {
      window.scrollTo(0, 0)
    }
  }, [])

  /* Enforce light theme */
  useEffect(() => {
    document.documentElement.classList.remove("dark")
    document.documentElement.style.colorScheme = "light"
  }, [])

  /* Active section tracking without triggering unnecessary re-renders */
  useEffect(() => {
    const updateActive = () => {
      const scrollY = window.scrollY
      const winH = window.innerHeight
      const docH = document.documentElement.scrollHeight

      let next = "hero"

      if (scrollY + winH >= docH - 80) {
        next = "connect"
      } else {
        const heroEl = document.getElementById("hero")
        const pastHero = heroEl
          ? scrollY >= heroEl.offsetTop + heroEl.offsetHeight - winH * 0.4
          : scrollY > winH * 0.6

        if (pastHero) {
          const triggerLine = winH * 0.35
          next = "intro"
          for (const id of SECTION_IDS) {
            const el = document.getElementById(id)
            if (el && el.getBoundingClientRect().top <= triggerLine) {
              next = id
            }
          }
        }
      }

      setActiveSection((prev) => (prev === next ? prev : next))
    }

    updateActive()
    window.addEventListener("scroll", updateActive, { passive: true })
    window.addEventListener("resize", updateActive, { passive: true })
    return () => {
      window.removeEventListener("scroll", updateActive)
      window.removeEventListener("resize", updateActive)
    }
  }, [])

  /* Smooth section scroll */
  const handleNavClick = (sectionId) => {
    setActiveSection(sectionId)
    if (sectionId === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }
    const el = document.getElementById(sectionId)
    if (!el) return
    const offset = sectionId === "footer" ? 0 : 88
    const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset)
    window.scrollTo({ top, behavior: "smooth" })
  }

  return (
    <div className="ef-cursor-scope bg-[var(--color-bg)] text-[var(--color-text)] relative overflow-x-clip">
      <CustomCursor />
      <Navbar activeSection={activeSection} onNavClick={handleNavClick} />

      <HeroSection />

      <div className="portfolio-ambient-bg">
        <main>
          <AboutSection />
          <SkillsSection />
          <WorkSectionNew />
          <InterestsSection />
          <ContactSection />
        </main>

        <Footer onNavClick={handleNavClick} />
      </div>
    </div>
  )
}
