"use client"

import { useState } from "react"

interface NavbarProps {
  activeSection: string
  onNavClick: (sectionId: string) => void
}

export default function Navbar({ activeSection, onNavClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const sections = [
    { id: "hero", label: "Home" },
    { id: "intro", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "work", label: "Projects" },
    { id: "connect", label: "Contact" },
  ]

  const handleNavClick = (sectionId: string) => {
    onNavClick(sectionId)
    setMobileMenuOpen(false)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] w-full pt-4 px-4 sm:pt-6 cursor-none">
      <div className="w-full flex items-center justify-between">
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-1 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-2 py-2 hover:bg-white/10 hover:border-white/20 transition-all duration-300 mx-auto cursor-none">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => handleNavClick(section.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-none ${
                activeSection === section.id
                  ? "bg-white text-black"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {section.label}
            </button>
          ))}
        </div>

        {/* Mobile Menu Button - Right Side */}
        <div className="md:hidden ml-auto">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-white/10 border border-white/20 hover:bg-white/20 transition-all duration-300 cursor-none"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4 space-y-2 cursor-none">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => handleNavClick(section.id)}
              className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 cursor-none ${
                activeSection === section.id
                  ? "bg-white text-black"
                  : "text-white/70 hover:text-white hover:bg-white/10"
              }`}
            >
              {section.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}
