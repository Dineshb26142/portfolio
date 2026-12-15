import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Info } from 'lucide-react';
import { portfolioContent } from '../data/content';
import { SectionHeading } from './SectionHeading';

/**
 * Projects showcase with unique illustrations, verified tags,
 * and configurable GitHub / Live Demo buttons.
 */
export function Projects() {
  const { projects } = portfolioContent;
  const [noticeId, setNoticeId] = useState(null);

  return (
    <section id="projects" className="py-20 sm:py-24 bg-[var(--bg-secondary)]/50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title={projects.heading}
          subtitle={projects.subheading}
        />

        <div className="grid gap-8 md:grid-cols-2">
          {projects.items.map((project, idx) => {
            const hasGithub = Boolean(project.githubUrl);
            const hasDemo = Boolean(project.demoUrl);
            const showingNotice = noticeId === project.id;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-card group flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:border-violet-500/45 hover:-translate-y-1.5"
              >
                {/* Project Illustration */}
                <div className="relative aspect-video overflow-hidden border-b border-[var(--border-subtle)] bg-[#090d1c]">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="text-xl font-bold text-[var(--text-primary)]">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-violet-500/25 bg-violet-500/10 px-2.5 py-1 text-xs font-medium text-violet-700 dark:text-violet-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Configurable Action Buttons */}
                  <div className="mt-6 pt-4 border-t border-[var(--border-subtle)]">
                    <div className="flex flex-wrap items-center gap-3">
                      {hasGithub ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-violet-500/50"
                        >
                          <Github size={15} />
                          <span>GitHub</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setNoticeId(showingNotice ? null : project.id)
                          }
                          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-violet-500/40 hover:text-[var(--text-primary)] cursor-pointer"
                        >
                          <Github size={15} />
                          <span>GitHub</span>
                        </button>
                      )}

                      {hasDemo ? (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl gradient-bg px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-violet-500/25 transition-opacity hover:opacity-90"
                        >
                          <ExternalLink size={15} />
                          <span>Live Demo</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setNoticeId(showingNotice ? null : project.id)
                          }
                          className="inline-flex items-center gap-2 rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-700 dark:text-violet-300 transition-colors hover:bg-violet-500/20 cursor-pointer"
                        >
                          <ExternalLink size={15} />
                          <span>Live Demo</span>
                        </button>
                      )}
                    </div>

                    {showingNotice && (
                      <p className="mt-3 flex items-start gap-1.5 text-xs text-[var(--text-muted)]">
                        <Info size={14} className="mt-0.5 shrink-0 text-violet-400" />
                        <span>
                          Placeholder link — add the real <code>githubUrl</code> or{' '}
                          <code>demoUrl</code> in <code>src/data/content.js</code>.
                        </span>
                      </p>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
