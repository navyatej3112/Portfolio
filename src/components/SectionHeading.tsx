import { motion } from 'framer-motion'

/**
 * Consistent section header: small eyebrow label + gradient title + optional subtitle.
 * Keeps every section visually part of one system.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  id,
}: {
  eyebrow: string
  title: string
  subtitle?: string
  /** id for the <h2> so the section's aria-labelledby resolves */
  id: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
    >
      <span className="eyebrow">
        <span className="h-px w-6 bg-[var(--color-accent)]/60" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 id={id} className="section-title mt-3 text-3xl sm:text-4xl font-bold text-[var(--color-fg)]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-[var(--color-fg-muted)] section-body">{subtitle}</p>
      )}
    </motion.div>
  )
}
