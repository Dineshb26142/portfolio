import { motion } from 'framer-motion';

/**
 * Consistent section heading with eyebrow, title, and optional subtitle.
 */
export function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45 }}
      className="mb-12 text-center"
    >
      {eyebrow && (
        <span className="inline-block rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-300 mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-[var(--text-primary)]">
        {title}
      </h2>
      <div className="mx-auto mt-3 h-1 w-16 rounded-full gradient-bg" />
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-base text-[var(--text-secondary)]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
