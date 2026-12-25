import React from 'react';
import { Braces, PanelsTopLeft, Database, Wrench, Server } from 'lucide-react';

const skills = [
  [Braces, 'Languages', 'Java, JavaScript, SQL'],
  [PanelsTopLeft, 'Frontend', 'React, HTML, CSS, Tailwind CSS'],
  [Server, 'Backend', 'Spring Boot, Spring MVC, Hibernate, Node.js, REST APIs'],
  [Database, 'Data', 'MySQL, MongoDB, Appwrite'],
  [Wrench, 'Tools', 'Git, GitHub, Maven, Postman, Eclipse, VS Code'],
];

export default function Skills() {
  return (
    <section id="skills" className="split">
      <h2>Technical skills</h2>
      <dl className="skills-list">
        {skills.map(([Icon, name, tools]) => (
          <div key={name}>
            <dt><Icon size={18} aria-hidden="true" />{name}</dt>
            <dd>{tools}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
