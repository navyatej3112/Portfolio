import { motion } from 'framer-motion'
import { Mail, MapPin, Github, Linkedin } from 'lucide-react'
import { profile } from '../data/profile'

export function Contact() {
  return (
    <section
      id="contact"
      className="section-padding py-16 md:py-24 px-5 sm:px-6 max-w-5xl mx-auto scroll-mt-20"
      aria-labelledby="contact-heading"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden glass-strong rounded-3xl p-8 sm:p-12 max-w-2xl mx-auto text-center"
      >
        <div
          className="absolute inset-x-0 -top-24 h-48 bg-[radial-gradient(ellipse_at_center,var(--color-glow),transparent_70%)] pointer-events-none"
          aria-hidden="true"
        />
        <span className="eyebrow justify-center">Let&apos;s talk</span>
        <h2 id="contact-heading" className="section-title mt-3 text-3xl sm:text-4xl font-bold gradient-text">
          Get in touch
        </h2>
        <p className="mt-3 text-[var(--color-fg-muted)] section-body max-w-md mx-auto">
          Open to roles starting Summer 2026. Happy to chat about backend, full-stack, or ML systems.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
          <a href={`mailto:${profile.email}`} className="btn btn-primary">
            <Mail size={18} /> Email me
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            <Linkedin size={18} /> LinkedIn
          </a>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            <Github size={18} /> GitHub
          </a>
        </div>
        <p className="mt-7 text-sm text-[var(--color-fg-muted)] flex items-center justify-center gap-1.5">
          <MapPin size={14} /> {profile.location}
        </p>
      </motion.div>
    </section>
  )
}
