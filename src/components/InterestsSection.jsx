import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { SectionWrapper, SectionHeader } from "./ui"
import { fadeUp, VIEWPORT } from "../lib/motion"

const interests = [
  {
    id: "films",
    title: "Films",
    description: "Studying visual pacing, lighting, and storytelling frame by frame.",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "chess",
    title: "Chess",
    description: "Sharpening patience, pattern recognition, and long-term strategy.",
    image:
      "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "books",
    title: "Books",
    description: "Deep reading across technology, design, and human psychology.",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "cooking",
    title: "Cooking",
    description: "Experimenting with flavors and simple ingredients to unwind.",
    image:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "ui-craft",
    title: "UI Craft",
    description: "Collecting inspiring typography, micro-interactions, and clean layouts.",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1000&q=80",
  },
]

export default function InterestsSection() {
  const [active, setActive] = useState(0)
  const timer = useRef(null)

  useEffect(() => {
    return () => clearTimeout(timer.current)
  }, [])

  const tracks = interests.map((_, i) => (i === active ? "5fr" : "1fr")).join(" ")

  const hoverIn = (i) => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setActive(i), 90)
  }

  const hoverOut = () => clearTimeout(timer.current)

  return (
    <SectionWrapper id="interests">
      <SectionHeader title="Personal" accent="Interests" />

      <motion.div
        className="ix-row"
        style={{ "--tracks": tracks }}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
      >
        {interests.map((item, i) => {
          const isActive = active === i
          return (
            <button
              key={item.id}
              type="button"
              className={`ix-panel ${isActive ? "is-active" : ""}`}
              onMouseEnter={() => hoverIn(i)}
              onMouseLeave={hoverOut}
              onFocus={() => setActive(i)}
              onClick={() => {
                clearTimeout(timer.current)
                setActive(i)
              }}
              aria-expanded={isActive}
              aria-label={item.title}
            >
              <img
                src={item.image}
                alt={`${item.title} — ${item.description}`}
                width={1000}
                height={667}
                loading="lazy"
                decoding="async"
                className="ix-img"
              />
              <span className="ix-overlay" />
              <span className="ix-shine" />

              <span className="ix-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="ix-label">{item.title}</span>

              <span className="ix-content">
                <span className="ix-title">{item.title}</span>
                <span className="ix-desc">{item.description}</span>
              </span>
            </button>
          )
        })}
      </motion.div>

      <style>{`
        .ix-row {
          display: grid;
          gap: 10px;
          height: 560px;
          grid-template-columns: minmax(0, 1fr);
          grid-template-rows: var(--tracks);
          transition: grid-template-rows 0.8s cubic-bezier(0.65, 0, 0.35, 1);
        }

        @media (min-width: 900px) {
          .ix-row {
            gap: 12px;
            height: 480px;
            grid-template-rows: minmax(0, 1fr);
            grid-template-columns: var(--tracks);
            transition: grid-template-columns 0.8s cubic-bezier(0.65, 0, 0.35, 1);
          }
        }

        .ix-panel {
          position: relative;
          min-width: 0;
          min-height: 0;
          padding: 0;
          overflow: hidden;
          text-align: left;
          color: #fff;
          border-radius: var(--radius-lg);
          border: 1px solid color-mix(in srgb, var(--color-text) 12%, transparent);
          background: color-mix(in srgb, var(--color-text) 8%, transparent);
          isolation: isolate;
        }

        .ix-img {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 100%;
          height: 360px;
          max-width: none;
          object-fit: cover;
          filter: grayscale(1) brightness(0.8);
          transform: translate3d(-50%, -50%, 0);
          will-change: transform;
          transition: filter 0.8s cubic-bezier(0.65, 0, 0.35, 1);
        }

        @media (min-width: 900px) {
          .ix-img {
            width: max(100%, 760px);
            height: 100%;
            top: 0;
            transform: translate3d(-50%, 0, 0);
          }
        }

        .ix-panel.is-active .ix-img {
          filter: grayscale(0) brightness(1);
        }

        .ix-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(0, 0, 0, 0.05) 40%,
            rgba(0, 0, 0, 0.62) 100%
          );
        }

        .ix-shine {
          position: absolute;
          top: 0;
          left: -70%;
          width: 50%;
          height: 100%;
          background: linear-gradient(
            110deg,
            transparent 0%,
            rgba(255, 255, 255, 0.2) 50%,
            transparent 100%
          );
          transform: skewX(-18deg);
          opacity: 0;
          pointer-events: none;
        }

        .ix-panel.is-active .ix-shine {
          left: 140%;
          opacity: 1;
          transition: left 1s ease 0.1s, opacity 0.2s ease;
        }

        .ix-num {
          position: absolute;
          top: 50%;
          left: 18px;
          z-index: 2;
          transform: translateY(-50%);
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 500;
          letter-spacing: var(--ls-mono);
          line-height: 1;
          color: rgba(255, 255, 255, 0.9);
          text-shadow: 0 1px 6px rgba(0, 0, 0, 0.45);
          transition: top 0.6s cubic-bezier(0.65, 0, 0.35, 1), transform 0.6s cubic-bezier(0.65, 0, 0.35, 1);
        }

        .ix-panel.is-active .ix-num {
          top: 16px;
          transform: translateY(0);
        }

        @media (min-width: 900px) {
          .ix-num,
          .ix-panel.is-active .ix-num {
            top: 16px;
            transform: none;
            transition: none;
          }
        }

        .ix-label {
          position: absolute;
          left: 52px;
          top: 50%;
          z-index: 2;
          transform: translateY(-50%);
          font-family: var(--font-display);
          font-size: 18px;
          font-weight: 600;
          letter-spacing: -0.01em;
          white-space: nowrap;
          text-shadow: 0 1px 8px rgba(0, 0, 0, 0.5);
          opacity: 1;
          transition: opacity 0.35s ease 0.25s;
        }

        @media (min-width: 900px) {
          .ix-label {
            left: 50%;
            top: auto;
            bottom: 22px;
            writing-mode: vertical-rl;
            transform: translateX(-50%) rotate(180deg);
          }
        }

        .ix-panel.is-active .ix-label {
          opacity: 0;
          transition: opacity 0.2s ease;
        }

        .ix-content {
          position: absolute;
          left: 0;
          bottom: 0;
          z-index: 2;
          display: flex;
          flex-direction: column;
          gap: 8px;
          width: 100%;
          padding: 22px 24px;
          box-sizing: border-box;
          opacity: 0;
          transform: translate3d(0, 14px, 0);
          pointer-events: none;
          transition: opacity 0.3s ease, transform 0.3s ease;
        }

        @media (min-width: 900px) {
          .ix-content {
            width: 440px;
          }
        }

        .ix-panel.is-active .ix-content {
          opacity: 1;
          transform: translate3d(0, 0, 0);
          transition: opacity 0.5s ease 0.4s, transform 0.5s ease 0.4s;
        }

        .ix-title {
          font-family: var(--font-display);
          font-size: clamp(22px, 2.4vw, 30px);
          font-weight: 600;
          letter-spacing: -0.02em;
          line-height: 1.15;
          white-space: nowrap;
          text-shadow: 0 1px 10px rgba(0, 0, 0, 0.5);
        }

        .ix-desc {
          font-family: var(--font-sans);
          font-size: var(--fs-small);
          font-weight: 400;
          line-height: 1.55;
          color: rgba(255, 255, 255, 0.92);
          text-shadow: 0 1px 8px rgba(0, 0, 0, 0.5);
        }

        @media (prefers-reduced-motion: reduce) {
          .ix-row,
          .ix-img,
          .ix-num,
          .ix-content,
          .ix-label {
            transition: none;
          }
          .ix-shine { display: none; }
        }
      `}</style>
    </SectionWrapper>
  )
}
