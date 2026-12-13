import { motion } from "framer-motion"
import { SectionWrapper, SectionHeader } from "./ui"
import { EASE_EDITORIAL, VIEWPORT, staggerContainer, staggerItem } from "../lib/motion"

const CORE_POINTS = [
  {
    title: "Understand",
    text: "Clarify the goals, users, and requirements before writing code.",
  },
  {
    title: "Design",
    text: "Plan the architecture and interface so it can scale.",
  },
  {
    title: "Build",
    text: "Develop with React and Node.js, keeping the code clean and maintainable.",
  },
  {
    title: "Ship",
    text: "Test, refine, and deliver something that works well.",
  },
]

function CorePoints() {
  return (
    <div className="about-work">
      <motion.h3
        className="about-work-heading"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.48, ease: EASE_EDITORIAL }}
      >
        How I Work
      </motion.h3>

      <motion.ul
        className="about-points"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
      >
        {CORE_POINTS.map((p, i) => (
          <motion.li key={p.title} className="about-point" variants={staggerItem}>
            <span className="about-point-num" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="about-point-title">{p.title}</div>
            <div className="about-point-text">{p.text}</div>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  )
}

export default function AboutSection() {
  return (
    <SectionWrapper id="intro">
      <SectionHeader title="About" accent="Me" />

      <div className="about-grid">
        {/* LEFT — Developer ID Badge */}
        <motion.div
          className="about-image-col"
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
        >
          <img
            src={encodeURI("/Orange Lanyard ID Badge Mockup.png")}
            alt="Hunain Ahmed — MERN Stack Developer ID Badge"
            width={1082}
            height={1453}
            className="about-badge-img"
            loading="lazy"
            decoding="async"
          />
        </motion.div>

        {/* RIGHT — Bio & Process */}
        <motion.div
          className="about-content-col"
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE_EDITORIAL }}
        >
          <div className="about-bio">
            <p>
              I'm Hunain Ahmed, a MERN Stack Developer and UI Designer from
              Kotli, Azad Kashmir, Pakistan, focused on full-stack web and
              mobile app development. I care about architecture that scales,
              interfaces that feel effortless, and code that's written to last.
              Whether it's a fast React frontend, a reliable Node.js, Express,
              and MongoDB backend, or a cross-platform mobile app, I aim to
              ship practical software that works well and looks clean. I'm
              constantly learning, exploring new technologies, and turning
              ideas into real-world products.
            </p>
          </div>

          <CorePoints />
        </motion.div>
      </div>

      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: var(--space-8);
          align-items: center;
        }

        @media (min-width: 1024px) {
          .about-grid {
            grid-template-columns: minmax(0, 12fr) minmax(0, 13fr);
            gap: var(--space-8);
            align-items: start;
          }
        }

        .about-image-col {
          display: flex;
          justify-content: center;
          align-items: flex-start;
          min-width: 0;
        }

        .about-badge-img {
          display: block;
          width: 100%;
          max-width: 400px;
          height: auto;
          object-fit: contain;
          background: transparent;
          mix-blend-mode: multiply;
        }

        @media (min-width: 1024px) {
          .about-image-col {
            justify-content: flex-start;
          }

          .about-badge-img {
            max-width: 560px;
          }
        }

        .about-content-col {
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          gap: var(--space-6);
          min-width: 0;
        }

        .about-bio p {
          font-family: var(--font-sans);
          font-size: clamp(15.5px, 1.35vw, 18.5px);
          font-weight: 400;
          color: var(--color-text-muted);
          line-height: 1.8;
          margin: 0;
          text-align: justify;
          text-justify: inter-word;
          text-align-last: left;
        }

        .about-work-heading {
          font-family: var(--font-display);
          font-size: 20px;
          font-weight: 600;
          line-height: 1.3;
          color: var(--color-text);
          margin: 0 0 14px 0;
        }

        .about-points {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          grid-auto-rows: 1fr;
          gap: 14px;
        }

        .about-point {
          position: relative;
          min-width: 0;
          padding: 18px 20px;
          border-radius: var(--radius-md);
          border: 1px solid color-mix(in srgb, var(--color-text) 12%, transparent);
          background: color-mix(in srgb, var(--color-text) 3%, transparent);
          transition: border-color var(--duration-base) var(--ease-out);
        }

        .about-point:hover {
          border-color: var(--color-accent);
        }

        .about-point-num {
          display: block;
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 500;
          letter-spacing: var(--ls-mono);
          line-height: 1;
          color: var(--color-accent);
          margin-bottom: 10px;
        }

        .about-point-title {
          font-family: var(--font-display);
          font-size: 16px;
          font-weight: 600;
          line-height: 1.35;
          color: var(--color-text);
          margin-bottom: 4px;
        }

        .about-point-text {
          font-family: var(--font-sans);
          font-size: var(--fs-small);
          font-weight: 400;
          line-height: 1.6;
          color: var(--color-text-muted);
        }

        @media (max-width: 600px) {
          .about-content-col {
            gap: var(--space-5);
          }

          .about-points {
            grid-template-columns: minmax(0, 1fr);
            gap: 12px;
          }

          .about-point {
            padding: 16px;
          }

          .about-bio p {
            font-size: 15px;
            line-height: 1.75;
          }
        }
      `}</style>
    </SectionWrapper>
  )
}
