'use client';

import { MotionConfig } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { navLinks, profile } from '@/data/portfolio';
import { About } from './About';
import { BackToTop } from './BackToTop';
import { ContactCta } from './ContactCta';
import { ExperienceAndSkills } from './ExperienceAndSkills';
import { Footer } from './Footer';
import { Hero } from './Hero';
import { Navbar } from './Navbar';
import { Projects } from './Projects';
import { ResumeModal } from './ResumeModal';
import { Toast } from './Toast';

export function PortfolioApp() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter((el): el is Element => el !== null);

    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = profile.email;
      temp.setAttribute('readonly', '');
      temp.style.position = 'absolute';
      temp.style.left = '-9999px';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      temp.remove();
    }

    setEmailCopied(true);
    setToastVisible(true);

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setEmailCopied(false);
      setToastVisible(false);
    }, 2400);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar activeSection={activeSection} onOpenResume={() => setResumeOpen(true)} />
      <Hero
        onOpenResume={() => setResumeOpen(true)}
        onCopyEmail={handleCopyEmail}
        emailCopied={emailCopied}
      />
      <main id="main-content" className="no-print">
        <About />
        <Projects />
        <ExperienceAndSkills />
        <ContactCta />
      </main>
      <Footer />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <Toast
        visible={toastVisible}
        message="Email address copied to clipboard!"
        onClose={() => setToastVisible(false)}
      />
      <BackToTop />
    </MotionConfig>
  );
}
