import React, { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));

  function toggleTheme() {
    document.documentElement.classList.toggle('dark', !dark);
    setDark(!dark);
    try {
      localStorage.setItem('portfolio-theme', dark ? 'light' : 'dark');
    } catch {
      // Keep the toggle usable when storage is disabled.
    }
  }

  return (
    <>
      <a className="skip" href="#about">Skip to main content</a>
      <Navbar dark={dark} toggleTheme={toggleTheme} />
      <main className="wrap">
        <About />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
