import { useMemo } from "react"
import { motion } from "framer-motion"
import { Code2, Server, Database, Wrench } from "lucide-react"
import { SectionWrapper, SectionHeader, TechPill } from "./ui"
import { loadSkills } from "../lib/skillsStore"
import { VIEWPORT, staggerContainer, staggerItem, pillItem } from "../lib/motion"

const GROUPS = [
  { key: "Frontend", Icon: Code2, blurb: "Interfaces people enjoy using" },
  { key: "Backend", Icon: Server, blurb: "Logic and APIs that hold up" },
  { key: "Database", Icon: Database, blurb: "Data stored and shaped well" },
  { key: "Other", Icon: Wrench, blurb: "Everything else in the workflow" },
]

function hasWord(name, words) {
  const tokens = name.toLowerCase().split(/[^a-z0-9+#.]+/).filter(Boolean)
  return words.some((word) => tokens.includes(word))
}

function inferCategory(name = "") {
  if (
    hasWord(name, [
      "react", "html", "html5", "css", "css3", "javascript",
      "js", "typescript", "ts", "tailwind", "ui", "next.js",
      "nextjs", "vue",
    ])
  ) {
    return "Frontend"
  }

  if (
    hasWord(name, [
      "node", "node.js", "nodejs", "express",
      "python", "api", "rest", "graphql",
    ])
  ) {
    return "Backend"
  }

  if (
    hasWord(name, [
      "mongo", "mongodb", "sql", "mysql",
      "postgres", "postgresql", "redis", "firebase",
    ])
  ) {
    return "Database"
  }

  return "Other"
}

export default function SkillsSection() {
  const skills = useMemo(() => loadSkills(), [])

  const grouped = useMemo(() => {
    const map = {
      Frontend: [],
      Backend: [],
      Database: [],
      Other: [],
    }

    ;(skills || []).forEach((skill) => {
      const raw = skill.category
      const category = map[raw]
        ? raw
        : raw
          ? "Other"
          : inferCategory(skill.name)

      map[category].push(skill.name)
    })

    return map
  }, [skills])

  const visibleGroups = GROUPS.filter((group) => grouped[group.key].length > 0)

  return (
    <SectionWrapper id="skills">
      <SectionHeader title="Skills &" accent="Tools" />

      <motion.div
        className="sk-grid"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
      >
        {visibleGroups.map(({ key, Icon, blurb }, groupIndex) => (
          <motion.div key={key} className="sk-panel" variants={staggerItem}>
            <span className="sk-bignum" aria-hidden="true">
              {String(groupIndex + 1).padStart(2, "0")}
            </span>

            <div className="sk-head">
              <span className="sk-icon">
                <Icon size={20} />
              </span>

              <div>
                <h3 className="sk-title">{key}</h3>
                <p className="sk-blurb">{blurb}</p>
              </div>
            </div>

            <motion.ul className="sk-pills" variants={staggerContainer}>
              {grouped[key].map((name, index) => (
                <motion.li key={`${name}-${index}`} variants={pillItem}>
                  <TechPill>{name}</TechPill>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        ))}
      </motion.div>

      <style>{`
        .sk-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 20px;
        }

        @media (min-width: 768px) {
          .sk-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 24px;
          }
        }

        .sk-panel {
          position: relative;
          overflow: hidden;
          isolation: isolate;
          min-width: 0;
          padding: 28px 28px 30px;
          border-radius: var(--radius-lg);
          border: 1px solid color-mix(in srgb, var(--color-text) 12%, transparent);
          background:
            linear-gradient(
              145deg,
              rgba(255, 255, 255, 0.14) 0%,
              rgba(255, 255, 255, 0.055) 35%,
              rgba(255, 255, 255, 0.025) 100%
            ),
            color-mix(in srgb, var(--color-text) 3%, transparent);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.30),
            inset 1px 0 0 rgba(255, 255, 255, 0.08),
            inset 0 -1px 0 rgba(255, 255, 255, 0.07),
            0 4px 18px color-mix(in srgb, var(--color-text) 3%, transparent);
          transition: border-color var(--duration-base) var(--ease-out);
        }

        .sk-panel::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          border-radius: inherit;
          background:
            radial-gradient(
              ellipse at 15% 0%,
              rgba(255, 255, 255, 0.18),
              transparent 55%
            ),
            linear-gradient(
              125deg,
              rgba(255, 255, 255, 0.12) 0%,
              rgba(255, 255, 255, 0.045) 35%,
              transparent 70%
            );
        }

        .sk-panel:hover {
          border-color: var(--color-accent);
        }

        .sk-bignum {
          position: absolute;
          top: 50%;
          right: 22px;
          transform: translateY(-50%);
          font-family: var(--font-name);
          font-size: 96px;
          font-weight: 800;
          line-height: 1;
          letter-spacing: -0.02em;
          color: var(--color-primary);
          opacity: 0.08;
          pointer-events: none;
          user-select: none;
        }

        .sk-head {
          position: relative;
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 22px;
        }

        .sk-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          flex: 0 0 auto;
          border-radius: var(--radius-sm);
          color: var(--color-primary);
          background: color-mix(in srgb, var(--color-primary) 12%, transparent);
        }

        .sk-title {
          margin: 0;
          font-family: var(--font-display);
          font-size: 20px;
          font-weight: 600;
          line-height: 1.2;
          color: var(--color-text);
        }

        .sk-blurb {
          margin: 3px 0 0;
          font-family: var(--font-sans);
          font-size: 13px;
          line-height: 1.4;
          color: var(--color-text-muted);
        }

        .sk-pills {
          position: relative;
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        @media (max-width: 600px) {
          .sk-panel {
            padding: 22px 20px 24px;
          }

          .sk-bignum {
            font-size: 72px;
          }
        }
      `}</style>
    </SectionWrapper>
  )
}
