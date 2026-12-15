import { motion } from 'framer-motion';
import { Briefcase, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

/**
 * Reusable vertical timeline section for Internship Experience and Education.
 */
export function TimelineSection({ id, eyebrow, title, subtitle, items, variant }) {
  const Icon = variant === 'education' ? GraduationCap : Briefcase;

  return (
    <section
      id={id}
      className={`py-20 sm:py-24 ${
        variant === 'education' ? 'bg-[var(--bg-secondary)]/50' : ''
      }`}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />

        <div className="relative pl-8 sm:pl-10">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute left-3.5 top-2 bottom-2 w-0.5 bg-gradient-to-b from-violet-500 via-blue-500 to-transparent sm:left-4"
          />

          <div className="space-y-8">
            {items.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative"
              >
                {/* Timeline Node */}
                <div className="absolute -left-8 top-6 flex h-7 w-7 items-center justify-center rounded-full gradient-bg text-white shadow-md shadow-violet-500/30 sm:-left-10 sm:h-8 sm:w-8">
                  <Icon size={15} />
                </div>

                <div className="glass-card rounded-2xl p-6 sm:p-7 transition-all duration-200 hover:border-violet-500/40">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                        {variant === 'education' ? item.degree : item.role}
                      </h3>
                      <p className="mt-1 text-base font-semibold text-violet-600 dark:text-violet-300">
                        {variant === 'education'
                          ? item.institution
                          : item.organization}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-700 dark:text-violet-300">
                        <Calendar size={13} aria-hidden="true" />
                        {item.period}
                      </span>
                      {item.location && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
                          <MapPin size={13} aria-hidden="true" />
                          {item.location}
                        </span>
                      )}
                    </div>
                  </div>

                  {variant === 'education' ? (
                    <p className="mt-3 inline-block rounded-lg border border-blue-500/25 bg-blue-500/10 px-3 py-1 text-sm font-semibold text-blue-600 dark:text-blue-300">
                      {item.details}
                    </p>
                  ) : (
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.responsibilities.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
