import React, { useEffect, useState } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';

const sections = ['About', 'Skills', 'Projects', 'Contact'];

function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const ThemeIcon = theme === 'dark' ? Sun : Moon;

  useEffect(() => {
    if (!open) return;
    const close = event => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [open]);

  return (
    <header id="navbar" className="fixed inset-x-0 top-0 z-50 bg-page border-b border-line">
      <div className="h-20 px-5 md:px-12 flex items-center gap-3 md:gap-9">
        <a href="#home" onClick={() => setOpen(false)}
          className="mr-auto font-poppins font-bold text-lg md:text-2xl tracking-tight hover:text-accent-hover">
          Divyashish Negi<span className="text-accent">.</span>
        </a>
        <nav id="navigation" aria-label="Main"
          className={(open ? 'flex' : 'hidden') + ' absolute inset-x-0 top-full flex-col gap-6 bg-page p-6 border-b border-line md:border-0 md:p-0 md:static md:flex md:flex-row md:gap-8 font-poppins font-medium'}>
          {sections.map(name => (
            <a key={name} href={'#' + name.toLowerCase()} onClick={() => setOpen(false)}
              className="hover:text-accent-hover transition-colors">{name}</a>
          ))}
        </nav>
        <button onClick={toggleTheme} aria-label="Toggle dark/light theme" aria-pressed={theme === 'dark'}
          className="rounded-full border border-line p-2.5 text-accent hover:bg-card hover:text-accent-hover">
          <ThemeIcon size={19} />
        </button>
        <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="navigation"
          className="md:hidden p-1 hover:text-accent-hover" aria-label={open ? 'Close menu' : 'Open navigation menu'}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
