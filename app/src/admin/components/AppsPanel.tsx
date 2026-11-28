import { ExternalLink } from '../../components/ExternalLink.js';
import { adminApps } from '../apps.js';

export function AppsPanel() {
  return (
    <div className="appgrid">
      {adminApps.map((app) => (
        <article key={app.project} className="card appcard">
          <div className="card__body">
            <h3>{app.name}</h3>
            <p className="appcard__tag">
              project tag <code>{app.project}</code>
            </p>
            <div className="card__links">
              {app.liveUrl !== undefined && (
                <ExternalLink className="btn-primary" href={app.liveUrl}>
                  Open
                </ExternalLink>
              )}
              <ExternalLink className="btn-secondary" href={app.sourceUrl}>
                Repo
              </ExternalLink>
              <ExternalLink className="btn-secondary" href={`${app.sourceUrl}/actions`}>
                Deploys
              </ExternalLink>
              {app.analyticsUrl !== undefined && (
                <ExternalLink className="btn-secondary" href={app.analyticsUrl}>
                  Analytics
                </ExternalLink>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
