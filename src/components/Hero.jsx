import React from 'react';
import { Download, Mail } from 'lucide-react';

function Hero() {
  return (
    <section id="overview" className="min-h-screen flex items-center justify-center pt-20 pb-16 px-6 md:px-12 bg-transparent relative overflow-hidden">

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">

        <div className="lg:col-span-7 flex flex-col items-start text-left reveal-element">
          <span className="px-3 py-1 text-xs font-semibold tracking-wider border rounded-full font-poppins mb-6 transition-all duration-500 text-accent bg-card border-line">
            Available for Projects & Internships
          </span>
          <h2 className="font-poppins font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-none mb-4 transition-colors duration-500 text-primary">
            Full-stack <span className="text-accent">development</span>
          </h2>
          <h2 className="font-poppins font-semibold text-lg sm:text-xl lg:text-2xl mb-6 transition-colors duration-500 text-secondary">
            Java, Spring Boot & React
          </h2>
          <p className="text-base sm:text-lg leading-relaxed max-w-xl mb-8 transition-colors duration-500 font-medium text-secondary">
            I build web apps for everyday tasks, from finding a roommate with CoLive to planning a trip with wonderHub.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">

            <a
              href="/Divyashish_Negi_Resume.pdf"
              download
              className="px-7 py-3.5 font-poppins text-sm font-semibold rounded-xl flex items-center justify-center gap-2 transition-all duration-300 action"
            >
              Download résumé <Download className="w-4 h-4" />
            </a>

            <a
              href="#contact"

              className="px-7 py-3.5 border font-poppins text-sm font-semibold rounded-xl flex items-center justify-center gap-2 transition-all duration-300 bg-card border-line text-primary hover:text-accent-hover hover:border-accent"
            >
              Get in touch <Mail className="w-4 h-4" />
            </a>
          </div>

        </div>

        <div className="lg:col-span-5 flex justify-center relative reveal-element" style={{ transitionDelay: '200ms' }}>

          <div className="relative w-full max-w-[400px] aspect-square rounded-3xl overflow-hidden transition-all duration-500 border border-line">
            <img src="/hero-illustration.png" alt="Full Stack Coding Illustration" className="w-full h-full object-cover grayscale sepia-[.6]" />
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
