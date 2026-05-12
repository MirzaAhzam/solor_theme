"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { ExternalLink, Github, ArrowUpRight } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    id: 1,
    title: "Neural Interface",
    category: "AI / Machine Learning",
    description: "An advanced AI-powered platform for real-time data analysis and predictive modeling with stunning visualizations.",
    image: "/projects/neural-interface.jpg",
    technologies: ["React", "Python", "TensorFlow", "WebGL"],
    color: "oklch(0.7 0.25 280)",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 2,
    title: "Quantum Dashboard",
    category: "Web Application",
    description: "A futuristic dashboard with real-time analytics, stunning charts, and immersive 3D data visualizations.",
    image: "/projects/quantum-dashboard.jpg",
    technologies: ["Next.js", "Three.js", "D3.js", "Tailwind"],
    color: "oklch(0.65 0.3 200)",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 3,
    title: "Nexus Platform",
    category: "SaaS Platform",
    description: "A comprehensive SaaS solution for team collaboration with real-time features and seamless integrations.",
    image: "/projects/nexus-platform.jpg",
    technologies: ["TypeScript", "Node.js", "PostgreSQL", "Redis"],
    color: "oklch(0.7 0.2 30)",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 4,
    title: "Cosmos Explorer",
    category: "Interactive Experience",
    description: "An immersive 3D space exploration experience built with cutting-edge WebGL and real astronomical data.",
    image: "/projects/cosmos-explorer.jpg",
    technologies: ["Three.js", "React", "GSAP", "WebGL"],
    color: "oklch(0.55 0.2 320)",
    liveUrl: "#",
    githubUrl: "#",
  },
]

export function ProjectsSection() {
  const headerRef = useRef<HTMLDivElement>(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" })
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  return (
    <section
      id="projects"
      className="relative py-32 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute top-1/4 right-0 w-96 h-96 opacity-20"
          style={{
            background: 'radial-gradient(circle, oklch(0.65 0.3 200 / 0.3) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
        <div 
          className="absolute bottom-1/4 left-0 w-96 h-96 opacity-20"
          style={{
            background: 'radial-gradient(circle, oklch(0.7 0.25 280 / 0.3) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div ref={headerRef} className="text-center mb-20">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-sm text-muted-foreground uppercase tracking-wider">Featured Work</span>
          </motion.div>

          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="text-foreground">Selected </span>
            <span className="text-gradient">Projects</span>
          </motion.h2>

          <motion.p
            className="max-w-2xl mx-auto text-lg text-muted-foreground"
            initial={{ opacity: 0, y: 30 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            A curated collection of my most impactful work, showcasing innovation, 
            design excellence, and technical expertise.
          </motion.p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isHovered={hoveredProject === project.id}
              onHover={() => setHoveredProject(project.id)}
              onLeave={() => setHoveredProject(null)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

interface ProjectCardProps {
  project: typeof projects[0]
  index: number
  isHovered: boolean
  onHover: () => void
  onLeave: () => void
}

function ProjectCard({ project, index, isHovered, onHover, onLeave }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(cardRef, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={cardRef}
      className="group relative"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <div
        className="relative rounded-2xl overflow-hidden glass mobile-card transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
      >
        {/* Image Container */}
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Image Overlay */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent z-10 transition-opacity duration-300"
            style={{ opacity: isHovered ? 0.6 : 0.85 }}
          />

          {/* Floating Elements */}
          <div
            className="absolute inset-0 z-20 flex items-center justify-center transition-opacity duration-300"
            style={{ opacity: isHovered ? 1 : 0 }}
          >
            <div className="flex gap-4">
              <a
                href={project.liveUrl}
                className="p-4 rounded-full glass hover:glow-primary transition-all hover:scale-110 active:scale-95 btn-press"
              >
                <ExternalLink className="w-6 h-6 text-white" />
              </a>
              <a
                href={project.githubUrl}
                className="p-4 rounded-full glass hover:glow-primary transition-all hover:scale-110 active:scale-95 btn-press"
              >
                <Github className="w-6 h-6 text-white" />
              </a>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="relative p-6">
          {/* Category */}
          <span
            className="inline-block text-xs font-medium uppercase tracking-wider mb-3"
            style={{ color: project.color }}
          >
            {project.category}
          </span>

          {/* Title */}
          <h3 className="text-2xl font-bold text-foreground mb-3 flex items-center gap-2 group-hover:text-gradient transition-all">
            {project.title}
            <ArrowUpRight 
              className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1 group-hover:-translate-y-1" 
            />
          </h3>

          {/* Description */}
          <p className="text-muted-foreground mb-4 line-clamp-2">
            {project.description}
          </p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, i) => (
              <span
                key={tech}
                className="px-3 py-1 text-xs font-medium rounded-full glass text-muted-foreground hover:text-foreground transition-colors"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
