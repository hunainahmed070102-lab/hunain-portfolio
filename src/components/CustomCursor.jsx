import { useEffect, useRef, useState } from "react"

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false)
  const [onDarkSurface, setOnDarkSurface] = useState(true)
  const [isInteractive, setIsInteractive] = useState(false)
  const cursorRef = useRef(null)
  const dotRef = useRef(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const dotRefPos = useRef({ x: 0, y: 0 })
  const rafRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return

    const checkSurface = (x, y) => {
      const target = document.elementFromPoint(x, y)
      const interactiveEl = target?.closest("a, button, [role='link']")
      setIsInteractive(Boolean(interactiveEl))

      // If hovering a white-filled control (active white nav pill or glass button on hover),
      // force a dark cursor so it never disappears on white fill.
      const forceDark = Boolean(
        target?.closest('[data-cursor="dark"], [data-cursor="dark-on-hover"]')
      )
      if (forceDark) {
        setOnDarkSurface(false)
        return
      }

      setOnDarkSurface(Boolean(target?.closest("#hero, footer, .footer-glossy-bg")))
    }

    const animate = () => {
      const dx = mouseRef.current.x - dotRefPos.current.x
      const dy = mouseRef.current.y - dotRefPos.current.y

      dotRefPos.current.x += dx * 0.22
      dotRefPos.current.y += dy * 0.22

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotRefPos.current.x}px, ${dotRefPos.current.y}px, 0) translate(-50%, -50%)`
      }

      if (Math.abs(dx) < 0.15 && Math.abs(dy) < 0.15) {
        rafRef.current = null
        return
      }
      rafRef.current = requestAnimationFrame(animate)
    }

    const handleMouseMove = (e) => {
      const { clientX: x, clientY: y } = e
      mouseRef.current.x = x
      mouseRef.current.y = y
      setIsVisible(true)

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      }

      checkSurface(x, y)

      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(animate)
      }
    }

    const handleMouseLeave = () => setIsVisible(false)
    const handleScroll = () => checkSurface(mouseRef.current.x, mouseRef.current.y)

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    window.addEventListener("scroll", handleScroll, { passive: true })
    document.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("scroll", handleScroll)
      document.removeEventListener("mouseleave", handleMouseLeave)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      <div
        ref={cursorRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 rounded-full pointer-events-none z-[9999] transition-[opacity,border-color,width,height] duration-200 ${
          isInteractive ? "w-11 h-11 border-[1.5px]" : "w-9 h-9 border-2"
        } ${onDarkSurface ? "border-white" : "border-[var(--color-text)]"}`}
        style={{ opacity: isVisible ? 1 : 0 }}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999] transition-[opacity,background-color] duration-200 ${
          onDarkSurface ? "bg-white" : "bg-[var(--color-text)]"
        }`}
        style={{ opacity: isVisible ? 1 : 0 }}
      />
    </>
  )
}
