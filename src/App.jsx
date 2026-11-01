import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Preloader from './components/Preloader'
import CircularCursor from './components/CircularCursor'
import FlowingBackgroundOrb from './components/FlowingBackgroundOrb'
import { AnimatePresence, motion } from 'framer-motion'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  const [loading, setLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved) return saved === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
      document.body.style.backgroundColor = '#09090b';
      localStorage.setItem('portfolio-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
      document.body.style.backgroundColor = '#ffffff';
      localStorage.setItem('portfolio-theme', 'light');
    }
  }, [isDarkMode]);

  return (
    <div className="min-h-screen">
      <FlowingBackgroundOrb />
      <CircularCursor />
      <AnimatePresence>

        {loading && (
          <motion.div
            key="loader-wrapper"
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="fixed inset-0 z-[9999]"
          >
            <Preloader onComplete={() => setLoading(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10">
        <Navbar isDark={isDarkMode} toggleTheme={toggleTheme} />
        <div id="hero"><Hero /></div>
        <About />
        <Skills />
        <Experience />
        <Projects />

        <Contact />
      </main>
    </div>
  )
}

export default App
