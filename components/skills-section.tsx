"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "React", level: 95 },
      { name: "Next.js", level: 92 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Three.js", level: 80 },
    ],
    color: "oklch(0.7 0.25 280)",
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 90 },
      { name: "Python", level: 85 },
      { name: "PostgreSQL", level: 88 },
      { name: "GraphQL", level: 82 },
      { name: "Redis", level: 78 },
    ],
    color: "oklch(0.65 0.3 200)",
  },
  {
    title: "Tools & Design",
    skills: [
      { name: "Git", level: 92 },
      { name: "Docker", level: 85 },
      { name: "Figma", level: 88 },
      { name: "AWS", level: 80 },
      { name: "CI/CD", level: 85 },
    ],
    color: "oklch(0.7 0.2 30)",
  },
]

const technologies = [
  "React", "Next.js", "TypeScript", "Node.js", "Python", "PostgreSQL",
  "MongoDB", "GraphQL", "Tailwind", "Three.js", "GSAP", "Framer Motion",
  "Docker", "AWS", "Vercel", "Figma", "Git", "Redis",
]

export function SkillsSection() {
  const headerRef = useRef<HTMLDivElement>(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" })

  return (
    <section
      id="skills"
      className="relative py-32 overflow-hidden"
    >
      {/* Background */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: 'radial-gradient(ellipse at center, oklch(0.15 0.04 280) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div ref={headerRef} className="text-center mb-20">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-muted-foreground uppercase tracking-wider">Expertise</span>
          </motion.div>

          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="text-foreground">Skills & </span>
            <span className="text-gradient">Technologies</span>
          </motion.h2>

          <motion.p
            className="max-w-2xl mx-auto text-lg text-muted-foreground"
            initial={{ opacity: 0, y: 30 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            A comprehensive toolkit of modern technologies and frameworks 
            to bring any vision to life.
          </motion.p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {skillCategories.map((category, categoryIndex) => (
            <SkillCategory
              key={category.title}
              category={category}
              index={categoryIndex}
            />
          ))}
        </div>

        {/* Scrolling Tech Tags - CSS Animation */}
        <div className="relative overflow-hidden py-8">
          <div className="flex gap-4 animate-scroll-x">
            {[...technologies, ...technologies].map((tech, index) => (
              <span
                key={`${tech}-${index}`}
                className="px-6 py-3 rounded-full glass text-muted-foreground whitespace-nowrap hover:text-foreground hover:glow-primary transition-all hover:scale-105"
              >
                {tech}
              </span>
            ))}
          </div>
          
          {/* Gradient Masks */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent pointer-events-none z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent pointer-events-none z-10" />
        </div>
      </div>
    </section>
  )
}

interface SkillCategoryProps {
  category: typeof skillCategories[0]
  index: number
}

function SkillCategory({ category, index }: SkillCategoryProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(cardRef, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={cardRef}
      className="relative p-6 rounded-2xl glass gradient-border"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      {/* Category Title */}
      <h3 
        className="text-xl font-bold mb-6"
        style={{ color: category.color }}
      >
        {category.title}
      </h3>

      {/* Skills */}
      <div className="space-y-5">
        {category.skills.map((skill, skillIndex) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.2 + skillIndex * 0.05 }}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-foreground">{skill.name}</span>
              <span className="text-xs text-muted-foreground">{skill.level}%</span>
            </div>
            
            {/* Progress Bar */}
            <div className="relative h-2 rounded-full bg-secondary overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${category.color}, ${category.color.replace('0.7', '0.5')})`,
                }}
                initial={{ width: 0 }}
                animate={isInView ? { width: `${skill.level}%` } : {}}
                transition={{ duration: 0.8, delay: 0.3 + skillIndex * 0.05, ease: "easeOut" }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Background Glow */}
      <div 
        className="absolute top-0 right-0 w-32 h-32 opacity-20 pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${category.color} 0%, transparent 70%)`,
          filter: 'blur(30px)',
        }}
      />
    </motion.div>
  )
}
