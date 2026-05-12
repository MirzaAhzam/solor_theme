"use client"

import { motion } from "framer-motion"
import { ArrowDown, Github, Linkedin, Twitter } from "lucide-react"
import { useSmoothScroll } from "./smooth-scroll-provider"

const socialLinks = [
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
]

export function HeroSection() {
  const { scrollTo } = useSmoothScroll()

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        {/* Floating Badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
          </span>
          <span className="text-sm text-muted-foreground">Available for new projects</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1 
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <span className="block mb-2 text-foreground">Creative</span>
          <span className="block text-gradient glow-text">Developer</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          Crafting immersive digital experiences through innovative code and 
          cutting-edge design. Building the future, one pixel at a time.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <button
            className="group relative w-full sm:w-auto px-8 py-4 rounded-full overflow-hidden btn-press ripple animate-glow-pulse"
            onClick={() => scrollTo('#projects')}
          >
            <span className="absolute inset-0 bg-gradient-to-r from-primary to-accent animate-gradient-x" />
            <span className="relative z-10 flex items-center justify-center gap-2 text-white font-semibold">
              View My Work
              <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </span>
          </button>

          <button
            className="group relative w-full sm:w-auto px-8 py-4 rounded-full glass hover:bg-white/10 transition-all btn-press ripple"
            onClick={() => scrollTo('#contact')}
          >
            <span className="relative z-10 flex items-center justify-center gap-2 text-foreground font-semibold">
              Get in Touch
            </span>
          </button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          className="flex items-center justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="relative p-3 rounded-full glass hover:glow-primary transition-all hover:scale-110 hover:-translate-y-1 group"
            >
              <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
            </a>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <button
          onClick={() => scrollTo('#about')}
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors animate-bounce"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ArrowDown className="w-5 h-5" />
        </button>
      </motion.div>

      {/* Static Decorative Elements */}
      <div
        className="absolute top-1/4 left-10 w-32 h-32 rounded-full opacity-20 animate-pulse-slow"
        style={{
          background: 'radial-gradient(circle, oklch(0.7 0.25 280) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        className="absolute bottom-1/4 right-10 w-48 h-48 rounded-full opacity-15 animate-pulse-slow"
        style={{
          background: 'radial-gradient(circle, oklch(0.65 0.3 200) 0%, transparent 70%)',
          filter: 'blur(50px)',
          animationDelay: '2s',
        }}
      />
    </section>
  )
}
