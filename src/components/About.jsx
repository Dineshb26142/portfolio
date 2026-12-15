import { motion } from 'framer-motion';
import { GraduationCap, Languages, Target } from 'lucide-react';
import { portfolioContent } from '../data/content';
import { SectionHeading } from './SectionHeading';

/**
 * About Me section featuring professional summary, career objective,
 * languages, and academic highlights.
 */
export function About() {
  const { about, personal } = portfolioContent;

  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Introduction"
          title={about.heading}
          subtitle={about.subheading}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Narrative & Objective */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7 flex flex-col justify-between gap-6"
          >
            <div>
              <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3">
                Computer Science &amp; Engineering (AI &amp; ML)
              </h3>
              <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                {about.summary}
              </p>
            </div>

            <div className="rounded-xl border border-violet-500/25 bg-violet-500/5 p-5">
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-violet-600 dark:text-violet-300">
                <Target size={17} aria-hidden="true" />
                <span>{about.objectiveTitle}</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {about.objective}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-muted)]">
                <Languages size={16} aria-hidden="true" />
                Languages:
              </span>
              {personal.languages.map((lang) => (
                <span
                  key={lang}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 text-xs font-semibold text-[var(--text-primary)]"
                >
                  {lang}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Academic Snapshot */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4"
          >
            <div className="glass-card rounded-2xl p-6 flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl gradient-bg text-white shadow-md shadow-violet-500/20">
                <GraduationCap size={20} />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-300">
                  Current Degree
                </p>
                <h4 className="mt-1 text-base font-bold text-[var(--text-primary)]">
                  B.E. Computer Science and Engineering (AI &amp; ML)
                </h4>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  DMI College of Engineering, Chennai
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {about.highlights.slice(2).map((item) => (
                <div
                  key={item.label}
                  className="glass-card rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-1"
                >
                  <p className="text-xs font-medium text-[var(--text-muted)]">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-lg font-bold gradient-text">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="glass-card rounded-2xl p-5 sm:col-span-2 lg:col-span-1">
              <p className="text-xs font-medium text-[var(--text-muted)]">
                Focus Areas
              </p>
              <p className="mt-1.5 text-sm font-medium leading-relaxed text-[var(--text-secondary)]">
                Practical software development, clean debugging habits, database fundamentals, and applying AI/ML concepts to real-world workflows.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
