import { Github, Linkedin, Mail } from 'lucide-react';
import { portfolioContent } from '../data/content';

/**
 * Site footer with attribution, quick navigation links, and social icons.
 */
export function Footer() {
  const { personal, social, navigation } = portfolioContent;

  const handleLinkClick = (event, id) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:px-6 md:flex-row lg:px-8">
        <div className="text-center md:text-left">
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            Designed &amp; Developed by {personal.name}.
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {personal.location}
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-4">
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleLinkClick(e, item.id)}
              className="text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)] transition-colors hover:border-violet-500/40 hover:text-violet-500"
          >
            <Linkedin size={16} />
          </a>

          <a
            href={social.email}
            aria-label="Send Email"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)] transition-colors hover:border-blue-500/40 hover:text-blue-500"
          >
            <Mail size={16} />
          </a>

          {social.github && (
            <a
              href={social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)] transition-colors hover:border-violet-500/40 hover:text-[var(--text-primary)]"
            >
              <Github size={16} />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
