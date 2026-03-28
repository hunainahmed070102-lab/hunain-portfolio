"use client"

import { useState } from "react"
import { Heart, ArrowUp } from "lucide-react"

interface FallingItem {
  id: number
  type: "heart" | "thumbsup" | "congrats"
  left: number
}

export default function Footer() {
  const [fallingItems, setFallingItems] = useState<FallingItem[]>([])
  const [nextId, setNextId] = useState(0)

  const handleHeartClick = () => {
    const items: FallingItem[] = []
    const itemTypes: Array<"heart" | "thumbsup" | "congrats"> = ["heart", "thumbsup", "congrats"]
    
    // Create 20 falling items from top
    for (let i = 0; i < 20; i++) {
      const id = nextId + i
      const type = itemTypes[i % 3]
      const left = Math.random() * 100
      
      items.push({ id, type, left })
      
      setTimeout(() => {
        setFallingItems((prev) => [...prev, { id, type, left }])
        
        // Remove item after animation completes
        setTimeout(() => {
          setFallingItems((prev) => prev.filter((item) => item.id !== id))
        }, 3500)
      }, i * 100)
    }
    
    setNextId(nextId + 20)
  }

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const renderFallingItem = (item: FallingItem) => {
    switch (item.type) {
      case "heart":
        return <span className="text-4xl">❤️</span>
      case "thumbsup":
        return <span className="text-4xl">👍</span>
      case "congrats":
        return <span className="text-4xl">🎉</span>
      default:
        return null
    }
  }
  return (
    <footer className="py-12 sm:py-16 border-t border-border">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 sm:gap-8">
        <div className="space-y-2">
          <div className="text-sm text-muted-foreground">© 2026 Hunain Ahmed. All Rights Reserved.</div>
          <div className="text-xs text-muted-foreground">Built with Next.js and Tailwind CSS by Hunain Ahmed</div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={handleHeartClick}
            className="group p-3 rounded-lg border border-border hover:border-muted-foreground/50 transition-all duration-300"
            aria-label="Leave a review"
            title="Leave a review"
          >
            <Heart className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-300" />
          </button>
          <button
            onClick={() => {
              const phoneNumber = "923129660714"
              const message = "Hi, I visited your portfolio and I want to know more about your work."
              const encodedMessage = encodeURIComponent(message)
              window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank")
            }}
            className="group p-3 rounded-lg border border-border hover:border-muted-foreground/50 transition-all duration-300"
            aria-label="Contact on WhatsApp"
          >
            <svg
              className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
          </button>
          <button
            onClick={handleScrollToTop}
            className="group p-3 rounded-lg border border-border hover:border-muted-foreground/50 transition-all duration-300"
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-300" />
          </button>
        </div>
      </div>

      {/* Falling Items Animation */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-40">
        {fallingItems.map((item) => (
          <div
            key={item.id}
            className="fixed animate-fall text-4xl"
            style={{
              left: `${item.left}%`,
              top: "-60px",
              transform: "translateX(-50%)",
            }}
          >
            {renderFallingItem(item)}
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes fall {
          0% {
            opacity: 1;
            transform: translateX(-50%) translateY(0) rotate(0deg) scale(1);
          }
          50% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: translateX(-50%) translateY(100vh) rotate(720deg) scale(0.2);
          }
        }

        .animate-fall {
          animation: fall 3.5s ease-in forwards;
        }
      `}</style>
    </footer>
  )
}
