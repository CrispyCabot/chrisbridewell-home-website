import { ExternalLink } from '../../components/ExternalLink.js';
import { adminConfig } from '../config.js';
import { consoleLinks } from '../consoleLinks.js';
import type { AdminPageProps } from './AdminPageProps.js';
import { AppsPanel } from './AppsPanel.js';
import { CostOverview } from './CostOverview.js';

export function AdminPage({ accessToken, email, onSignOut }: AdminPageProps) {
  return (
    <main className="page admin">
      <section className="pagehead">
        <h1>Admin</h1>
        <span className="admin__who">
          {email}
          <button type="button" className="btn-secondary" onClick={onSignOut}>
            Sign out
          </button>
        </span>
      </section>

      <section>
        <div className="pagehead">
          <h2>AWS costs</h2>
        </div>
        {adminConfig.costApiUrl === '' ? (
          <p className="notice">
            The cost report API is not configured for this build. It is read from the SSM parameter
            /core/costs/api-url when the site deploys.
          </p>
        ) : (
          <CostOverview accessToken={accessToken} />
        )}
      </section>

      <section>
        <div className="pagehead">
          <h2>Live apps</h2>
        </div>
        <AppsPanel />
      </section>

      <section>
        <div className="pagehead">
          <h2>Consoles</h2>
        </div>
        <ul className="consolelinks">
          {consoleLinks.map((l) => (
            <li key={l.label}>
              <ExternalLink className="btn-secondary" href={l.href}>
                {l.label}
              </ExternalLink>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
