import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "./ui"
import { EASE_EDITORIAL } from "../lib/motion"

const heroContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.06,
    },
  },
}

const heroItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE_EDITORIAL },
  },
}

export default function HeroSection() {
  const videoRef = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const v = videoRef.current
    let done = false
    let settleTimer = null

    const markReady = () => {
      if (done) return
      done = true
      settleTimer = setTimeout(() => {
        document.body.style.backgroundColor = ""
        setReady(true)
      }, 80)
    }

    // Hard safety cap so loader never delays LCP on slow/offline connections
    const fallbackTimer = setTimeout(markReady, 950)

    const onFramePainted = () => {
      if (v && typeof v.requestVideoFrameCallback === "function") {
        v.requestVideoFrameCallback(() => markReady())
      } else {
        requestAnimationFrame(() => requestAnimationFrame(markReady))
      }
    }

    const tryPlay = () => {
      if (!v) return
      v.defaultMuted = true
      v.muted = true
      v.playsInline = true
      if (v.paused) {
        const playPromise = v.play()
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {
            // Autoplay blocked or interrupted — keep poster visible and reveal hero cleanly
            markReady()
          })
        }
      }
    }

    const handleReadyEvent = () => {
      tryPlay()
      onFramePainted()
    }

    const handleError = () => {
      // Video failed to load — fall back cleanly to poster + Hero content
      markReady()
    }

    if (v) {
      v.addEventListener("playing", onFramePainted, { once: true })
      v.addEventListener("loadeddata", handleReadyEvent)
      v.addEventListener("canplay", handleReadyEvent)
      v.addEventListener("error", handleError)

      tryPlay()

      if (v.readyState >= 3) {
        onFramePainted()
      }
    }

    return () => {
      clearTimeout(fallbackTimer)
      clearTimeout(settleTimer)
      if (v) {
        v.removeEventListener("playing", onFramePainted)
        v.removeEventListener("loadeddata", handleReadyEvent)
        v.removeEventListener("canplay", handleReadyEvent)
        v.removeEventListener("error", handleError)
      }
    }
  }, [])

  return (
    <section
      id="hero"
      className="relative w-full min-h-[100svh] lg:h-screen overflow-hidden flex items-center"
      style={{
        background:
          "linear-gradient(155deg, #2a0a02 0%, #140502 55%, #0a0301 100%)",
      }}
    >
      {/* Theme-matched preloader — stays up until the first real video frame paints */}
      <AnimatePresence>
        {!ready && (
          <motion.div
            key="hero-loader"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              transition: { duration: 0.45, ease: EASE_EDITORIAL },
            }}
            className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-6 px-6"
            style={{
              background:
                "radial-gradient(ellipse 65% 55% at 50% 42%, rgba(250, 96, 1, 0.24) 0%, rgba(216, 42, 0, 0.12) 45%, transparent 75%), linear-gradient(155deg, #240801 0%, #110401 60%, #090201 100%)",
            }}
            aria-label="Loading portfolio"
            role="status"
          >
            <span
              className="text-white lowercase leading-none select-none"
              style={{
                fontFamily: "var(--font-name)",
                fontSize: "clamp(2.5rem, 5vw, 3.6rem)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
              }}
            >
              hunain
            </span>

            <div className="hero-loader-track" aria-hidden="true">
              <div className="hero-loader-bar" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <video
        ref={videoRef}
        src="/hero.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/hero-poster.webp"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, transparent 35%, transparent 65%, rgba(0,0,0,0.40) 100%)",
        }}
      />

      <div className="relative z-10 w-full pt-28 pb-14 lg:pt-[10vh] lg:pb-0">
        <motion.div
          className="site-container"
          variants={heroContainer}
          initial="hidden"
          animate={ready ? "visible" : "hidden"}
        >
          {/* 1 — eyebrow label */}
          <motion.p
            variants={heroItem}
            className="text-sm sm:text-base lg:text-[1.05rem] text-white/85 tracking-widest uppercase"
            style={{ fontWeight: 600 }}
          >
            HEY, I'M
          </motion.p>

          <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] lg:gap-x-12 items-end mt-3">
            {/* 2 — main name heading */}
            <motion.h1
              variants={heroItem}
              className="leading-[0.88] text-white lowercase"
              style={{
                fontFamily: "var(--font-name)",
                fontSize: "clamp(64px, 9vw, 120px)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
              }}
            >
              Hunain
              <br />
              Ahmed
            </motion.h1>

            {/* 3 — right tagline */}
            <motion.p
              variants={heroItem}
              className="mt-4 lg:mt-0 lg:justify-self-end lg:text-right text-xl sm:text-2xl lg:text-[2rem] xl:text-[2.4rem] text-white leading-[1.08]"
              style={{
                fontWeight: 700,
                letterSpacing: "-0.03em",
              }}
            >
              I don't speak.
              <br />
              My code speaks.
            </motion.p>

            {/* 4 — role + location */}
            <motion.div variants={heroItem} className="lg:col-start-1 mt-6">
              <p
                className="text-sm sm:text-base lg:text-[1.05rem] text-white/85 tracking-widest uppercase leading-snug"
                style={{ fontWeight: 600 }}
              >
                MERN Stack Developer &amp; UI Designer
              </p>
              <p
                className="mt-2 text-sm sm:text-base lg:text-[1.05rem] text-white/80 tracking-wide leading-snug"
                style={{ fontWeight: 500 }}
              >
                Based in Kotli, AJK, Pakistan
              </p>
            </motion.div>

            {/* 5 — CTA button */}
            <motion.div variants={heroItem} className="lg:col-start-1 mt-7">
              <Button
                type="button"
                variant="glass"
                className="group"
                onClick={() =>
                  document
                    .getElementById("connect")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                <span>Let's Connect</span>
                <svg
                  className="w-4 h-4 flex-shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .hero-loader-track {
          position: relative;
          width: 180px;
          height: 3px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.14);
          overflow: hidden;
        }

        .hero-loader-bar {
          position: absolute;
          inset: 0;
          width: 45%;
          border-radius: 9999px;
          background: linear-gradient(90deg, var(--color-primary), var(--color-accent), #ff9e44);
          animation: hero-bar-slide 1.05s cubic-bezier(0.65, 0, 0.35, 1) infinite;
        }

        @keyframes hero-bar-slide {
          0% {
            transform: translateX(-110%);
          }
          100% {
            transform: translateX(260%);
          }
        }
      `}</style>
    </section>
  )
}
