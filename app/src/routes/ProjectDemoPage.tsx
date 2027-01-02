import { useParams } from 'react-router';
import { ScreenPreview } from '../components/ScreenPreview.js';
import { projectDemos } from '../content/demos/projectDemos.js';
import { NotFound } from './NotFound.js';

export default function ProjectDemoPage() {
  const { slug } = useParams();
  const demo = projectDemos.find((d) => d.slug === slug);
  if (demo === undefined) return <NotFound />;

  return (
    <main className="page">
      <section className="intro">
        <h1>{demo.name}</h1>
        {demo.intro.map((paragraph) => (
          <p key={paragraph} className="intro__lede">
            {paragraph}
          </p>
        ))}
        <p className="demo__note">{demo.note}</p>
        <ul className="tags">
          {demo.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </section>

      <section>
        <div className="pagehead">
          <h2>Screens</h2>
        </div>
        <div className="demo__screens">
          {demo.screens.map((screen) => (
            <figure key={screen.title} className="demo__screen">
              <ScreenPreview css={demo.screensCss} html={screen.html} label={`${demo.name}: ${screen.title} screen`} />
              <figcaption>
                <strong>{screen.title}</strong> {screen.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section>
        <div className="pagehead">
          <h2>What it does</h2>
        </div>
        <div className="cardgrid">
          {demo.features.map((feature) => (
            <article key={feature.title} className="card">
              <div className="card__body">
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
