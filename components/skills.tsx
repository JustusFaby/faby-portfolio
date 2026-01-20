"use client"

import { useInView } from "@/hooks/use-in-view"
import { BarChart3 } from "lucide-react"

export default function Skills() {
  const { ref, isInView } = useInView()

  const skillCategories = [
    {
      category: "Languages",
      skills: [
        { name: "JavaScript", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "Java", level: 85 },
        { name: "C", level: 80 },
      ],
    },
    {
      category: "Frontend",
      skills: [
        { name: "React", level: 95 },
        { name: "Next.js", level: 90 },
        { name: "Tailwind CSS", level: 95 },
        { name: "HTML/CSS", level: 98 },
      ],
    },
    {
      category: "Backend",
      skills: [
        { name: "Node.js", level: 88 },
        { name: "Express", level: 85 },
        { name: "Firebase", level: 90 },
        { name: "MongoDB", level: 85 },
      ],
    },
    {
      category: "Tools",
      skills: [
        { name: "Git/GitHub", level: 92 },
        { name: "Figma", level: 80 },
        { name: "Docker", level: 75 },
        { name: "AWS", level: 78 },
      ],
    },
  ]

  const softSkills = ["Problem-Solving", "Collaboration", "Communication", "Creativity", "Adaptability", "Fast Learner"]

  return (
    <section id="skills" ref={ref} className="py-32 px-6 max-w-6xl mx-auto">
      <div className="mb-16">
        <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Expertise</p>
        <h2 className="text-4xl md:text-5xl font-bold mb-3">Technical Skills</h2>
        <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {skillCategories.map((cat, idx) => (
          <div
            key={idx}
            className={`bg-secondary/30 border border-border/50 rounded-lg p-6 transform transition-all duration-500 hover:bg-secondary/50 hover:border-primary/50 group ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: `${idx * 75}ms` }}
          >
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-bold text-primary group-hover:text-accent transition-colors">
                {cat.category}
              </h3>
            </div>
            <div className="space-y-4">
              {cat.skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-sm font-medium text-foreground">{skill.name}</p>
                    <span className="text-xs text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000"
                      style={{
                        width: isInView ? `${skill.level}%` : "0%",
                        transitionDelay: `${idx * 75}ms`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-8 hover:from-primary/15 hover:to-accent/15 transition-all duration-300">
        <h3 className="text-lg font-bold mb-6 text-foreground">Soft Skills & Attributes</h3>
        <div className="flex flex-wrap gap-3">
          {softSkills.map((skill) => (
            <span
              key={skill}
              className="px-4 py-2 bg-background/60 border border-border/50 rounded-lg text-sm text-foreground hover:bg-secondary/50 hover:border-primary/50 transition-all duration-300 group cursor-default"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
