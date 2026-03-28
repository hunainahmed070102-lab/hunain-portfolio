"use client"

import { useEffect, useRef, forwardRef } from "react"

const HeroSection = forwardRef<HTMLDivElement>((_, ref) => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)

  // Initial setup and autoplay
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // Keep video muted always
    video.muted = true
    video.currentTime = 0

    // Try to autoplay
    const playPromise = video.play()
    if (playPromise !== undefined) {
      playPromise.catch((error) => {
        console.log("Autoplay prevented:", error)
        // Fallback: play on first user interaction
        const playOnInteraction = () => {
          video.play()
          document.removeEventListener("click", playOnInteraction)
          document.removeEventListener("touchstart", playOnInteraction)
        }
        document.addEventListener("click", playOnInteraction)
        document.addEventListener("touchstart", playOnInteraction)
      })
    }
  }, [])

  // Control play/pause based on section visibility
  useEffect(() => {
    const video = videoRef.current
    const section = sectionRef.current

    if (!video || !section) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // User is viewing hero section - play video
            video.play().catch((error) => {
              console.log("Play failed:", error)
            })
          } else {
            // User scrolled away - pause video
            video.pause()
          }
        })
      },
      { threshold: 0.3 } // Trigger when 30% of section is visible
    )

    observer.observe(section)

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-screen h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Video Background - Absolute positioning, stays in background */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/placeholder.jpg"
        onCanPlay={() => {
          if (videoRef.current && videoRef.current.paused) {
            videoRef.current.play().catch(() => {
              console.log("Video play on canplay failed")
            })
          }
        }}
        className="absolute inset-0 w-full h-full object-cover z-0 bg-black"
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay - Absolute positioning, z-1 */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/60 z-[1]" />

      {/* Content Container - Relative positioning, z-10 */}
      <div className="relative z-10 w-full h-full flex items-center justify-center pt-20">
        {/* Inner Content Wrapper - Centered, responsive max-width */}
        <div className="w-full max-w-4xl px-4 sm:px-6 lg:px-8 space-y-2 sm:space-y-3 text-center flex flex-col items-center justify-center">
          {/* Greeting - Fully visible, not cut off */}
          <div className="space-y-0">
            <span className="text-base sm:text-xl md:text-2xl font-light tracking-wide text-white/80 block">
              Hello, I'm
            </span>
          </div>

          {/* Main Name - Large, centered, with drop shadow for depth */}
          <div className="space-y-3 sm:space-y-4 w-full">
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-light tracking-tight leading-tight text-white drop-shadow-lg whitespace-nowrap">
              Hunain Ahmed
            </h1>

            {/* Divider with Role - Centered with gradient lines */}
            <div className="flex items-center justify-center gap-2 sm:gap-3 md:gap-4 pt-2">
              <div className="h-px w-6 sm:w-8 md:w-12 bg-gradient-to-r from-transparent to-white/40"></div>
              <p className="text-sm sm:text-lg md:text-xl lg:text-2xl font-light text-white/90 tracking-wide">
                MERN Stack Developer
              </p>
              <div className="h-px w-6 sm:w-8 md:w-12 bg-gradient-to-l from-transparent to-white/40"></div>
            </div>
          </div>

          {/* Description - Centered with max-width constraint */}
          <div className="pt-3 sm:pt-4 space-y-3 w-full">
            <p className="text-xs sm:text-sm md:text-base lg:text-lg text-white/75 leading-relaxed font-light mx-auto max-w-2xl">
              I build high-performance web applications and real-world projects with clean, maintainable code.
            </p>
          </div>

          {/* CTA Buttons - Centered, responsive layout */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-8 sm:pt-10 justify-center items-center w-full">
            <button
              onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}
              className="group px-6 sm:px-8 py-2.5 sm:py-3 bg-white text-black rounded-lg font-light hover:bg-white/90 transition-all duration-300 text-xs sm:text-sm md:text-base lg:text-lg shadow-lg hover:shadow-xl hover:scale-105 w-full sm:w-auto"
            >
              See My Work
            </button>
            <button
              onClick={() => document.getElementById("connect")?.scrollIntoView({ behavior: "smooth" })}
              className="group px-6 sm:px-8 py-2.5 sm:py-3 border border-white/40 text-white rounded-lg font-light hover:bg-white/10 hover:border-white/60 transition-all duration-300 text-xs sm:text-sm md:text-base lg:text-lg backdrop-blur-sm hover:scale-105 w-full sm:w-auto"
            >
              Contact Me
            </button>
          </div>
        </div>
      </div>
    </section>
  )
})

HeroSection.displayName = "HeroSection"

export default HeroSection
