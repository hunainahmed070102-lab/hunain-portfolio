"use client"

export default function AboutSection() {
  return (
    <header id="intro" className="py-20 sm:py-32 flex items-center">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 sm:gap-12 w-full">
        <div className="lg:col-span-3 space-y-6 sm:space-y-8">
          <div className="space-y-3 sm:space-y-2">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight">
              ABOUT
              <span className="text-muted-foreground"> ME</span>
            </h1>
          </div>

          <div className="space-y-6 max-w-md">
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              I'm a <span className="font-medium text-foreground">MERN Stack</span> developer and a <span className="font-medium text-foreground">7th semester CS</span> student based in <span className="font-medium text-foreground">Kotli, AJK</span>, Pakistan. I'm still learning and improving my skills by building small projects and exploring modern web technologies.
            </p>

            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              I enjoy turning ideas into <span className="font-medium text-foreground">real applications</span> and focus on writing <span className="font-medium text-foreground">clean code</span> while creating smooth and user-friendly experiences.
            </p>

            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-muted-foreground">Available For Work</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 flex flex-col justify-start lg:justify-end space-y-6 sm:space-y-8 mt-0">
          <div className="space-y-4">
            <div className="text-sm text-muted-foreground font-mono">CURRENTLY</div>
            <div className="space-y-2">
              <div className="text-foreground">Bachelor's in Computer Science</div>
              <a
                href="https://www.uokajk.edu.pk"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors duration-300 cursor-pointer"
              >
                @ University of Kotli AJK
              </a>
              <div className="text-xs text-muted-foreground">2022 — Present</div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="text-sm text-muted-foreground font-mono">MY FOCUS</div>
            <div className="flex flex-wrap gap-2">
              {["Full-Stack Development", "Clean Code", "Real-World Projects", "Performance", "User Experience", "Best Practices", "Problem Solving", "Continuous Learning"].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 text-xs border border-border rounded-full hover:border-muted-foreground/50 transition-colors duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
