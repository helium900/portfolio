import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const education = [
  ['Centre for Development of Advanced Computing (C-DAC)', 'Post Graduate Certificate Programme in Advanced Computing (PGCP-AC)', 'Pursuing'],
  ['Graphic Era Hill University', 'Bachelor of Technology in Computer Science and Engineering', '2022–2026'],
  ['Mohan Lal Dayal Vinay Mandir (MDVM) Parle School', 'Senior Secondary and Secondary Education', '2018–2022'],
];

const certificates = [
  ['C++ and Java Training Crash Course', 'UC-ddc0e123-1c04-427d-9a70-d90732970dcb'],
  ['Programming using C & Data Structures from Basic to Advanced', 'UC-499ed631-a411-4a25-87f0-a9e8a7c54950'],
  ['The Complete Full-Stack JavaScript Course', 'UC-38c80e08-739c-432b-972d-de265ece8279'],
];

export default function Education() {
  return (
    <>
      <section id="education" className="split">
        <h2>Education</h2>
        <ul className="education-list">
          {education.map(([name, course, dates]) => (
            <li key={name}>
              <h3>{name}</h3>
              <span>{dates}</span>
              <p>{course}</p>
            </li>
          ))}
        </ul>
      </section>
      <section id="certifications" className="split">
        <h2>Certifications</h2>
        <ul className="cert-list">
          {certificates.map(([name, id]) => (
            <li key={id}>
              <a href={'https://www.udemy.com/certificate/' + id + '/'} target="_blank" rel="noopener noreferrer">
                {name}<ArrowUpRight size={18} />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
