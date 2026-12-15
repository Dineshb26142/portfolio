import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Database, Globe } from 'lucide-react';
import { portfolioContent } from '../data/content';
import { SectionHeading } from './SectionHeading';

const ICON_MAP = {
  Code2,
  Database,
  Globe,
  BrainCircuit,
};

/**
 * Categorized Technical Skills grid with progress-style visual indicators
 * (without invented proficiency percentages).
 */
export function Skills() {
  const { skills } = portfolioContent;

  return (
    <section id="skills" className="py-20 sm:py-24 bg-[var(--bg-secondary)]/50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Capabilities"
          title={skills.heading}
          subtitle={skills.subheading}
        />

        <div className="grid gap-6 md:grid-cols-2">
          {skills.categories.map((category, idx) => {
            const Icon = ICON_MAP[category.icon] || Code2;

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-card group rounded-2xl p-6 sm:p-7 transition-all duration-200 hover:border-violet-500/40 hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl gradient-bg text-white shadow-md shadow-violet-500/20">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[var(--text-primary)]">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Progress-style visual tracks (qualitative, no fabricated numbers) */}
                <div className="mt-6 space-y-3">
                  {category.items.map((skillName) => (
                    <div key={skillName} className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-[var(--text-primary)]">
                          {skillName}
                        </span>
                        <span className="h-2 w-2 rounded-full bg-violet-500/80" />
                      </div>
                      <div
                        aria-hidden="true"
                        className="h-1.5 w-full overflow-hidden rounded-full bg-slate-500/15"
                      >
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.65, ease: 'easeOut' }}
                          style={{ originX: 0 }}
                          className="h-full w-full rounded-full bg-gradient-to-r from-violet-500/80 via-indigo-500/80 to-blue-500/80"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
