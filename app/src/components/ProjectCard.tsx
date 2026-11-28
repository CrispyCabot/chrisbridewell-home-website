import type { ProjectCardProps } from './ProjectCardProps.js';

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
        <div className="card__links">
          {project.liveUrl !== undefined && (
            <a className="btn-primary" href={project.liveUrl}>
              Open app
            </a>
          )}
          <a className="btn-secondary" href={project.sourceUrl}>
            Source
          </a>
        </div>
      </div>
    </article>
  );
}
