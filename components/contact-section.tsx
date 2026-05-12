"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Send, Mail, MapPin, Clock, ArrowRight, Check } from "lucide-react"

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@axiom.dev",
    href: "mailto:hello@axiom.dev",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "San Francisco, CA",
    href: "#",
  },
  {
    icon: Clock,
    label: "Availability",
    value: "Mon - Fri, 9am - 6pm PST",
    href: "#",
  },
]

export function ContactSection() {
  const headerRef = useRef<HTMLDivElement>(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" })
  const formRef = useRef<HTMLFormElement>(null)
  const isFormInView = useInView(formRef, { once: true, margin: "-50px" })
  
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormState({ name: "", email: "", message: "" })
    
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  return (
    <section
      id="contact"
      className="relative py-32 overflow-hidden"
    >
      {/* Background */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          background: 'radial-gradient(ellipse at bottom, oklch(0.7 0.25 280 / 0.2) 0%, transparent 70%)',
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
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-sm text-muted-foreground uppercase tracking-wider">Get in Touch</span>
          </motion.div>

          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="text-foreground">{"Let's"} Work </span>
            <span className="text-gradient">Together</span>
          </motion.h2>

          <motion.p
            className="max-w-2xl mx-auto text-lg text-muted-foreground"
            initial={{ opacity: 0, y: 30 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Have a project in mind? {"I'd"} love to hear about it. Send me a message and 
            {"let's"} create something amazing together.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <motion.div
            className="lg:col-span-2 space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={isHeaderInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {contactInfo.map((info, index) => (
              <motion.a
                key={info.label}
                href={info.href}
                className="group flex items-start gap-4 p-4 rounded-xl glass hover:glow-primary transition-all hover:scale-[1.02] hover:translate-x-2 active:scale-[0.98] btn-press mobile-card"
                initial={{ opacity: 0, y: 20 }}
                animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
              >
                <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <info.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{info.label}</p>
                  <p className="text-foreground font-medium group-hover:text-gradient transition-all">
                    {info.value}
                  </p>
                </div>
              </motion.a>
            ))}

            {/* Decorative Element */}
            <motion.div
              className="relative p-6 rounded-2xl glass overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.7 }}
            >
              <div className="relative z-10">
                <h4 className="text-lg font-semibold text-foreground mb-2">
                  Open for Opportunities
                </h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Currently accepting new projects and collaborations. 
                  {"Let's"} build something extraordinary.
                </p>
                <div className="flex items-center gap-2 text-primary">
                  <span className="text-sm font-medium">View Resume</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
              
              <div 
                className="absolute top-0 right-0 w-32 h-32 opacity-30"
                style={{
                  background: 'radial-gradient(circle, oklch(0.7 0.25 280) 0%, transparent 70%)',
                  filter: 'blur(30px)',
                }}
              />
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            className="lg:col-span-3 space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={isFormInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <div className="grid sm:grid-cols-2 gap-6">
              {/* Name Field */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                animate={isFormInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <label className="block text-sm font-medium text-foreground mb-2">
                  Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField(null)}
                    className="w-full px-4 py-3 rounded-xl glass border border-border focus:border-primary bg-transparent text-foreground placeholder:text-muted-foreground outline-none transition-all"
                    style={{
                      boxShadow: focusedField === "name" ? '0 0 20px oklch(0.7 0.25 280 / 0.3)' : 'none',
                    }}
                    placeholder="John Doe"
                    required
                  />
                </div>
              </motion.div>

              {/* Email Field */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                animate={isFormInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    className="w-full px-4 py-3 rounded-xl glass border border-border focus:border-primary bg-transparent text-foreground placeholder:text-muted-foreground outline-none transition-all"
                    style={{
                      boxShadow: focusedField === "email" ? '0 0 20px oklch(0.7 0.25 280 / 0.3)' : 'none',
                    }}
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </motion.div>
            </div>

            {/* Message Field */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              animate={isFormInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              <label className="block text-sm font-medium text-foreground mb-2">
                Message
              </label>
              <div className="relative">
                <textarea
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  onFocus={() => setFocusedField("message")}
                  onBlur={() => setFocusedField(null)}
                  className="w-full px-4 py-3 rounded-xl glass border border-border focus:border-primary bg-transparent text-foreground placeholder:text-muted-foreground outline-none transition-all resize-none min-h-[150px]"
                  style={{
                    boxShadow: focusedField === "message" ? '0 0 20px oklch(0.7 0.25 280 / 0.3)' : 'none',
                  }}
                  placeholder="Tell me about your project..."
                  required
                />
              </div>
            </motion.div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isSubmitting || isSubmitted}
              className="group relative w-full py-4 rounded-xl overflow-hidden disabled:opacity-70 transition-all hover:scale-[1.02] active:scale-[0.98] btn-press ripple"
              initial={{ opacity: 0, y: 20 }}
              animate={isFormInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.4 }}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-primary to-accent animate-gradient-x" />

              <span className="relative z-10 flex items-center justify-center gap-2 text-white font-semibold">
                {isSubmitted ? (
                  <>
                    <Check className="w-5 h-5" />
                    Message Sent!
                  </>
                ) : isSubmitting ? (
                  <>
                    <Send className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </span>
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
