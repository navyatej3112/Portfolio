import { motion } from 'framer-motion'
import { profile } from '../data/profile'
import { SectionHeading } from './SectionHeading'
import { SpotlightCard } from './SpotlightCard'

export function Experience() {
  return (
    <section
      id="experience"
      className="section-padding py-16 md:py-24 px-5 sm:px-6 max-w-5xl mx-auto scroll-mt-20"
      aria-labelledby="experience-heading"
    >
      <SectionHeading
        id="experience-heading"
        eyebrow="Career"
        title="Experience"
        subtitle="Where I've built and shipped."
      />

      <div className="mt-12 relative">
        {/* Timeline line */}
        <div
          className="absolute left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-[var(--color-accent)]/60 via-[var(--color-card-border)] to-transparent"
          aria-hidden="true"
        />

        <ul className="space-y-8" role="list">
          {profile.experience.map((job, i) => (
            <motion.li
              key={`${job.company}-${job.role}`}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative pl-10"
            >
              <span
                className="absolute left-0 top-1 w-6 h-6 rounded-full border-2 border-[var(--color-accent)] bg-[var(--color-bg)] flex items-center justify-center shadow-[0_0_0_4px_var(--color-glow)]"
                aria-hidden="true"
              >
                <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
              </span>
              <SpotlightCard className="glass-card card-hover rounded-2xl p-5 sm:p-6">
                <div className="relative z-10">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold text-[var(--color-fg)]">{job.role}</h3>
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full glass-card text-[var(--color-fg-muted)]">
                      {job.start} – {job.end}
                    </span>
                  </div>
                  <p className="text-[var(--color-accent)] font-medium mt-1">{job.company}</p>
                  <p className="text-sm text-[var(--color-fg-muted)]">{job.location}</p>
                  <ul className="mt-4 space-y-2 list-disc list-inside text-[var(--color-fg-muted)] text-sm section-body marker:text-[var(--color-accent)]">
                    {job.bullets.map((b, j) => (
                      <li key={j}>{b}</li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
