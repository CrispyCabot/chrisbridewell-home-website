import { Link } from 'react-router';
import type { ProjectCardProps } from './ProjectCardProps.js';
import { AndroidTestingLinks } from './AndroidTestingLinks.js';
import { ExternalLink } from './ExternalLink.js';

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="card">
      {project.image !== undefined && (
        <img className="card__image" src={project.image} alt={project.imageAlt ?? ''} loading="lazy" />
      )}
      <div className="card__body">
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <ul className="tags">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        {project.androidTesting !== undefined && <AndroidTestingLinks testing={project.androidTesting} />}
        <div className="card__links">
          {project.liveUrl !== undefined && (
            <ExternalLink className="btn-primary" href={project.liveUrl}>
              Open app
            </ExternalLink>
          )}
          {project.demoPath !== undefined && (
            <Link className="btn-primary" to={project.demoPath}>
              See the demo
            </Link>
          )}
          {project.sourceUrl !== undefined && (
            <ExternalLink className="btn-secondary" href={project.sourceUrl}>
              Source
            </ExternalLink>
          )}
        </div>
      </div>
    </article>
  );
}
