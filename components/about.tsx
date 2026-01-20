"use client"

import { useInView } from "@/hooks/use-in-view"
import { Award, Target, Zap } from "lucide-react"

export default function About() {
  const { ref, isInView } = useInView()

  return (
    <section id="about" ref={ref} className="py-32 px-6 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div
          className={`space-y-6 transform transition-all duration-1000 ${isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
        >
          <div className="space-y-3">
            <p className="text-primary text-sm font-semibold tracking-widest uppercase">About</p>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">Who I Am</h2>
            <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
          </div>

          <p className="text-muted-foreground leading-relaxed text-lg">
            I'm a passionate Full Stack Developer focused on building cloud-native web applications that solve
            real-world problems. Currently pursuing B.Tech in Information Technology with a CGPA of 7.61.
          </p>
          <p className="text-muted-foreground leading-relaxed text-lg">
            My experience spans across Frontend Development and Full-Stack Engineering, where I've built responsive
            interfaces and scalable backend systems. I'm driven by curiosity, precision, and the pursuit of elegant
            solutions.
          </p>
          <p className="text-muted-foreground leading-relaxed text-lg">
            When not coding, I explore emerging technologies and collaborate on projects that challenge conventional
            thinking.
          </p>
        </div>

        <div
          className={`grid grid-cols-2 gap-6 transform transition-all duration-1000 delay-300 ${isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
        >
          {[
            { label: "Projects", value: "3+", icon: Target },
            { label: "Experience", value: "2+", icon: Zap },
            { label: "Certifications", value: "5+", icon: Award },
            { label: "Hackathons", value: "3+", icon: Award },
          ].map((stat, idx) => (
            <div
              key={stat.label}
              className="bg-secondary/40 border border-border/50 rounded-lg p-6 text-center hover:bg-secondary/60 hover:border-primary/50 transition-all duration-300 group"
              style={{ transitionDelay: `${idx * 50}ms` }}
            >
              <div className="flex justify-center mb-3">
                <stat.icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
              </div>
              <p className="text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">
                {stat.value}
              </p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
