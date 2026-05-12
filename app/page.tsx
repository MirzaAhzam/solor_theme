"use client"

import { SmoothScrollProvider } from "@/components/smooth-scroll-provider"
import { CustomCursor } from "@/components/custom-cursor"
import { CosmicBackground } from "@/components/cosmic-background"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ProjectsSection } from "@/components/projects-section"
import { SkillsSection } from "@/components/skills-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <SmoothScrollProvider>
      <CustomCursor />
      <CosmicBackground />
      
      <main className="relative z-10">
        <Navbar />
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
        <Footer />
      </main>
    </SmoothScrollProvider>
  )
}
