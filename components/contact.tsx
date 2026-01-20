"use client"

import { useInView } from "@/hooks/use-in-view"
import { Mail, Phone, MapPin, Github, Linkedin, ArrowRight } from "lucide-react"

export default function Contact() {
  const { ref, isInView } = useInView()

  const contacts = [
    { icon: Mail, text: "justusfaby@gmail.com", href: "mailto:justusfaby@gmail.com", label: "Email" },
    { icon: Phone, text: "+91 88700 99067", href: "tel:+918870099067", label: "Phone" },
    { icon: MapPin, text: "Coimbatore, Tamil Nadu", href: "#", label: "Location" },
  ]

  return (
    <section id="contact" ref={ref} className="py-32 px-6 max-w-6xl mx-auto">
      <div
        className={`text-center transform transition-all duration-1000 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="mb-6 inline-flex flex-col items-center">
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-4">Get In Touch</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-3">Let's Work Together</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
        </div>

        <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-12 text-balance">
          I'm always open to discussing new projects and opportunities. Let's create something amazing together.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {contacts.map((contact, idx) => (
            <a
              key={idx}
              href={contact.href}
              className="bg-secondary/30 border border-border/50 rounded-lg p-6 hover:bg-secondary/50 hover:border-primary/50 transition-all duration-300 group"
            >
              <contact.icon className="w-8 h-8 mx-auto mb-4 text-primary group-hover:scale-110 transition-transform" />
              <p className="text-foreground font-semibold text-sm mb-1">{contact.label}</p>
              <p className="text-muted-foreground text-xs">{contact.text}</p>
            </a>
          ))}
        </div>

        <div className="bg-gradient-to-r from-primary to-accent rounded-lg p-10 text-center mb-12">
          <p className="text-primary-foreground mb-6 font-semibold">Ready to start your next project?</p>
          <a
            href="mailto:justusfaby@gmail.com"
            className="inline-flex items-center gap-2 px-8 py-3 bg-primary-foreground text-primary font-semibold rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            Send me an Email
            <ArrowRight size={18} />
          </a>
        </div>

        <div className="mt-12 pt-8 border-t border-border/30">
          <div className="flex justify-center gap-8 mb-6">
            <a
              href="https://github.com"
              aria-label="GitHub"
              className="text-muted-foreground hover:text-primary hover:scale-110 transition-all"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com"
              aria-label="LinkedIn"
              className="text-muted-foreground hover:text-primary hover:scale-110 transition-all"
            >
              <Linkedin size={24} />
            </a>
          </div>
          <p className="text-sm text-muted-foreground">© 2026 Justus Faby Jeyakumar. All rights reserved.</p>
        </div>
      </div>
    </section>
  )
}
