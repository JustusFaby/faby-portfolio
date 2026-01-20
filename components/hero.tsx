"use client"

import { useEffect, useState } from "react"
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const socials = [
    { icon: Github, href: "https://github.com", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: Mail, href: "mailto:justusfaby@gmail.com", label: "Email" },
  ]

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-6 relative overflow-hidden">
      <div className="absolute top-40 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-blob" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-blob animation-delay-2000" />

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <div
          className={`transform transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full">
            <div className="w-2 h-2 bg-primary rounded-full" />
            <p className="text-primary text-xs font-semibold tracking-widest uppercase">Welcome</p>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight text-balance">
            Full Stack
            <br />
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Developer
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto text-balance">
            Crafting high-performance web applications with modern tech stack. Specialized in building scalable,
            user-centric digital experiences.
          </p>
        </div>

        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center mb-12 transform transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <a
            href="#projects"
            className="px-8 py-3.5 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-lg font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300"
          >
            View My Work <ArrowRight size={18} />
          </a>
          <a
            href="#contact"
            className="px-8 py-3.5 border border-border/50 rounded-lg font-semibold hover:bg-secondary/30 hover:border-primary/50 transition-all duration-300"
          >
            Get in Touch
          </a>
        </div>

        <div
          className={`flex gap-6 justify-center transform transition-all duration-1000 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              className="p-3 bg-secondary/40 border border-border/50 rounded-lg hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
            >
              <social.icon size={20} />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
