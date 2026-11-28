import { ProjectCard } from '../components/ProjectCard.js';
import { earlierProjects, GITHUB_URL, liveApps } from '../content/projects.js';
import { ExternalLink } from '../components/ExternalLink.js';

export function Home() {
  return (
    <main className="page">
      <section className="intro">
        <h1>Hi, I'm Chris Bridewell.</h1>
        <p className="intro__lede">
          I'm a software developer. In my spare time I build small web apps, mostly for my own
          household, and three of them are live for anyone to use.
        </p>
      </section>

      <section>
        <div className="pagehead">
          <h2>Live apps</h2>
        </div>
        <div className="cardgrid cardgrid--wide">
          {liveApps.map((p) => (
            <ProjectCard key={p.name} project={p} />
          ))}
        </div>
      </section>

      <section>
        <div className="pagehead">
          <h2>Earlier projects</h2>
          <ExternalLink href={GITHUB_URL}>More on GitHub</ExternalLink>
        </div>
        <div className="cardgrid">
          {earlierProjects.map((p) => (
            <ProjectCard key={p.name} project={p} />
          ))}
        </div>
      </section>
    </main>
  );
}
