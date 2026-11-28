import { bookmarkGroups } from '../content/bookmarks.js';
import { ExternalLink } from '../components/ExternalLink.js';

export function Links() {
  return (
    <main className="page page--narrow">
      <div className="intro">
        <h1>Links</h1>
        <p className="intro__lede">Links I use often. A glorified bookmarks page, so feel free to explore.</p>
      </div>

      {bookmarkGroups.map((group) => (
        <section key={group.title} className="linkgroup">
          <h2>{group.title}</h2>
          <p>{group.description}</p>
          <ul>
            {group.bookmarks.map((b) => (
              <li key={b.url}>
                <ExternalLink href={b.url}>{b.label}</ExternalLink>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
