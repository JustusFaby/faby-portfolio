"use client"

import { useInView } from "@/hooks/use-in-view"
import { Calendar, MapPin } from "lucide-react"

export default function Experience() {
  const { ref, isInView } = useInView()

  const experiences = [
    {
      title: "Frontend Development Intern",
      company: "Unified Mentor",
      period: "May 2025 – Aug 2025",
      location: "Remote",
      description:
        "Built responsive UI components using React, HTML, and CSS. Collaborated with designers to enhance UX and optimize performance across multiple projects.",
      tags: ["React", "HTML", "CSS", "UI/UX"],
      icon: "🎨",
    },
    {
      title: "Web Development Intern",
      company: "Elevate Labs",
      period: "Sep 2025 – Nov 2025",
      location: "Remote",
      description:
        "Developing cloud-based web applications with Next.js, Firebase, and Tailwind CSS. Contributing to full-stack development, API integration, and agile sprint cycles.",
      tags: ["Next.js", "Firebase", "Tailwind CSS", "Cloud"],
      icon: "⚡",
    },
  ]

  return (
    <section id="experience" ref={ref} className="py-32 px-6 max-w-6xl mx-auto">
      <div className="mb-16">
        <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Work</p>
        <h2 className="text-4xl md:text-5xl font-bold mb-3">Experience</h2>
        <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
      </div>

      <div className="space-y-6 relative">
        <div className="hidden md:block absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary" />

        {experiences.map((exp, idx) => (
          <div
            key={idx}
            className={`group md:ml-20 bg-secondary/30 border border-border/50 rounded-lg p-8 hover:bg-secondary/50 hover:border-primary/50 transition-all duration-300 transform ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: `${idx * 100}ms` }}
          >
            <div className="hidden md:block absolute -left-12 top-10 w-7 h-7 bg-primary rounded-full border-4 border-background group-hover:scale-125 transition-transform" />

            <div className="flex items-start gap-4 mb-4">
              <div className="text-3xl mt-1">{exp.icon}</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {exp.title}
                </h3>
                <p className="text-primary font-semibold text-lg">{exp.company}</p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-center gap-3 mb-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span>{exp.period}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>{exp.location}</span>
              </div>
            </div>

            <p className="text-muted-foreground mb-4 leading-relaxed">{exp.description}</p>

            <div className="flex flex-wrap gap-2">
              {exp.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1 bg-primary/15 text-primary rounded-md border border-primary/20 font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
