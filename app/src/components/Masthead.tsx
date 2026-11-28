import { NavLink } from 'react-router';
import { GITHUB_URL } from '../content/projects.js';
import { ThemeToggle } from './ThemeToggle.js';
import { ExternalLink } from './ExternalLink.js';

export function Masthead() {
  return (
    <header className="masthead">
      <NavLink className="masthead__brand" to="/" end>
        Chris Bridewell
      </NavLink>
      <span className="masthead__spacer" />
      <nav className="masthead__nav">
        <NavLink to="/" end>
          Projects
        </NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/links">Links</NavLink>
        <ExternalLink href={GITHUB_URL}>GitHub</ExternalLink>
      </nav>
      <ThemeToggle />
    </header>
  );
}
