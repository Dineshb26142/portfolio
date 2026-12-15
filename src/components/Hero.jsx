import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { portfolioContent } from '../data/content';

/**
 * Lightweight typing animation cycling through configured role titles.
 */
function TypingRoles({ roles }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!roles || roles.length === 0) return undefined;
    const currentWord = roles[roleIndex % roles.length];

    let delay = isDeleting ? 45 : 85;
    if (!isDeleting && charCount === currentWord.length) {
      delay = 1600;
    } else if (isDeleting && charCount === 0) {
      delay = 320;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && charCount < currentWord.length) {
        setCharCount((c) => c + 1);
      } else if (!isDeleting && charCount === currentWord.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setIsDeleting(false);
        setRoleIndex((idx) => (idx + 1) % roles.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charCount, isDeleting, roleIndex, roles]);

  const displayed = roles[roleIndex % roles.length]?.slice(0, charCount) || '';

  return (
    <span className="inline-flex items-center font-semibold text-violet-600 dark:text-violet-300">
      <span>{displayed}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-6 w-0.5 animate-pulse bg-violet-500"
      />
    </span>
  );
}

/**
 * Full-screen Hero section with profile avatar, animated roles, and primary CTAs.
 */
export function Hero() {
  const { personal, social, hero } = portfolioContent;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4.25rem)] items-center overflow-hidden py-16 sm:py-24"
    >
      {/* Subtle Ambient Background Orbs + Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-grid opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-violet-600/20 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-blue-600/20 blur-[110px]"
      />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col-reverse items-center gap-12 px-4 sm:px-6 lg:flex-row lg:justify-between lg:px-8">
        {/* Left Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl text-center lg:text-left"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-700 dark:text-violet-300">
            <MapPin size={14} aria-hidden="true" />
            <span>{personal.location}</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-[var(--text-primary)]">
            {hero.greeting}{' '}
            <span className="gradient-text">{personal.name}</span>
          </h1>

          <p className="mt-4 text-lg font-medium text-[var(--text-secondary)] sm:text-xl">
            {hero.headline}
          </p>

          <div className="mt-2 min-h-[2rem] text-base sm:text-lg">
            <span className="text-[var(--text-muted)]">Focused on </span>
            <TypingRoles roles={hero.typingRoles} />
          </div>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] mx-auto lg:mx-0">
            {hero.tagline}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="inline-flex items-center gap-2 rounded-xl gradient-bg px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-all hover:opacity-95 hover:-translate-y-0.5 cursor-pointer"
            >
              <span>View My Projects</span>
              <ArrowRight size={17} />
            </button>

            <a
              href={personal.resumeUrl}
              download={personal.resumeFileName}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all hover:border-violet-500/50 hover:-translate-y-0.5"
            >
              <Download size={17} />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-2 rounded-xl border border-violet-500/35 bg-violet-500/10 px-5 py-3 text-sm font-semibold text-violet-700 dark:text-violet-300 transition-all hover:bg-violet-500/20 hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Contact Me</span>
            </button>
          </div>

          {/* Social Links */}
          <div className="mt-7 flex items-center justify-center gap-3 lg:justify-start">
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Dinesh B on LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)] transition-all hover:border-violet-500/50 hover:text-violet-500 hover:-translate-y-0.5"
            >
              <Linkedin size={19} />
            </a>

            <a
              href={social.email}
              aria-label="Email Dinesh B"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)] transition-all hover:border-blue-500/50 hover:text-blue-500 hover:-translate-y-0.5"
            >
              <Mail size={19} />
            </a>

            {social.github && (
              <a
                href={social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dinesh B on GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)] transition-all hover:border-violet-500/50 hover:text-[var(--text-primary)] hover:-translate-y-0.5"
              >
                <Github size={19} />
              </a>
            )}
          </div>
        </motion.div>

        {/* Right Profile Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative flex items-center justify-center"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-full bg-gradient-to-tr from-violet-600/35 to-blue-500/35 blur-2xl"
          />
          <div className="relative rounded-full p-1.5 gradient-bg shadow-2xl shadow-violet-500/25">
            <div className="overflow-hidden rounded-full bg-[var(--bg-secondary)] h-52 w-52 sm:h-64 sm:w-64 lg:h-72 lg:w-72">
              <img
                src={personal.profileImage}
                alt={personal.profileAlt}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
