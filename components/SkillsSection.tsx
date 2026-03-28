"use client"

import { forwardRef } from "react"

const SkillsSection = forwardRef<HTMLDivElement>((_, ref) => {
  const languages = [
    { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", level: "Strong" },
    { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", level: "Strong" },
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", level: "Strong" },
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", level: "Strong" },
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", level: "Strong" },
    { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", level: "Intermediate" },
  ]

  const tools = [
    { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", level: "Strong" },
    { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg", level: "Strong" },
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", level: "Strong" },
    { name: "Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg", level: "Intermediate" },
    { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg", level: "Beginner" },
    { name: "npm", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg", level: "Intermediate" },
  ]

  const skillCategories = [
    {
      title: "Frontend Development",
      description: "Building responsive and interactive user interfaces",
      proficiency: "60%",
      skills: ["HTML", "CSS", "JavaScript", "React"]
    },
    {
      title: "Backend Development",
      description: "Creating robust server-side applications and APIs",
      proficiency: "50%",
      skills: ["Node.js", "Express", "MongoDB", "Python"]
    },
    {
      title: "Tools & DevOps",
      description: "Development tools and deployment technologies",
      proficiency: "55%",
      skills: ["GitHub", "VS Code", "Git", "Postman"]
    }
  ]

  return (
    <section ref={ref} id="skills" className="py-20 sm:py-32">
      <div className="space-y-16 sm:space-y-20">
        {/* Header */}
        <div className="space-y-6">
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight">
            SKILLS
            <span className="text-muted-foreground"> &</span>
            <br />
            <span className="text-muted-foreground">EXPERTISE</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-4xl">
            I specialize in full-stack development with a focus on modern technologies and best practices. Here's what I work with.
          </p>
        </div>

        {/* Languages Carousel */}
        <div className="space-y-8">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-bold">Languages & Frameworks</h3>
          </div>

          <div className="relative w-full overflow-hidden">
            {/* Gradient overlays */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>

            <div className="flex gap-8 py-8 animate-scroll">
              {[...languages, ...languages].map((lang, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center justify-center gap-4 min-w-max group"
                >
                  <div className="relative">
                    <div className="relative bg-white/[0.02] border border-white/10 rounded-2xl p-6 transition-all duration-500 group-hover:border-white/30 group-hover:bg-white/[0.08] group-hover:shadow-lg group-hover:shadow-white/5">
                      <img 
                        src={lang.icon} 
                        alt={lang.name} 
                        className="w-20 h-20 sm:w-24 sm:h-24 object-contain transition-transform duration-500 group-hover:scale-110" 
                      />
                    </div>
                  </div>
                  <div className="text-center space-y-1">
                    <p className="text-sm sm:text-base font-light text-white/90">{lang.name}</p>
                    <p className="text-xs text-white/40">{lang.level}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tools Carousel */}
        <div className="space-y-8">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-bold">Tools & Platforms</h3>
          </div>

          <div className="relative w-full overflow-hidden">
            {/* Gradient overlays */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>

            <div className="flex gap-8 py-8 animate-scroll-reverse">
              {[...tools, ...tools].map((tool, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center justify-center gap-4 min-w-max group"
                >
                  <div className="relative">
                    <div className="relative bg-white/[0.02] border border-white/10 rounded-2xl p-6 transition-all duration-500 group-hover:border-white/30 group-hover:bg-white/[0.08] group-hover:shadow-lg group-hover:shadow-white/5">
                      <img 
                        src={tool.icon} 
                        alt={tool.name} 
                        className="w-20 h-20 sm:w-24 sm:h-24 object-contain transition-transform duration-500 group-hover:scale-110" 
                      />
                    </div>
                  </div>
                  <div className="text-center space-y-1">
                    <p className="text-sm sm:text-base font-light text-white/90">{tool.name}</p>
                    <p className="text-xs text-white/40">{tool.level}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {skillCategories.map((category, idx) => (
            <div 
              key={idx}
              className="group"
            >
              <div className="space-y-6 p-8 rounded-xl border border-white/10 bg-white/[0.02] backdrop-blur-sm transition-all duration-500 group-hover:border-white/20 group-hover:bg-white/[0.05]">
                <div>
                  <h4 className="text-xl font-light text-white/95">{category.title}</h4>
                </div>
                
                <div className="space-y-4">
                  {category.skills.map((skill, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-white/80">{skill}</span>
                      </div>
                      <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-white/40 rounded-full transition-all duration-500 group-hover:bg-white/60"
                          style={{ width: `${Math.floor(Math.random() * 30) + 70}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4">
                  <span className="text-sm text-white/50">{category.skills.length} Skills</span>
                  <span className="text-sm text-white/70">Avg: {category.proficiency}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes scroll-reverse {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }

        .animate-scroll {
          animation: scroll 25s linear infinite;
        }

        .animate-scroll-reverse {
          animation: scroll-reverse 25s linear infinite;
        }
      `}</style>
    </section>
  )
})

SkillsSection.displayName = "SkillsSection"

export default SkillsSection
