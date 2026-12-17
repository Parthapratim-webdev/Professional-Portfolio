import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import About from './components/About';
import Achievements from './components/Achievements';
import BackToTop from './components/BackToTop';
import BackgroundFX from './components/BackgroundFX';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import Education from './components/Education';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import PlaceholderModal from './components/PlaceholderModal';
import Projects from './components/Projects';
import Skills from './components/Skills';
import { NAV_ITEMS } from './data/portfolioData';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [placeholderNotice, setPlaceholderNotice] = useState(null);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: 0.01,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [loading]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0D0705] text-[#FAF5F2]">
        <AnimatePresence>
          {loading && <Loader onComplete={() => setLoading(false)} />}
        </AnimatePresence>

        <CustomCursor />
        <BackgroundFX />
        <Navbar activeSection={activeSection} />

        <main>
          <Hero onPlaceholderClick={setPlaceholderNotice} />
          <About />
          <Skills />
          <Projects onPlaceholderClick={setPlaceholderNotice} />
          <Achievements />
          <Education />
          <Contact onPlaceholderClick={setPlaceholderNotice} />
        </main>

        <Footer />
        <BackToTop />

        <PlaceholderModal
          notice={placeholderNotice}
          onClose={() => setPlaceholderNotice(null)}
        />
      </div>
    </MotionConfig>
  );
}
