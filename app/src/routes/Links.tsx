import { bookmarkGroups } from '../content/bookmarks.js';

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
                <a href={b.url}>{b.label}</a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
