import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Github } from './Icons.jsx';
import { Hospital, Apartments } from './artwork/City.jsx';
import Trip from './artwork/Trip.jsx';
import { Chat, Todo, Currency, Portfolio } from './artwork/Thumbnails.jsx';

const featured = [
  {
    title: 'LifeLink', repo: 'life-link', artwork: Hospital,
    technologies: ['React', 'Node.js', 'MongoDB', 'Socket.IO'],
    description: 'Find hospital resources and rare blood donors, with real-time updates from hospitals and blood banks.',
  },
  {
    title: 'wonderHub', repo: 'wonderHub', artwork: Trip,
    technologies: ['Java', 'Spring Boot'],
    description: 'Search trips by destination, plan activities and split travel expenses evenly among travelers.',
  },
  {
    title: 'CoLive', repo: 'colive', artwork: Apartments,
    technologies: ['Spring Boot', 'Hibernate', 'MySQL'],
    description: 'Find rooms by location and budget, compare preferences and connect with potential roommates.',
  },
];

const otherProjects = [
  {
    title: 'Chat Application', repo: 'chat-application', artwork: Chat,
    description: 'Real-time messages and image sharing with React and Appwrite.',
  },
  {
    title: 'My Todo', repo: 'my-todo', artwork: Todo,
    description: 'Manage tasks and track completion with React and Recharts.',
  },
  {
    title: 'Currency Converter', repo: 'Currency-Converter', artwork: Currency,
    description: 'Convert currencies using exchange rates from a REST API.',
  },
  {
    title: 'Portfolio', repo: 'portfolio', artwork: Portfolio,
    description: 'My personal website built with React, Tailwind CSS and EmailJS.',
  },
];

function Projects() {
  return (
    <section id="projects" className="py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center font-poppins font-bold text-3xl md:text-4xl tracking-tight mb-4">Featured Projects</h2>
        <div className="w-16 h-1 bg-accent mx-auto rounded-full mb-12" />
        <div className="grid max-w-xl mx-auto lg:max-w-none lg:grid-cols-3 gap-6">
          {featured.map(project => (
            <article key={project.repo} className="panel rounded-2xl overflow-hidden flex flex-col transition-colors">
              <svg viewBox="0 0 480 240" data-scene={project.repo} className="artwork border-b border-line" aria-hidden="true">
                <project.artwork />
              </svg>
              <div className="p-6 flex flex-col grow">
                <h3 className="font-poppins font-semibold text-2xl tracking-tight">{project.title}</h3>
                <p className="mt-3 grow text-secondary leading-relaxed text-[15px]">{project.description}</p>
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
              className="panel flex gap-2 sm:gap-4 items-center p-3 sm:p-4 rounded-xl hover:text-accent-hover transition-colors">
              <div className="w-16 sm:w-28 shrink-0 rounded-lg overflow-hidden border border-line">
                <svg viewBox="0 0 120 90" className="artwork" aria-hidden="true">
                  <circle cx="60" cy="45" r="39" fill="var(--haze)" />
                  <project.artwork />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold break-words">{project.title}</h4>
                <p className="text-sm text-secondary mt-1">{project.description}</p>
              </div>
              <ArrowUpRight className="ml-auto shrink-0 text-accent hidden sm:block" size={19} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
