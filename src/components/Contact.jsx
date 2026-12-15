import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { portfolioContent } from '../data/content';
import { SectionHeading } from './SectionHeading';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Contact section with direct contact cards and validated contact form.
 * Uses Formspree when configured in content.js, otherwise offers clear
 * configuration instructions + a pre-filled email app fallback.
 */
export function Contact() {
  const { contact, personal, social } = portfolioContent;

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formState.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formState.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(formState.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formState.subject.trim()) {
      nextErrors.subject = 'Please enter a subject.';
    }
    if (!formState.message.trim() || formState.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      formState.subject.trim() || `Portfolio Inquiry from ${formState.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\n${formState.message.trim()}`
    );
    return `mailto:${personal.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    if (!contact.formspreeEndpoint) {
      setStatus({
        type: 'unconfigured',
        text: 'Form endpoint is not configured yet. Add your Formspree endpoint in src/data/content.js, or click "Open in Email App" below to send directly.',
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', text: '' });

    try {
      const response = await fetch(contact.formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formState),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setStatus({
        type: 'success',
        text: 'Thank you! Your message has been sent successfully.',
      });
      setFormState({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus({
        type: 'error',
        text: 'Could not send message right now. Please try emailing directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const contactItems = [
    {
      label: 'Email',
      value: personal.email,
      href: `mailto:${personal.email}`,
      icon: Mail,
    },
    {
      label: 'Phone',
      value: personal.phone,
      href: `tel:${personal.phone}`,
      icon: Phone,
    },
    {
      label: 'Location',
      value: personal.location,
      href: null,
      icon: MapPin,
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/dinesh-b-6923303b1',
      href: social.linkedin,
      icon: Linkedin,
      external: true,
    },
  ];

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title={contact.heading}
          subtitle={contact.description}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            {contactItems.map((item) => {
              const Icon = item.icon;
              const inner = (
                <div className="glass-card flex items-center gap-4 rounded-2xl p-5 transition-all duration-200 hover:border-violet-500/40">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl gradient-bg text-white shadow-md shadow-violet-500/20">
                    <Icon size={19} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-[var(--text-primary)]">
                      {item.value}
                    </p>
                  </div>
                </div>
              );

              if (!item.href) return <div key={item.label}>{inner}</div>;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="block"
                >
                  {inner}
                </a>
              );
            })}
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7 space-y-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={formState.name}
                  onChange={handleChange('name')}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-violet-500 focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={formState.email}
                  onChange={handleChange('email')}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-violet-500 focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={formState.subject}
                onChange={handleChange('subject')}
                placeholder="Internship / Software Development Opportunity"
                aria-invalid={Boolean(errors.subject)}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-violet-500 focus:outline-none"
              />
              {errors.subject && (
                <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={formState.message}
                onChange={handleChange('message')}
                placeholder="Write your message here..."
                aria-invalid={Boolean(errors.message)}
                className="w-full resize-y rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-violet-500 focus:outline-none"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
              )}
            </div>

            {status.type !== 'idle' && (
              <div
                role="status"
                className={`rounded-xl border p-4 text-xs leading-relaxed ${
                  status.type === 'success'
                    ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    : status.type === 'unconfigured'
                      ? 'border-amber-500/35 bg-amber-500/10 text-amber-800 dark:text-amber-200'
                      : 'border-rose-500/35 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {status.type === 'success' ? (
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
                  ) : (
                    <AlertCircle size={16} className="mt-0.5 shrink-0" />
                  )}
                  <div className="space-y-2">
                    <p>{status.text}</p>
                    {status.type === 'unconfigured' && (
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/20 px-3 py-1.5 font-semibold text-amber-900 dark:text-amber-100 hover:bg-amber-500/30"
                      >
                        <Mail size={14} />
                        <span>Open in Email App</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl gradient-bg px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-all hover:opacity-95 disabled:opacity-60 cursor-pointer"
            >
              <Send size={16} />
              <span>{submitting ? 'Sending...' : 'Send Message'}</span>
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
