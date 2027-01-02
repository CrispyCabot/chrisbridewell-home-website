# chrisbridewell-home-website

Personal portfolio for Chris Bridewell: a short intro, the live web apps
(Household Manager, Poster Walls Editor and Collectible Catalog), earlier projects, an about page
and a bookmarks page. Dark theme by default, with a light toggle. It also
hosts the legal pages every app shares: `/terms`, `/refunds`, `/privacy` and
`/copyright`.

It also has a private `/admin` page for Chris: an AWS cost overview split by
app (daily, monthly and yearly history, a forecast, top services and usage
types) and links to each live app, its repo, deploys and analytics. It signs in
through the shared Cognito pool and needs the `admin` group.

## Layout

| Path              | What it is                                   |
| ----------------- | -------------------------------------------- |
| `app/`            | React + Vite SPA, the whole site             |
| `infrastructure/` | AWS CDK: S3 bucket, CloudFront, deploy role, admin sign-in client |
| `design/`         | VectorCraft source for the favicon           |

Content lives in `app/src/content/` (`projects.ts`, `bookmarks.ts`, and `demos/` for the demo pages of private apps at `/projects/<slug>`).

## Stack

React 19 · Vite · TypeScript · S3 · CloudFront · CDK

## Developing

Needs Node 24+.

```sh
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm run build
```

To use `/admin` locally, create `app/.env.local` with `VITE_USER_POOL_ID`,
`VITE_USER_POOL_CLIENT_ID` (the `HomeWebsite` stack outputs) and
`VITE_COST_API_URL` (SSM `/core/costs/api-url`).

## Deploying

Pushing to `main` runs `.github/workflows/deploy.yml`, which deploys the
`HomeWebsiteCertificate` and `HomeWebsite` stacks, builds the site and
publishes it to CloudFront. The deploy
job is skipped until this one-time setup is done:

1. From a local admin AWS identity, deploy the bootstrap stack:
   ```sh
   cd infrastructure
   npx cdk deploy HomeWebsiteBootstrap
   ```
2. In the repo's **Settings > Secrets and variables > Actions**, add the secret
   `AWS_DEPLOY_ROLE_ARN` (the stack's `DeployRoleArn` output) and the variable
   `AWS_REGION` set to `us-east-1`.
3. Re-run the latest Deploy workflow. Its summary shows the CloudFront URL.

Google Analytics is optional: set the `GA_MEASUREMENT_ID` Actions variable to the
GA4 web stream's `G-...` ID and the next deploy adds it behind a consent banner
(see `packages/analytics` in chrisbridewell-infrastructure).

## Domain

`chrisbridewell.dev` and `www.chrisbridewell.dev` are served by the
distribution with an ACM certificate. DNS is the `chrisbridewell.dev` Route 53
zone in chrisbridewell-infrastructure (`infrastructure/lib/domains/`):

1. On the first deploy the certificate waits on DNS validation. The Deploy
   run's summary lists the validation CNAME records and the run stops early.
   Add them to that zone, then run Deploy by hand with "Keep waiting while the
   certificate is pending" ticked, so it waits for ACM to validate.
2. The zone points the apex (alias) and `www` (CNAME) at the stack's
   `DistributionDomainName` output.

## Admin page setup

1. Deploy chrisbridewell-infrastructure with the cost report first, so SSM
   `/core/costs/api-url` exists before this site builds.
2. Add your user to the `admin` group in the shared Cognito user pool.
3. In Billing > Cost allocation tags, check that `project` is Active.
