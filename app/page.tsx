"use client"

import { useEffect, useRef, useState } from "react"
import Navbar from "@/components/Navbar"
import HeroSection from "@/components/HeroSection"
import AboutSection from "@/components/AboutSection"
import WorkSection from "@/components/WorkSection"
import SkillsSection from "@/components/SkillsSection"
import ContactSection from "@/components/ContactSection"
import Footer from "@/components/Footer"
import CustomCursor from "@/components/CustomCursor"

export default function Home() {
  const [isDark, setIsDark] = useState(true)
  const [activeSection, setActiveSection] = useState("hero")
  const heroRef = useRef<HTMLDivElement>(null)
  const sectionsRef = useRef<(HTMLElement | null)[]>([])
  
  const setSectionRef = (index: number) => (el: HTMLElement | null) => {
    sectionsRef.current[index] = el
  }

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark)
  }, [isDark])

  useEffect(() => {
    const handleIntersection = (entries: IntersectionObserverEntry[]): void => {
      // Find which section is most visible in the viewport
      let mostVisibleEntry: IntersectionObserverEntry | null = null
      let maxVisibility = 0

      for (const entry of entries) {
        // Only consider entries that are intersecting
        if (entry.isIntersecting) {
          // Get the bounding rect to check position
          const rect = entry.boundingClientRect
          
          // Calculate how much of the section is visible in viewport
          const visibleHeight = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0)
          const visibility = visibleHeight > 0 ? visibleHeight / rect.height : 0
          
          if (visibility > maxVisibility) {
            maxVisibility = visibility
            mostVisibleEntry = entry
          }
        }
      }

      if (mostVisibleEntry) {
        const target = mostVisibleEntry.target as HTMLElement
        const section = target.querySelector("section, header") as HTMLElement | null
        
        if (section?.id) {
          setActiveSection(section.id)
          section.classList.add("animate-fade-in-up")
        } else if (target.id) {
          setActiveSection(target.id)
        }
      }
    }

    const observer = new IntersectionObserver(handleIntersection, {
      threshold: 0,
    })

    if (heroRef.current) {
      observer.observe(heroRef.current)
    }

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  const handleNavClick = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <div className="bg-background text-foreground relative cursor-none">
      <CustomCursor />
      <Navbar activeSection={activeSection} onNavClick={handleNavClick} />

      <HeroSection ref={heroRef} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={setSectionRef(1)}>
          <AboutSection />
        </div>

        <div ref={setSectionRef(2)}>
          <SkillsSection />
        </div>

        <div ref={setSectionRef(3)}>
          <WorkSection />
        </div>

        <div ref={setSectionRef(4)}>
          <ContactSection />
        </div>

        <Footer />
      </main>

      <div className="fixed bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none"></div>
    </div>
  )
}
