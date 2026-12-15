import { motion } from 'framer-motion';
import { Award, BadgeCheck, Database, Layers, Trophy } from 'lucide-react';
import { portfolioContent } from '../data/content';
import { SectionHeading } from './SectionHeading';

const CERT_ICONS = {
  Database,
  Layers,
  Award,
  Trophy,
  BadgeCheck,
};

/**
 * Certifications and Achievements responsive card grid.
 */
export function Certifications() {
  const { certifications } = portfolioContent;

  return (
    <section id="certifications" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials"
          title={certifications.heading}
          subtitle={certifications.subheading}
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.items.map((cert, idx) => {
            const Icon = CERT_ICONS[cert.icon] || Award;

            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-card flex flex-col justify-between rounded-2xl p-6 transition-all duration-200 hover:border-violet-500/45 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl gradient-bg text-white shadow-md shadow-violet-500/20">
                      <Icon size={20} />
                    </div>
                    <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                      {cert.category}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold leading-snug text-[var(--text-primary)]">
                    {cert.title}
                  </h3>
                </div>

                <p className="mt-3 text-sm font-medium text-violet-600 dark:text-violet-300">
                  {cert.issuer}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
