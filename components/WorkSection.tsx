"use client"

export default function WorkSection() {
  const projects = [
    {
      year: "2024",
      title: "Price Pulse",
      description: "Admin dashboard and Android mobile app for tracking government commodity rates. Track products by ID and monitor price fluctuations in real-time. This project is currently used at Sub Division level Kotli AJK.",
      tech: ["React", "Node.js", "MongoDB", "Express", "Expo Go"],
    },
    {
      year: "2024",
      title: "Furniture Store",
      description: "Full-stack e-commerce platform for furniture shopping with product catalog, shopping cart, user authentication, and secure payment integration. Features product filtering, customer reviews, and order tracking.",
      tech: ["React", "Express", "MongoDB", "Stripe", "CSS"],
    },
    {
      year: "2024",
      title: "Text Editor App",
      description: "Simple web-based text editor application with a mobile app version. Features real-time editing, formatting options, and cloud storage for seamless synchronization across devices.",
      tech: ["React", "Node.js", "MongoDB", "Express"],
    },
    {
      year: "2023",
      title: "Task Management App",
      description: "Developed a collaborative task management application with real-time updates and user authentication.",
      tech: ["React", "Express", "MongoDB", "JavaScript"],
    },
    {
      year: "2023",
      title: "Inventory Management Dashboard",
      description: "Comprehensive inventory management system with real-time stock tracking, product analytics, and reporting. Features inventory alerts, supplier management, and automated stock level monitoring.",
      tech: ["React", "Node.js", "MongoDB", "Express"],
    },
  ]

  return (
    <section id="work" className="py-20 sm:py-32">
      <div className="space-y-8 sm:space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight">
            PROJECTS &
            <span className="text-muted-foreground"> WORK</span>
          </h2>
        </div>

        <div className="space-y-8 sm:space-y-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 py-6 sm:py-8 border-b border-border/50 hover:border-border transition-colors duration-500"
            >
              <div className="lg:col-span-2">
                <div className="text-lg sm:text-xl font-light text-muted-foreground group-hover:text-foreground transition-colors duration-500">
                  {String(index + 1).padStart(2, '0')}
                </div>
              </div>

              <div className="lg:col-span-6 space-y-3">
                <div>
                  <h3 className="text-base sm:text-lg font-light">{project.title}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed max-w-lg text-xs sm:text-sm">{project.description}</p>
              </div>

              <div className="lg:col-span-4 flex flex-nowrap gap-1 lg:justify-end mt-2 lg:mt-0 overflow-x-auto">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-1 py-0.5 text-xs text-muted-foreground group-hover:text-foreground transition-colors duration-500 whitespace-nowrap flex-shrink-0"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
