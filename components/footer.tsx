"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Twitter, Dribbble, Heart } from "lucide-react"
import { useSmoothScroll } from "./smooth-scroll-provider"

const socialLinks = [
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Dribbble, href: "https://dribbble.com", label: "Dribbble" },
]

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
]

export function Footer() {
  const { scrollTo } = useSmoothScroll()

  const handleNavClick = (href: string) => {
    scrollTo(href)
  }

  return (
    <footer className="relative py-16 overflow-hidden">
      {/* Top Border Glow */}
      <div className="absolute top-0 left-0 right-0 h-px">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <motion.a
              href="#home"
              onClick={(e) => { e.preventDefault(); handleNavClick('#home') }}
              className="inline-block text-3xl font-bold text-gradient mb-4"
              whileHover={{ scale: 1.05 }}
            >
              AXIOM
            </motion.a>
            <p className="text-muted-foreground max-w-xs">
              Crafting exceptional digital experiences through innovative 
              code and cutting-edge design.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                    className="text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-2 group"
                    whileHover={{ x: 5 }}
                  >
                    <span className="w-0 h-px bg-primary group-hover:w-4 transition-all" />
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">Connect</h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl glass hover:glow-primary transition-all group"
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} AXIOM. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> and lots of coffee
            </p>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 opacity-10 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, oklch(0.7 0.25 280) 0%, transparent 70%)',
          filter: 'blur(100px)',
        }}
      />
    </footer>
  )
}
