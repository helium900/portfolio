import React, { useEffect, useRef, useState } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';

const sections = ['About', 'Projects', 'Skills', 'Education', 'Contact'];

export default function Navbar({ dark, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const ThemeIcon = dark ? Sun : Moon;

  useEffect(() => {
    if (!open) return;
    function close(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current.focus();
      }
    }
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [open]);

  return (
    <header id="navbar" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <div className="wrap nav-row">
        <a className="brand" aria-label="Divyashish Negi, home" href="#home" onClick={() => setOpen(false)}>
          DN<span>.</span>
        </a>
        <button className="menu" ref={toggle} onClick={() => setOpen(!open)} aria-expanded={open}
          aria-controls="navigation" aria-label={open ? 'Close menu' : 'Open navigation menu'}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Main" className={open ? 'open' : ''}>
          {sections.map(name => (
            <a key={name} href={'#' + name.toLowerCase()} onClick={() => setOpen(false)}>{name}</a>
          ))}
        </nav>
        <button className="theme" onClick={toggleTheme} aria-label="Toggle dark/light theme"
          aria-pressed={dark} title={dark ? 'Light theme' : 'Dark theme'}>
          <ThemeIcon size={20} />
        </button>
      </div>
    </header>
  );
}
