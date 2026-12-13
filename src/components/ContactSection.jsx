import { useRef, useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { SectionWrapper, SectionHeader, Button } from "./ui"
import { EASE_EDITORIAL, fadeUp, VIEWPORT } from "../lib/motion"

const SUBJECT_OPTIONS = [
  "Web Application Development",
  "UI & UX Design",
  "Full Stack MERN Project",
  "Freelance Opportunity",
  "Collaboration",
  "Other",
]

const STEPS = 4
const INPUT_CLASS = "contact-input w-full px-4 py-3 text-sm sm:text-base"
const CONTACT_EMAIL = "hunainahmed070102@gmail.com"

const stepVariants = {
  initial: { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: EASE_EDITORIAL },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.18, ease: EASE_EDITORIAL },
  },
}

export default function ContactSection() {
  const cardRef = useRef(null)
  const stepRef = useRef(null)
  const dropdownRef = useRef(null)

  /* Zero-rerender 3D tilt state */
  const rafId = useRef(null)
  const targetTilt = useRef({ x: 0, y: 0 })
  const currentTilt = useRef({ x: 0, y: 0 })
  const noMotion = useRef(
    typeof window !== "undefined" &&
      (window.matchMedia("(hover: none)").matches ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  )

  const [step, setStep] = useState(1)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [subject, setSubject] = useState("")
  const [customSubject, setCustomSubject] = useState("")
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [note, setNote] = useState("")
  const [readyToSend, setReadyToSend] = useState(false)
  const [error, setError] = useState("")

  /* Dropdown: outside click + Escape */
  useEffect(() => {
    if (!dropdownOpen) return

    const onDown = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false)
      }
    }
    const onKey = (e) => {
      if (e.key === "Escape") setDropdownOpen(false)
    }

    document.addEventListener("mousedown", onDown)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onDown)
      document.removeEventListener("keydown", onKey)
    }
  }, [dropdownOpen])

  /* Move focus to the new step's field */
  useEffect(() => {
    if (step === 1 || readyToSend) return
    const timer = setTimeout(() => {
      const el = stepRef.current?.querySelector(
        "input, textarea, button[aria-expanded]"
      )
      el?.focus({ preventScroll: true })
    }, 60)
    return () => clearTimeout(timer)
  }, [step, readyToSend])

  /* ── 3D Tilt ─────────────────────────────────────────────── */
  const applyTilt = useCallback(() => {
    const card = cardRef.current
    if (!card) return

    const cur = currentTilt.current
    const tgt = targetTilt.current

    cur.x += (tgt.x - cur.x) * 0.1
    cur.y += (tgt.y - cur.y) * 0.1

    card.style.transform = `perspective(1200px) rotateX(${cur.x.toFixed(3)}deg) rotateY(${cur.y.toFixed(3)}deg)`

    const moving =
      Math.abs(cur.x - tgt.x) > 0.01 || Math.abs(cur.y - tgt.y) > 0.01

    if (moving) {
      rafId.current = requestAnimationFrame(applyTilt)
    } else {
      rafId.current = null
      if (tgt.x === 0 && tgt.y === 0) card.style.transform = ""
    }
  }, [])

  const startTiltLoop = useCallback(() => {
    if (!rafId.current) rafId.current = requestAnimationFrame(applyTilt)
  }, [applyTilt])

  const handleMouseMove = useCallback(
    (e) => {
      if (noMotion.current) return
      const card = cardRef.current
      if (!card) return

      const rect = card.getBoundingClientRect()
      const nx = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2)
      const ny = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2)

      targetTilt.current.x = -ny * 2.5
      targetTilt.current.y = nx * 2.5
      startTiltLoop()
    },
    [startTiltLoop]
  )

  const handleMouseLeave = useCallback(() => {
    if (noMotion.current) return
    targetTilt.current = { x: 0, y: 0 }
    startTiltLoop()
  }, [startTiltLoop])

  useEffect(() => {
    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current)
    }
  }, [])

  /* ── Form logic ─────────────────────────────────────────── */
  const finalSubject = subject === "Other" ? customSubject.trim() : subject

  const isStepValid =
    (step === 1 && name.trim().length > 0) ||
    (step === 2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) ||
    (step === 3 && finalSubject.length > 0) ||
    (step === 4 && note.trim().length > 0)

  const handleNext = () => {
    if (isStepValid && step < STEPS) setStep((s) => s + 1)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!isStepValid) return

    if (step < STEPS) {
      setStep((s) => s + 1)
      return
    }

    setError("")
    setReadyToSend(true)
  }

  const handleReset = () => {
    setName("")
    setEmail("")
    setSubject("")
    setCustomSubject("")
    setNote("")
    setError("")
    setStep(1)
    setReadyToSend(false)
  }

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `${finalSubject} — from ${name.trim()}`
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\nSubject: ${finalSubject}\n\n${note.trim()}`
  )}`

  return (
    <SectionWrapper id="connect" style={{ zIndex: 20 }}>
      <SectionHeader title="Let's" accent="Connect" />

      <motion.div
        className="relative z-10 w-full"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
      >
        <div
          ref={cardRef}
          className="contact-card relative w-full"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div className="contact-content relative z-10 p-7 sm:p-10 lg:p-12">
            {readyToSend ? (
              <motion.div
                key="ready"
                variants={stepVariants}
                initial="initial"
                animate="animate"
                className="text-center py-6 sm:py-8"
              >
                <div className="contact-check" aria-hidden="true">
                  ✓
                </div>

                <h3 className="contact-title mt-4">
                  Message Ready, {name.trim()}!
                </h3>

                <p className="contact-sub mx-auto mt-2">
                  Direct form email delivery is pending setup. Click below to
                  send your inquiry regarding {finalSubject} straight to my
                  inbox.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
                  <Button as="a" variant="primary" href={mailtoHref}>
                    Send via Email →
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={handleReset}
                  >
                    Start Over
                  </Button>
                </div>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-6"
              >
                {/* Progress */}
                <div>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="contact-mono">
                      Step 0{step} / 0{STEPS}
                    </span>
                    <span className="contact-mono contact-muted">
                      {["Name", "Email", "Subject", "Message"][step - 1]}
                    </span>
                  </div>

                  <div className="contact-progress" aria-hidden="true">
                    <div
                      className="contact-progress-fill"
                      style={{ width: `${(step / STEPS) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Step body */}
                <div className="contact-body">
                  <AnimatePresence mode="wait">
                    <motion.div
                      ref={stepRef}
                      key={step}
                      variants={stepVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                    >
                      {step === 1 && (
                        <div className="space-y-3">
                          <label
                            htmlFor="contact-name"
                            className="contact-title block"
                          >
                            What's your name?
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Type your name..."
                            autoComplete="name"
                            className={INPUT_CLASS}
                          />
                        </div>
                      )}

                      {step === 2 && (
                        <div className="space-y-3">
                          <label
                            htmlFor="contact-email"
                            className="contact-title block"
                          >
                            What's your email address?
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            autoComplete="email"
                            className={INPUT_CLASS}
                          />
                        </div>
                      )}

                      {step === 3 && (
                        <div className="space-y-3">
                          <label
                            id="contact-subject-label"
                            className="contact-title block"
                          >
                            What is this about?
                          </label>

                          <div ref={dropdownRef} className="relative">
                            <button
                              type="button"
                              aria-labelledby="contact-subject-label"
                              aria-haspopup="listbox"
                              aria-expanded={dropdownOpen}
                              onClick={() => setDropdownOpen((o) => !o)}
                              className={`${INPUT_CLASS} flex items-center justify-between text-left ${
                                dropdownOpen ? "is-open" : ""
                              }`}
                            >
                              <span
                                className={
                                  subject
                                    ? "contact-value"
                                    : "contact-placeholder"
                                }
                              >
                                {subject || "Select a subject..."}
                              </span>
                              <svg
                                className={`contact-chevron ${
                                  dropdownOpen ? "is-open" : ""
                                }`}
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <path d="m6 9 6 6 6-6" />
                              </svg>
                            </button>

                            {dropdownOpen && (
                              <ul
                                role="listbox"
                                aria-labelledby="contact-subject-label"
                                className="contact-menu"
                              >
                                {SUBJECT_OPTIONS.map((opt) => {
                                  const selected = subject === opt
                                  return (
                                    <li key={opt} role="presentation">
                                      <button
                                        type="button"
                                        role="option"
                                        aria-selected={selected}
                                        onClick={() => {
                                          setSubject(opt)
                                          if (opt !== "Other") {
                                            setCustomSubject("")
                                          }
                                          setDropdownOpen(false)
                                        }}
                                        className={`contact-option ${
                                          selected ? "is-selected" : ""
                                        }`}
                                      >
                                        <span>{opt}</span>
                                        {selected && (
                                          <span
                                            className="contact-tick"
                                            aria-hidden="true"
                                          >
                                            ✓
                                          </span>
                                        )}
                                      </button>
                                    </li>
                                  )
                                })}
                              </ul>
                            )}
                          </div>

                          {subject === "Other" && (
                            <input
                              type="text"
                              value={customSubject}
                              onChange={(e) => setCustomSubject(e.target.value)}
                              placeholder="Write your custom subject..."
                              aria-label="Custom subject"
                              className={INPUT_CLASS}
                            />
                          )}
                        </div>
                      )}

                      {step === 4 && (
                        <div className="space-y-3">
                          <label
                            htmlFor="contact-message"
                            className="contact-title block"
                          >
                            Share your project details
                          </label>
                          <textarea
                            id="contact-message"
                            rows={4}
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            placeholder="Share the details of your project, timeline, or how I can help..."
                            className={`${INPUT_CLASS} resize-none`}
                          />
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {error && (
                  <p role="alert" className="contact-error">
                    {error}
                  </p>
                )}

                {/* Actions */}
                <div className="flex items-center justify-between">
                  {step > 1 ? (
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => setStep((s) => s - 1)}
                    >
                      Back
                    </Button>
                  ) : (
                    <span />
                  )}

                  {step < STEPS ? (
                    <Button
                      type="button"
                      variant="primary"
                      onClick={handleNext}
                      disabled={!isStepValid}
                    >
                      Continue →
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      variant="primary"
                      disabled={!isStepValid}
                    >
                      Send Message
                    </Button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </motion.div>

      <style>{`
        .contact-card {
          border-radius: var(--radius-lg);
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          box-shadow: var(--shadow-sm);
          will-change: transform;
        }

        .contact-content {
          color: var(--color-text);
        }

        .contact-body {
          min-height: 150px;
        }

        .contact-title {
          font-family: var(--font-display);
          font-size: clamp(20px, 2.2vw, 26px);
          font-weight: 600;
          letter-spacing: var(--ls-heading);
          line-height: 1.25;
          color: var(--color-text);
          margin: 0;
        }

        .contact-sub {
          font-family: var(--font-sans);
          font-size: 15px;
          line-height: 1.65;
          color: var(--color-text-muted);
          max-width: 52ch;
        }

        .contact-mono {
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 500;
          letter-spacing: var(--ls-mono);
          text-transform: uppercase;
          color: var(--color-accent);
        }

        .contact-muted {
          color: var(--color-text-muted);
        }

        .contact-error {
          font-size: var(--fs-small);
          color: var(--color-danger);
          margin: 0;
        }

        .contact-progress {
          height: 3px;
          border-radius: var(--radius-full);
          background: var(--color-surface-2);
          overflow: hidden;
        }

        .contact-progress-fill {
          height: 100%;
          border-radius: var(--radius-full);
          background: linear-gradient(90deg, var(--color-primary), var(--color-accent));
          transition: width 0.35s var(--ease-out);
        }

        .contact-input {
          appearance: none;
          -webkit-appearance: none;
          border-radius: var(--radius-sm);
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          color: var(--color-text);
          outline: none;
          transition:
            border-color var(--duration-base) var(--ease-out),
            box-shadow var(--duration-base) var(--ease-out);
        }

        .contact-input::placeholder {
          color: color-mix(in srgb, var(--color-text-muted) 65%, transparent);
        }

        .contact-input:focus,
        .contact-input.is-open {
          border-color: var(--color-accent);
          box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-accent) 16%, transparent);
          outline: none;
        }

        .contact-value {
          color: var(--color-text);
        }

        .contact-placeholder {
          color: color-mix(in srgb, var(--color-text-muted) 65%, transparent);
        }

        .contact-chevron {
          color: var(--color-text-muted);
          flex-shrink: 0;
          transition: transform var(--duration-base) var(--ease-out);
        }

        .contact-chevron.is-open {
          transform: rotate(180deg);
          color: var(--color-accent);
        }

        .contact-menu {
          position: absolute;
          left: 0;
          right: 0;
          top: calc(100% + 8px);
          z-index: 60;
          max-height: 215px;
          overflow-y: auto;
          padding: 6px;
          border-radius: var(--radius-md);
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          box-shadow: var(--shadow-md);
          list-style: none;
          margin: 0;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .contact-menu::-webkit-scrollbar {
          display: none;
        }

        .contact-option {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 10px 14px;
          border-radius: var(--radius-sm);
          font-size: var(--fs-small);
          color: var(--color-text);
          text-align: left;
          background: transparent;
          transition:
            background-color var(--duration-fast) var(--ease-out),
            color var(--duration-fast) var(--ease-out);
        }

        .contact-option:hover {
          background: color-mix(in srgb, var(--color-accent) 10%, transparent);
          color: var(--color-accent);
        }

        .contact-option.is-selected {
          background: color-mix(in srgb, var(--color-accent) 12%, transparent);
          color: var(--color-accent);
          font-weight: 500;
        }

        .contact-tick {
          font-size: 13px;
          font-weight: 600;
        }

        .contact-check {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 56px;
          height: 56px;
          border-radius: var(--radius-full);
          font-size: 24px;
          color: var(--color-on-primary);
          background: var(--color-accent);
        }

        @media (hover: none) {
          .contact-card {
            transform: none !important;
          }
        }
      `}</style>
    </SectionWrapper>
  )
}
