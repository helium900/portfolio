import React from 'react';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';

function Welcome() {
  return (
    <section id="home" className="min-h-svh flex flex-col items-center justify-center pt-32 pb-28 px-6 text-center relative">
      <div className="max-w-5xl">
        <h1 className="font-poppins font-bold text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.12] text-balance">
          Hi, I’m <span className="text-accent">Divyashish Negi</span>
        </h1>
        <p className="mt-6 mx-auto max-w-xl text-lg sm:text-xl leading-relaxed text-secondary text-balance">
          I’m a full-stack developer building web applications with Java, Spring Boot and React.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4 font-poppins text-sm font-semibold">
          <a href="#projects" className="action px-6 py-4 rounded-xl inline-flex items-center gap-3 transition-colors">
            View my work <ArrowUpRight size={18} />
          </a>
          <a href="/Divyashish_Negi_Resume.pdf" download
            className="px-6 py-4 rounded-xl inline-flex items-center gap-3 border border-line hover:text-accent-hover hover:border-accent transition-colors">
            Download résumé <Download size={17} />
          </a>
        </div>
      </div>
      <a href="#overview" className="absolute bottom-8 flex items-center gap-2 text-secondary hover:text-accent-hover text-sm">
        Scroll down <ArrowDown size={16} />
      </a>
    </section>
  );
}

export default Welcome;
