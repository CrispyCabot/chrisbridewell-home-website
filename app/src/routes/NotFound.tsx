import { Link } from 'react-router';

export function NotFound() {
  return (
    <main className="page page--narrow">
      <h1>Page not found</h1>
      <p>
        <Link to="/">Back to projects</Link>
      </p>
    </main>
  );
}
