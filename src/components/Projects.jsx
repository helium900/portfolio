import React, { useRef, useState } from 'react';
import { ArrowUpRight, Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react';
import { Github } from './Icons.jsx';

const projects = [
  {
    title: 'LifeLink', repo: 'life-link', image: 'lifelink',
    alt: 'LifeLink home page with hospital bed and blood bank search options',
    stack: ['React', 'Node.js', 'MongoDB', 'Socket.IO'],
    description: 'I built a search tool for hospital beds and blood units. Hospitals and blood banks can update availability, and patients see changes in real time.',
  },
  {
    title: 'wonderHub', repo: 'wonderHub', image: 'wonderhub',
    alt: 'A sample Manali trip showing dates, budget, members and planning tools',
    stack: ['Java', 'Spring Boot'],
    description: 'Travelers can find trips, request to join and plan activities. I added a check for overlapping plans and an expense tracker that shows each person’s share.',
  },
  {
    title: 'CoLive', repo: 'colive', image: 'colive',
    alt: 'CoLive search filters and three sample room listings with monthly rent',
    stack: ['Spring Boot', 'Hibernate', 'MySQL'],
    description: 'I added filters for location and monthly rent, along with roommate profiles. People can compare preferences and share contact details once both agree to connect.',
  },
];

const more = [
  {
    title: 'Chat Application', repo: 'chat-application', image: '/projects/chat.png',
    description: 'Real-time messaging and image sharing',
  },
  {
    title: 'My Todo', repo: 'my-todo', image: '/Screenshot 2026-05-22 213928.png',
    description: 'Task lists and progress charts',
  },
  {
    title: 'Currency Converter', repo: 'Currency-Converter', image: '/Screenshot 2026-05-22 215039.png',
    description: 'Currency conversion using exchange rates',
  },
  {
    title: 'Portfolio', repo: 'portfolio', image: '/projects/portfolio.png',
    description: 'The React site you’re viewing now',
  },
];

function Preview({ project }) {
  const dialog = useRef(null);
  const [zoomed, setZoomed] = useState(false);
  const ZoomIcon = zoomed ? ZoomOut : ZoomIn;
  const src = '/projects/' + project.image + '.png';
  return (
    <>
      <button className={'preview ' + project.image} type="button"
        aria-label={'Enlarge ' + project.title + ' screenshot'} aria-haspopup="dialog"
        onClick={() => dialog.current.showModal()}>
        <img src={src} alt={project.alt} width="1200" height={project.image === 'wonderhub' ? 744 : 880} />
        <Maximize2 size={16} aria-hidden="true" />
      </button>
      <dialog ref={dialog} onClose={() => setZoomed(false)} aria-label={project.title + ' screenshot'}
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div className="preview-heading">
          <strong>{project.title}</strong>
          <button className="zoom-toggle" aria-label={zoomed ? 'Fit screenshot' : 'Zoom in'}
            onClick={() => setZoomed(!zoomed)}><ZoomIcon size={20} /></button>
          <button aria-label="Close screenshot" onClick={() => dialog.current.close()}><X size={22} /></button>
        </div>
        <div className={zoomed ? 'image-scroll zoomed' : 'image-scroll'} tabIndex={zoomed ? 0 : -1}>
          <img src={src} alt={project.alt} />
        </div>
      </dialog>
    </>
  );
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-heading">
        <h2>Selected projects</h2>
        <a href="https://github.com/helium900?tab=repositories" target="_blank" rel="noopener noreferrer">
          All repositories <ArrowUpRight size={16} />
        </a>
      </div>
      {projects.map(project => (
        <article key={project.repo}>
          <Preview project={project} />
          <div className="project-copy">
            <h3>{project.title}</h3>
            <ul className="stack">{project.stack.map(name => <li key={name}>{name}</li>)}</ul>
            <p>{project.description}</p>
            <a href={'https://github.com/helium900/' + project.repo} target="_blank" rel="noopener noreferrer"
              aria-label={'View ' + project.title + ' on GitHub'}>
              <Github size={18} /> View on GitHub <ArrowUpRight size={16} />
            </a>
          </div>
        </article>
      ))}
      <div className="more" id="more-projects">
        <h3>More projects</h3>
        <div className="more-grid">
          {more.map(({ title, repo, image, description }) => (
            <a key={repo} href={'https://github.com/helium900/' + repo} target="_blank" rel="noopener noreferrer"
              aria-label={'View ' + title + ' on GitHub'}>
              <img src={image} loading="lazy" alt="" />
              <span>
                <strong>{title}</strong>
                <span className="summary">{description}</span>
              </span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
