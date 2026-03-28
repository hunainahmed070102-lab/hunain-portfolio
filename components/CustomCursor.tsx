"use client"

import { useEffect, useRef, useState } from "react"

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [dotPosition, setDotPosition] = useState({ x: 0, y: 0 })
  const [isMoving, setIsMoving] = useState(false)
  const cursorRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const animationFrameRef = useRef<number | null>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
      setIsMoving(true)

      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`
        cursorRef.current.style.top = `${e.clientY}px`
      }
    }

    const handleMouseLeave = () => {
      setIsMoving(false)
    }

    // Smooth dot following animation
    const animate = () => {
      setDotPosition((prev) => {
        const dx = mousePosition.x - prev.x
        const dy = mousePosition.y - prev.y
        return {
          x: prev.x + dx * 0.2,
          y: prev.y + dy * 0.2,
        }
      })
      animationFrameRef.current = requestAnimationFrame(animate)
    }

    animationFrameRef.current = requestAnimationFrame(animate)

    window.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseleave", handleMouseLeave)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [mousePosition])

  useEffect(() => {
    if (dotRef.current) {
      dotRef.current.style.left = `${dotPosition.x}px`
      dotRef.current.style.top = `${dotPosition.y}px`
    }
  }, [dotPosition])

  return (
    <>
      {/* Custom Cursor Circle */}
      <div
        ref={cursorRef}
        className="fixed w-10 h-10 border-2 border-foreground rounded-full pointer-events-none z-[9999] transform -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300"
        style={{
          opacity: isMoving ? 1 : 0,
        }}
      />

      {/* Custom Cursor Dot */}
      <div
        ref={dotRef}
        className="fixed w-2 h-2 bg-foreground rounded-full pointer-events-none z-[9999] transform -translate-x-1/2 -translate-y-1/2"
        style={{
          opacity: isMoving ? 1 : 0,
        }}
      />
    </>
  )
}
