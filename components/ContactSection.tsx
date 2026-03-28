"use client"

import Link from "next/link"

export default function ContactSection() {
  return (
    <section id="connect" className="py-20 sm:py-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
        <div className="space-y-6 sm:space-y-8">
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight">
            LET'S
            <span className="text-muted-foreground"> CONNECT</span>
          </h2>

          <div className="space-y-6">
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              Always interested in new opportunities, collaborations, and conversations about technology and design.
            </p>

            <div className="space-y-4">
              <Link
                href="mailto:hunainahmed070102@gmail.com"
                className="group flex items-center gap-3 text-foreground hover:text-muted-foreground transition-colors duration-300"
              >
              <span className="text-sm sm:text-base break-all">hunainahmed070102@gmail.com</span>
                <svg
                  className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        <div className="space-y-6 sm:space-y-8">
          <div className="text-sm text-muted-foreground font-mono">ELSEWHERE</div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href="https://www.linkedin.com/in/hunain-ahmed-4546713ab/"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 border border-border rounded-lg hover:border-muted-foreground/50 transition-all duration-300 hover:shadow-sm"
            >
              <div className="space-y-2">
                <div className="text-foreground group-hover:text-muted-foreground transition-colors duration-300">
                  LinkedIn
                </div>
                <div className="text-sm text-muted-foreground">hu.nainahmed_070102</div>
              </div>
            </Link>
            <Link
              href="https://github.com/hunainahmed070102-lab"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 border border-border rounded-lg hover:border-muted-foreground/50 transition-all duration-300 hover:shadow-sm"
            >
              <div className="space-y-2">
                <div className="text-foreground group-hover:text-muted-foreground transition-colors duration-300">
                  GitHub
                </div>
                <div className="text-sm text-muted-foreground">hu.nainahmed_070102</div>
              </div>
            </Link>
            <Link
              href="https://www.instagram.com/hu.nain_ahmed/"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 border border-border rounded-lg hover:border-muted-foreground/50 transition-all duration-300 hover:shadow-sm"
            >
              <div className="space-y-2">
                <div className="text-foreground group-hover:text-muted-foreground transition-colors duration-300">
                  Instagram
                </div>
                <div className="text-sm text-muted-foreground">hu.nainahmed_070102</div>
              </div>
            </Link>
            <Link
              href="https://wa.me/923129660714"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 border border-border rounded-lg hover:border-muted-foreground/50 transition-all duration-300 hover:shadow-sm"
            >
              <div className="space-y-2">
                <div className="text-foreground group-hover:text-muted-foreground transition-colors duration-300">
                  WhatsApp
                </div>
                <div className="text-sm text-muted-foreground">hu.nainahmed_070102</div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
