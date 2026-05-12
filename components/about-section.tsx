"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Code2, Palette, Zap, Globe } from "lucide-react"

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing elegant, maintainable code that scales",
  },
  {
    icon: Palette,
    title: "Design Focus",
    description: "Creating visually stunning user experiences",
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Optimizing for speed and efficiency",
  },
  {
    icon: Globe,
    title: "Full Stack",
    description: "End-to-end development expertise",
  },
]

const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "50+", label: "Projects Completed" },
  { value: "30+", label: "Happy Clients" },
  { value: "99%", label: "Success Rate" },
]

export function AboutSection() {
  const contentRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(contentRef, { once: true, margin: "-100px" })

  return (
    <section
      id="about"
      className="relative py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div ref={contentRef} className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            {/* Section Label */}
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm text-muted-foreground uppercase tracking-wider">About Me</span>
            </motion.div>

            {/* Heading */}
            <motion.h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span className="text-foreground">Transforming ideas into </span>
              <span className="text-gradient">digital reality</span>
            </motion.h2>

            {/* Description */}
            <motion.p
              className="text-lg text-muted-foreground mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {"I'm a passionate full-stack developer with a keen eye for design and a love for creating seamless user experiences. With expertise spanning modern frameworks and cutting-edge technologies, I bring visions to life through code."}
            </motion.p>

            <motion.p
              className="text-lg text-muted-foreground mb-12 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              When {"I'm"} not coding, you can find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community.
            </motion.p>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-4 gap-6"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-gradient mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Content - Highlights Grid */}
          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                className="group relative p-6 rounded-2xl glass gradient-border overflow-hidden transition-transform hover:scale-[1.02] hover:-translate-y-1"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              >
                {/* Icon */}
                <div className="relative w-12 h-12 rounded-xl glass flex items-center justify-center mb-4 group-hover:glow-primary transition-all">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>

                {/* Content */}
                <h3 className="relative text-lg font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="relative text-sm text-muted-foreground">
                  {item.description}
                </p>

                {/* Corner Accent */}
                <div className="absolute top-0 right-0 w-20 h-20 opacity-20">
                  <div 
                    className="absolute inset-0"
                    style={{
                      background: 'radial-gradient(circle at 100% 0%, oklch(0.7 0.25 280) 0%, transparent 70%)',
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Background Accent */}
      <div 
        className="absolute top-1/2 left-0 w-1/2 h-96 -translate-y-1/2 opacity-30 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at left, oklch(0.7 0.25 280 / 0.2) 0%, transparent 70%)',
          filter: 'blur(100px)',
        }}
      />
    </section>
  )
}
