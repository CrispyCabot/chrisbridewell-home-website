# chrisbridewell-home-website

See [README.md](README.md) for layout, stack and the one-time deploy setup.
Follow the global rules in CrispyCabot/agent-rules (CLAUDE.md). Pushing to
`main` deploys automatically once the AWS variable and secret are set.

## Structure

Mirrors household-manager and poster-walls-editor: an npm workspaces repo with
`app/` (React + Vite + react-router) and `infrastructure/` (CDK), deployed by
GitHub Actions through an OIDC role. There is no API; the site is static.

- Routes: `/` (intro, live apps, earlier projects), `/about`, `/links`
  (bookmarks, from `app/src/content/bookmarks.ts`), and a catch-all
  not-found page. CloudFront rewrites 403/404 to `index.html` so client
  routing works on direct loads.
- Content: `app/src/content/projects.ts`. Adding a project means adding an
  entry there; a `liveUrl` adds an "Open app" button.
- Images live in `app/src/assets/` and are imported, so Vite hashes their
  names. The workflow publishes everything except `index.html` with a
  one-year immutable cache, so never put changeable images in `app/public/`.
- Favicon: a "CB" monogram in the accent green on the dark surface. Its
  source is `design/favicon.vectorcraft` (VectorCraft). `index.html` links
  `app/src/assets/favicon.svg` and `apple-touch-icon.png` (180 px), exported
  from it, so Vite hashes them too. To change it, edit the source and re-export:
  `vectorcraft-cli run --in design/favicon.vectorcraft --cmd document.export --params '{"path":"app/src/assets/favicon.svg","minify":true,"decimals":2}'`
  and `vectorcraft-cli convert design/favicon.vectorcraft app/src/assets/apple-touch-icon.png --scale 2.8125`.
- Styling: every colour, font, radius and shadow is a token in
  `app/src/theme/theme.css`, built on household-manager's palette (green
  accent, Inter and Manrope). `styles.css` names no colours. Keep the look
  plain and close to the two apps.
- Themes: dark is the default; light keeps household-manager's warm
  off-white. `app/src/theme/theme.ts` sets `data-theme` on `<html>` before
  render and remembers the masthead toggle's choice in localStorage.
- Every link off the site goes through `components/ExternalLink.tsx`, which
  opens it in a new tab. In-site navigation uses react-router's `NavLink`/`Link`.
- Each TypeScript interface goes in its own file (`Project.ts`,
  `ProjectCardProps.ts`, `BootstrapStackProps.ts`).

## Content rules

- No resume, and no link to one.
- The old site (CrispyCabot/CrispyCabot.github.io, GitHub Pages) is the source
  of the earlier projects, their screenshots, the about page (including the
  Highlands baseball photo) and the links page.

## Infrastructure

- `HomeWebsiteCertificate`: ACM certificate for the names in
  `infrastructure/lib/site-domain.ts`, validated by DNS records added by hand
  at Namecheap. Deployed by CI through `.github/scripts/deploy-certificate.sh`,
  which prints the validation records and skips the rest of the job while the
  certificate is pending, because CloudFormation would otherwise block.
- `HomeWebsite`: S3 bucket (private, OAC) behind CloudFront, serving the site
  domain names with that certificate. Deployed by CI.
- `HomeWebsiteBootstrap`: the `HomeWebsiteGithubDeploy` role. Deployed by hand
  once. It references the account's existing GitHub OIDC provider (owned by
  PosterWallsBootstrap) instead of creating one, which would fail with
  `EntityAlreadyExists`.
- Every resource is tagged `project=chrisbridewell-home-website` and
  `environment=prd`, per chrisbridewell-infrastructure's PRACTICES.md.

## The chrisbridewell.dev domain

DNS for the apex is at Namecheap, not Route 53, and stays there. Subdomains
such as `household-manager.` and `poster-editor.` are delegated from Namecheap
to their own Route 53 zones and are untouched by this repo. The apex reaches
this site through an ALIAS at Namecheap, and `www` through a CNAME, both
pointing at the distribution. Changing the certificate's names replaces the
certificate, and CloudFormation refuses to change an export another stack
imports, so keep the old certificate and its export (`exportValue`) for one
deploy, then remove them in a second. Until those are switched, the old GitHub Pages site keeps
serving the domain.

## Checks

- `npm run typecheck`
- `npm run build`
- `cd infrastructure && npx cdk synth --quiet`
