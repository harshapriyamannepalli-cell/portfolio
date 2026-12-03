import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Interests from './components/Interests';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackgroundEffects from './components/BackgroundEffects';
import { FadeIn } from './components/MotionReveal';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme');
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    root.style.colorScheme = theme;
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    const sections = ['hero', 'about', 'skills', 'interests', 'projects', 'education', 'certifications', 'contact'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      for (let i = sections.length - 1; i >= 0; i--) {
        const id = sections[i];
        const el = document.getElementById(id);
        if (el && scrollPosition >= el.offsetTop) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-slate-50 text-slate-900 dark:bg-[#060812] dark:text-slate-100 transition-colors duration-200">
        <BackgroundEffects />

        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar
            activeSection={activeSection}
            theme={theme}
            onToggleTheme={toggleTheme}
          />

          <main className="flex-grow">
            <Hero />

            <FadeIn>
              <About />
            </FadeIn>

            <FadeIn>
              <Skills />
            </FadeIn>

            <FadeIn>
              <Interests />
            </FadeIn>

            <FadeIn>
              <Projects />
            </FadeIn>

            <FadeIn>
              <Education />
            </FadeIn>

            <FadeIn>
              <Certifications />
            </FadeIn>

            <FadeIn>
              <Contact />
            </FadeIn>
          </main>

          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
