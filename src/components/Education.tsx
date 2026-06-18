import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { profile } from '../data/profile'
import { SectionHeading } from './SectionHeading'
import { SpotlightCard } from './SpotlightCard'

export function Education() {
  return (
    <section
      id="education"
      className="section-padding py-16 md:py-24 px-5 sm:px-6 max-w-5xl mx-auto scroll-mt-20"
      aria-labelledby="education-heading"
    >
      <SectionHeading
        id="education-heading"
        eyebrow="Academics"
        title="Education"
        subtitle="Degrees and institutions."
      />

      <div className="mt-10 grid sm:grid-cols-2 gap-5">
        {profile.education.map((edu, i) => (
          <motion.div
            key={`${edu.school}-${edu.degree}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
          >
            <SpotlightCard className="glass-card card-hover rounded-2xl p-5 sm:p-6 flex gap-4 h-full">
              <div className="relative z-10 flex-shrink-0 w-11 h-11 rounded-xl bg-[var(--color-accent)]/15 border border-[var(--color-accent)]/25 flex items-center justify-center" aria-hidden="true">
                <GraduationCap className="text-[var(--color-accent)]" size={20} />
              </div>
              <div className="relative z-10">
                <h3 className="text-lg font-semibold text-[var(--color-fg)]">{edu.degree}</h3>
                <p className="text-[var(--color-accent)] font-medium">{edu.school}</p>
                <p className="text-sm text-[var(--color-fg-muted)] mt-1">
                  {edu.location} · {edu.start} – {edu.end}
                  {edu.gpa != null && ` · GPA ${edu.gpa}`}
                </p>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
