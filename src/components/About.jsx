import React from 'react';
import { ArrowDown, Download, ArrowUpRight, CodeXml } from 'lucide-react';
import { Github, Linkedin } from './Icons.jsx';

const profiles = [
  ['GitHub', 'https://github.com/helium900', Github],
  ['LinkedIn', 'https://www.linkedin.com/in/divyashish-negi-72641831b/', Linkedin],
  ['LeetCode', 'https://leetcode.com/u/lighting007/', CodeXml],
];

export default function About() {
  return (
    <section id="about" aria-label="About me">
      <div>
        <p className="role">Full Stack Developer</p>
        <h1>Divyashish Negi<span>.</span></h1>
        <p className="bio">
          I’m a Computer Science graduate pursuing the PGCP-AC at <span className="whitespace-nowrap">C-DAC.</span>{' '}
          <span className="lg:block">I build web applications with Java, Spring Boot and React.</span>
        </p>
        <div className="intro-actions">
          <a className="action" href="#projects">View projects <ArrowDown size={17} /></a>
          <a className="resume-link" href="/Divyashish_Negi_Resume.pdf" download>
            Download résumé <Download size={16} />
          </a>
        </div>
      </div>
      <div className="profiles">
        {profiles.map(([name, url, Icon]) => (
          <a key={name} href={url} target="_blank" rel="noopener noreferrer">
            <Icon size={18} aria-hidden="true" />{name}<ArrowUpRight size={15} />
          </a>
        ))}
      </div>
    </section>
  );
}
