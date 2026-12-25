import React from 'react';

const education = [
  ['Centre for Development of Advanced Computing (C-DAC)', 'Post Graduate Certificate Programme in Advanced Computing (PGCP-AC)', 'Pursuing'],
  ['Graphic Era Hill University', 'Bachelor of Technology in Computer Science and Engineering', '2022–2026'],
  ['Mohan Lal Dayal Vinay Mandir (MDVM) Parle School', 'Senior Secondary and Secondary Education', '2018–2022'],
];

export default function Education() {
  return (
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
  );
}
