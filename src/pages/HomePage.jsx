import { useMemo } from 'react';
import { portfolioContent } from '../data/content';
import { useTheme } from '../hooks/useTheme';
import { useActiveSection } from '../hooks/useActiveSection';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Skills } from '../components/Skills';
import { TimelineSection } from '../components/TimelineSection';
import { Projects } from '../components/Projects';
import { Certifications } from '../components/Certifications';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';
import { ScrollToTop } from '../components/ScrollToTop';

/**
 * Main portfolio page assembling all sections with active scroll tracking.
 */
export function HomePage() {
  const { theme, toggleTheme } = useTheme();
  const sectionIds = useMemo(
    () => portfolioContent.navigation.map((item) => item.id),
    []
  );
  const activeSection = useActiveSection(sectionIds);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main>
        <Hero />
        <About />
        <Skills />
        <TimelineSection
          id="experience"
          eyebrow="Work History"
          title={portfolioContent.experience.heading}
          subtitle={portfolioContent.experience.subheading}
          items={portfolioContent.experience.items}
          variant="experience"
        />
        <Projects />
        <Certifications />
        <TimelineSection
          id="education"
          eyebrow="Academic Background"
          title={portfolioContent.education.heading}
          subtitle={portfolioContent.education.subheading}
          items={portfolioContent.education.items}
          variant="education"
        />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
