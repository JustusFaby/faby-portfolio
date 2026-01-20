"use client"

import { useInView } from "@/hooks/use-in-view"
import { ExternalLink, Github, ArrowUpRight, Code2 } from "lucide-react"

export default function Projects() {
  const { ref, isInView } = useInView()

  const projects = [
    {
      title: "Portfolio Generator",
      description:
        "Cloud-deployed static portfolio builder using Next.js 13 and GitHub Pages automation. Converts Markdown input into a professional developer portfolio via remark plugins.",
      tech: ["Next.js 13", "React", "TypeScript", "Tailwind CSS", "GitHub Actions"],
      link: "https://github.com/JustusFaby/Elevate_Labs_Projects",
      github: "https://github.com/JustusFaby/Elevate_Labs_Projects",
      featured: true,
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "AI-Powered FAQ Chatbot",
      description:
        "Cloud-deployed full-stack chatbot using Render and Netlify. Integrated Google Gemini 2.0 Flash API to generate real-time intelligent responses with MongoDB Atlas for secure cloud data storage.",
      tech: ["React.js", "Node.js", "Express", "MongoDB", "Google Gemini API"],
      link: "https://github.com/JustusFaby/Elevate_Labs_Projects",
      github: "https://github.com/JustusFaby/Elevate_Labs_Projects",
      featured: true,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Student-Teacher Appointment System",
      description:
        "Cloud-based scheduling platform enabling students to book and manage teacher appointments in real time. Integrated Firebase Authentication and Firestore for streamlined academic scheduling.",
      tech: ["HTML", "CSS", "JavaScript", "Firebase", "Firestore"],
      link: "https://github.com/JustusFaby/Student-Teacher-Booking-Appointment-System",
      github: "https://github.com/JustusFaby/Student-Teacher-Booking-Appointment-System",
      featured: false,
      color: "from-orange-500 to-red-500",
    },
  ]

  return (
    <section id="projects" ref={ref} className="py-32 px-6 max-w-6xl mx-auto">
      <div className="mb-16">
        <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Portfolio</p>
        <h2 className="text-4xl md:text-5xl font-bold mb-3">Featured Projects</h2>
        <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <div
            key={idx}
            className={`group relative bg-secondary/30 border border-border/50 rounded-lg overflow-hidden hover:border-primary/50 transition-all duration-300 transform ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            } ${project.featured ? "md:col-span-1" : ""}`}
            style={{ transitionDelay: `${idx * 100}ms` }}
          >
            <div
              className={`h-48 bg-gradient-to-br ${project.color} opacity-80 group-hover:opacity-100 transition-opacity relative overflow-hidden flex items-center justify-center`}
            >
              <Code2 className="w-16 h-16 text-white/30 group-hover:scale-110 transition-transform" />
            </div>

            <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-accent/0 group-hover:from-primary/5 group-hover:to-accent/5 transition-all duration-300" />

            <div className="relative p-8">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-bold group-hover:text-primary transition-colors flex-1">{project.title}</h3>
                <ArrowUpRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed text-sm">{project.description}</p>

              <div className="space-y-6">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-md border border-primary/20 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 pt-6 border-t border-border/30">
                  <a
                    href={project.link}
                    className="flex items-center gap-2 text-primary hover:text-accent transition-colors text-sm font-medium"
                  >
                    <ExternalLink size={16} />
                    <span>Live</span>
                  </a>
                  <a
                    href={project.github}
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
                  >
                    <Github size={16} />
                    <span>Code</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
