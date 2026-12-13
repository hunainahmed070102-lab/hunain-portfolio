import { useMemo } from "react"
import { SectionWrapper, SectionHeader, TechPill } from "./ui"
import { loadProjects } from "../lib/projectsStore"

export default function WorkSectionNew() {
  const projects = useMemo(() => loadProjects(), [])

  return (
    <SectionWrapper id="work">
      <SectionHeader title="Projects &" accent="Work" />

      <div className="proj-stack">
        {projects.map((project, index) => (
          <div
            key={project.slug}
            className="proj-sticky-slot"
            style={{
              "--i": index,
              zIndex: index + 1,
            }}
          >
            <article className="proj-card">
              <div className="proj-head">
                <span className="proj-num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="proj-role">{project.role}</span>
              </div>

              <div className="proj-card-body">
                <div className="proj-info">
                  <h3 className="proj-title">{project.title}</h3>
                  <p className="proj-desc">{project.description}</p>

                  {Array.isArray(project.features) &&
                    project.features.length > 0 && (
                      <ul className="proj-highlights">
                        {project.features.slice(0, 3).map((feat) => (
                          <li key={feat}>{feat}</li>
                        ))}
                      </ul>
                    )}
                </div>

                <ul className="proj-tech-list">
                  {(project.tech || []).map((t) => (
                    <li key={t}>
                      <TechPill>{t}</TechPill>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        ))}
      </div>

      <style>{`
        .proj-stack {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 14vh;
          padding-bottom: 4vh;
        }

        .proj-sticky-slot {
          position: sticky;
          top: calc(92px + var(--i) * 12px);
          transform: translateZ(0);
          backface-visibility: hidden;
          will-change: transform;
        }

        @media (min-width: 1024px) {
          .proj-stack {
            gap: 18vh;
            padding-bottom: 6vh;
          }

          .proj-sticky-slot {
            top: calc(110px + var(--i) * 14px);
          }
        }

        /* Clean solid white stacked card — GPU-composited to prevent scroll flicker */
        .proj-card {
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: center;
          min-height: 290px;
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-border);
          background: var(--color-surface);
          padding: 28px 24px 30px;
          transform: translateZ(0);
          backface-visibility: hidden;
        }

        @media (min-width: 768px) {
          .proj-card {
            min-height: 350px;
            padding: 38px 42px 40px;
          }
        }

        .proj-head {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 8px;
          margin-bottom: 18px;
        }

        .proj-num {
          display: block;
          font-family: var(--font-name);
          font-size: clamp(3.5rem, 6vw, 5.25rem);
          font-weight: 800;
          line-height: 0.85;
          letter-spacing: -0.03em;
          color: color-mix(in srgb, var(--color-text) 16%, transparent);
          user-select: none;
          transition: color var(--duration-base) var(--ease-out);
        }

        .proj-card:hover .proj-num {
          color: var(--color-accent);
        }

        .proj-card-body {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 24px;
          align-items: end;
        }

        @media (min-width: 900px) {
          .proj-card-body {
            grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.85fr);
            gap: 40px;
            align-items: center;
          }
        }

        .proj-info {
          display: flex;
          flex-direction: column;
          gap: 12px;
          min-width: 0;
        }

        .proj-role {
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 500;
          letter-spacing: var(--ls-mono);
          text-transform: uppercase;
          color: var(--color-accent);
        }

        .proj-title {
          font-family: var(--font-display);
          font-size: clamp(1.4rem, 2.3vw, 1.9rem);
          font-weight: 700;
          line-height: 1.2;
          letter-spacing: var(--ls-heading);
          color: var(--color-text);
          margin: 0;
          transition: color var(--duration-base) var(--ease-out);
        }

        .proj-card:hover .proj-title {
          color: var(--color-accent);
        }

        .proj-desc {
          font-family: var(--font-sans);
          font-size: var(--fs-small);
          line-height: 1.68;
          color: var(--color-text-muted);
          margin: 0;
          max-width: 58ch;
        }

        .proj-highlights {
          list-style: none;
          margin: 4px 0 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .proj-highlights li {
          position: relative;
          padding-left: 16px;
          font-family: var(--font-sans);
          font-size: 13.5px;
          line-height: 1.5;
          color: var(--color-text);
        }

        .proj-highlights li::before {
          content: "";
          position: absolute;
          left: 0;
          top: 8px;
          width: 6px;
          height: 6px;
          border-radius: 9999px;
          background: var(--color-accent);
        }

        .proj-tech-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          align-items: center;
        }

        @media (min-width: 900px) {
          .proj-tech-list {
            justify-content: flex-end;
          }
        }

        @media (max-width: 640px) {
          .proj-highlights {
            display: none;
          }
        }
      `}</style>
    </SectionWrapper>
  )
}
