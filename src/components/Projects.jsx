import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Github } from './Icons.jsx';

const featured = [
  {
    title: 'LifeLink', repo: 'life-link',
    technologies: ['React', 'Node.js', 'MongoDB', 'Socket.IO'],
    description: 'Find hospital resources and rare blood donors, with real-time updates from hospitals and blood banks.',
  },
  {
    title: 'wonderHub', repo: 'wonderHub',
    technologies: ['Java', 'Spring Boot', 'JSP', 'H2'],
    description: 'Search trips by destination, plan activities and split travel expenses evenly among travelers.',
  },
  {
    title: 'CoLive', repo: 'colive',
    technologies: ['Spring Boot', 'Hibernate', 'MySQL', 'JSP'],
    description: 'Find rooms by location and budget, compare preferences and connect with potential roommates.',
  },
];

const otherProjects = [
  {
    title: 'Chat Application', repo: 'chat-application',
    image: 'Screenshot 2026-05-22 235140.png',
    description: 'Real-time messages and image sharing with React and Appwrite.',
  },
  {
    title: 'My Todo', repo: 'my-todo',
    image: 'Screenshot 2026-05-22 213928.png',
    description: 'Manage tasks and track completion with React and Recharts.',
  },
  {
    title: 'Currency Converter', repo: 'Currency-Converter',
    image: 'Screenshot 2026-05-22 215039.png',
    description: 'Convert currencies using exchange rates from a REST API.',
  },
  {
    title: 'Portfolio', repo: 'portfolio',
    description: 'My personal website built with React, Tailwind CSS and EmailJS.',
  },
];

function ProjectArtwork({ repo }) {
  return (
    <svg viewBox="0 0 360 144" aria-hidden="true"
      className="bg-page text-accent w-full border-b border-line" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="180" cy="72" r="58" fill="var(--card)" stroke="var(--line)" />
      {repo === 'life-link' && <>
        <path d="M180 111 C166 101 137 80 137 59 C137 35 164 28 180 49 C196 28 223 35 223 59 C223 80 194 101 180 111Z"/>
        <path d="M0 74 H157 L165 65 L174 87 L185 54 L194 78 L201 74 H360" strokeWidth="2.6"/>
      </>}
      {repo === 'wonderHub' && <>
        <circle cx="201" cy="53" r="13"/>
        <path d="M0 101 H90 L129 67 L143 78 M116 101 L171 41 L210 88 M188 101 L233 72 L271 101 H360"/>
        <path d="M150 64 L164 61 L173 69 L181 59 L192 67 M137 101 H182 M217 101 H260"/>
        <path d="M144 132 Q116 120 169 117 T199 101" strokeDasharray="5 6"/>
      </>}
      {repo === 'colive' && <>
        <path d="M0 103 H138 V64 L166 41 L194 64 V103 H222 V52 H181 M138 103 H194 M130 70 L166 39 L202 70 M157 103 V78 H175 V103 M206 69 H212 M206 80 H212 M222 103 H360"/>
        <path d="M112 103 V85 M244 103 V85 M166 58 V66 M162 62 H170"/>
        <ellipse cx="112" cy="80" rx="8" ry="13"/><ellipse cx="244" cy="80" rx="8" ry="13"/>
      </>}
    </svg>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center font-poppins font-bold text-3xl md:text-4xl tracking-tight mb-4">Featured Projects</h2>
        <div className="w-16 h-1 bg-accent mx-auto rounded-full mb-12" />
        <div className="grid md:grid-cols-3 gap-6">
          {featured.map(project => (
            <article key={project.repo} className="panel rounded-2xl overflow-hidden flex flex-col transition-colors">
              <ProjectArtwork repo={project.repo} />
              <div className="p-6 flex flex-col grow">
                <h3 className="font-poppins font-semibold text-2xl tracking-tight">{project.title}</h3>
                <p className="mt-3 text-secondary leading-relaxed text-[15px]">{project.description}</p>
                <ul className="mt-5 mb-7 flex flex-wrap gap-2">
                  {project.technologies.map(tech => (
                    <li key={tech} className="bg-page text-secondary px-2 py-1 rounded-md text-xs">{tech}</li>
                  ))}
                </ul>
                <a href={'https://github.com/helium900/' + project.repo} target="_blank" rel="noopener noreferrer"
                  aria-label={'View ' + project.title + ' on GitHub'}
                  className="action mt-auto py-3 px-2 rounded-lg flex justify-center items-center gap-2 font-medium text-sm transition-colors">
                  <Github className="w-4 h-4" /> View on GitHub
                </a>
              </div>
            </article>
          ))}
        </div>
        <h3 className="font-poppins font-semibold text-xl mt-14 mb-5">More projects</h3>
        <div className="grid lg:grid-cols-2 gap-4">
          {otherProjects.map(project => (
            <a key={project.repo} href={'https://github.com/helium900/' + project.repo}
              target="_blank" rel="noopener noreferrer"
              className="panel flex gap-4 items-center p-4 rounded-xl hover:text-accent-hover transition-colors">
              {project.image ? (
                <img className="hidden sm:block w-28 h-20 object-cover rounded-lg" loading="lazy" src={project.image} alt="" />
              ) : (
                <span className="hidden sm:grid place-items-center w-28 h-20 shrink-0 bg-page text-accent font-poppins font-bold text-3xl rounded-lg">DN</span>
              )}
              <div>
                <h4 className="font-semibold">{project.title}</h4>
                <p className="text-sm text-secondary mt-1">{project.description}</p>
              </div>
              <ArrowUpRight className="ml-auto shrink-0 text-accent" size={19} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
