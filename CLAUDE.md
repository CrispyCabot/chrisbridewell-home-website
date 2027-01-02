# chrisbridewell-home-website

See [README.md](README.md) for layout, stack and the one-time deploy setup.
Follow the global rules in CrispyCabot/agent-rules (CLAUDE.md). Pushing to
`main` deploys automatically once the AWS variable and secret are set.

## Structure

Mirrors household-manager and poster-walls-editor: an npm workspaces repo with
`app/` (React + Vite + react-router) and `infrastructure/` (CDK), deployed by
GitHub Actions through an OIDC role. The site is static; the only API it
calls is the cost report API that chrisbridewell-infrastructure owns.

- Routes: `/` (intro, live apps, earlier projects), `/projects/:slug` (demo
  pages, see below), `/about`, `/links`
  (bookmarks, from `app/src/content/bookmarks.ts`), `/privacy`, `/terms`,
  `/refunds` and `/copyright` (see "Legal pages" below), and a catch-all
  not-found page, plus the unlinked `/admin` page (see below). CloudFront rewrites 403/404 to `index.html` so client
  routing works on direct loads.
- Content: `app/src/content/projects.ts`. Adding a project means adding an
  entry there; a `liveUrl` adds an "Open app" button and a `sourceUrl` a
  "Source" button (leave it out for a private repo).
- Demo projects: an app nobody else can use (Calorie Counter) gets a
  `demoPath` instead of a `liveUrl`, and its card's "See the demo" button opens
  `/projects/<slug>` on this site (`routes/ProjectDemoPage.tsx`, lazy-loaded).
  The page's text, features and screens come from a `ProjectDemo` in
  `app/src/content/demos/`, listed in `projectDemos.ts`. Each screen is a static
  HTML snapshot of the real app, rendered with sample data, shown by
  `components/ScreenPreview.tsx` inside a shadow root with the app's own
  stylesheet (`app.css` beside the snapshots: the app's CSS with `:root` as
  `:host`, `body` as `.screen` and its dark colours fixed), so the two
  stylesheets don't clash. Snapshots don't respond to clicks. To refresh them,
  render the app's routes to HTML again with sample data and replace the files.
- Android pre-release: the Household Manager, Collectible Catalog, Photo Swiper
  and Poster Walls Editor cards show an
  "Android pre-release" box with three steps: join the shared testers Google
  Group, opt in on the app's Google Play closed testing page, and install from
  its Play listing. The URLs live in
  `app/src/content/androidTestingLinks.ts`; an empty string hides that link,
  and the box is hidden while both are empty. Another app gets it by adding an
  entry there and setting `androidTesting` on its project.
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

## Admin page

`/admin` is a private overview of the live apps and their AWS costs. It is not
linked from the masthead and sets `noindex`.

- Code lives in `app/src/admin/` and is lazy-loaded from `main.tsx`, so the
  sign-in library stays out of the public bundle.
- Sign-in uses `@chrisbridewell/auth` (installed from the `auth-v<version>`
  release tarball of chrisbridewell-infrastructure) against the shared Cognito
  pool. This repo only adds its own app client (`constructs/auth.ts`), reading
  the pool id from SSM `/core/auth/user-pool-id`.
- Only users in the Cognito `admin` group see the page. The client check is for
  display; the cost API enforces the group itself.
- Costs come from the cost report API (`GET /costs`, `POST /costs/refresh`) in
  chrisbridewell-infrastructure, which caches Cost Explorer data daily. Costs are
  split by the `project` tag; untagged spend shows as "Untagged".
- `app/src/admin/apps.ts` lists the apps shown on the page. Its ids must match
  each app's `project` tag value. A new app gets an entry there.
- Build-time config comes from `VITE_USER_POOL_ID`, `VITE_USER_POOL_CLIENT_ID`
  and `VITE_COST_API_URL`, which the deploy workflow reads from the stack
  outputs and SSM `/core/costs/api-url`. Locally, put them in `app/.env.local`.
- Chart series colours are the `--series-*` tokens in `theme.css`.

## Legal pages

`/terms` (`Terms.tsx`), `/refunds` (`Refunds.tsx`), `/copyright`
(`Copyright.tsx`) and `/privacy` (`Privacy.tsx`) in `app/src/routes/` are
shared by every app on chrisbridewell.dev and linked from the site footer and
from each app. The published pages are the source of truth; their first drafts
are in CrispyCabot/chrisbridewell-app-monetization `docs/site-pages/`.

- Change the effective date on a page whenever its text changes.
- The seller's postal address (`components/PostalAddress.tsx`) and support
  email (`components/SupportEmail.tsx`) are shared by the terms, the copyright
  page and the privacy policy. The copyright page's designated agent must match
  the US Copyright Office DMCA registration exactly.
- When another app starts charging, add its plan to the terms' "Paid plans"
  section and its billing data to the privacy policy.

## Privacy policy

`/privacy` (`app/src/routes/Privacy.tsx`) is the one privacy policy for every
app on chrisbridewell.dev, linked from the footer and used as each Google Play
listing's privacy policy URL. Its source draft and the checklist for changing
it live in CrispyCabot/chrisbridewell-app-monetization
(`docs/play-store/privacy-policy.md`).

- When an app's data handling changes, or a new app launches, update its
  section and the effective date.
- Keep the `delete-your-account` section id stable; the Play listings use
  `/privacy#delete-your-account` as the data deletion URL.
- Each app's signed-out deletion page is listed in
  `app/src/content/deleteAccountPages.ts`; a new app gets an entry there.

## Content rules

- No resume, and no link to one.
- The old site (CrispyCabot/CrispyCabot.github.io, GitHub Pages) is the source
  of the earlier projects, their screenshots, the about page (including the
  Highlands baseball photo) and the links page.

## Infrastructure

- `HomeWebsiteCertificate`: ACM certificate for the names in
  `infrastructure/lib/site-domain.ts`, validated by DNS records in the
  `chrisbridewell.dev` zone in chrisbridewell-infrastructure. Deployed by CI through `.github/scripts/deploy-certificate.sh`,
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

DNS is the `chrisbridewell.dev` Route 53 zone in chrisbridewell-infrastructure
(`infrastructure/lib/domains/`), not this repo. Subdomains such as
`household-manager.` and `poster-editor.` are delegated from that zone to their
own Route 53 zones. The apex reaches this site through an alias record in
that zone and `www` through a CNAME, both pointing at the distribution. Changing the certificate's names replaces the
certificate, and CloudFormation refuses to change an export another stack
imports, so keep the old certificate and its export (`exportValue`) for one
deploy, then remove them in a second. Until those are switched, the old GitHub Pages site keeps
serving the domain.

## Checks

- `npm run typecheck`
- `npm run build`
- `cd infrastructure && npx cdk synth --quiet`

## Analytics

Google Analytics runs behind an opt-in consent banner from `@chrisbridewell/analytics`
(chrisbridewell-infrastructure `packages/analytics`), wired in
`app/src/components/Analytics.tsx`. It is off unless the `GA_MEASUREMENT_ID`
Actions variable is set; the deploy passes it as `VITE_GA_MEASUREMENT_ID`.
Only the public routes in `SCREENS` are logged, never `/admin`. The footer's
Cookie settings button reopens the banner. The shared privacy policy's
"Analytics and cookies" section (`#analytics`) covers every app; keep it
current when an app's analytics change.
