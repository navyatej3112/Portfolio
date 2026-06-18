import { motion } from 'framer-motion'
import { profile } from '../data/profile'
import { SectionHeading } from './SectionHeading'
import { SpotlightCard } from './SpotlightCard'

export function Skills() {
  return (
    <section
      id="skills"
      className="section-padding py-16 md:py-24 px-5 sm:px-6 max-w-5xl mx-auto scroll-mt-20"
      aria-labelledby="skills-heading"
    >
      <SectionHeading
        id="skills-heading"
        eyebrow="Toolbox"
        title="Skills"
        subtitle="Languages, backend, cloud, AI/ML, databases, and quality — grouped for quick scanning."
      />

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {profile.skills.map((group, i) => (
          <motion.div
            key={group.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
          >
            <SpotlightCard className="glass-card card-hover rounded-2xl p-5 h-full">
              <div className="relative z-10">
                <h3 className="text-sm font-semibold text-[var(--color-accent)] mb-3">{group.label}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
