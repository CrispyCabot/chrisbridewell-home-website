# chrisbridewell-home-website

Personal portfolio for Chris Bridewell: a short intro, the live web apps
(Household Manager and Poster Walls Editor), earlier projects, an about page
and a bookmarks page. Dark theme by default, with a light toggle.

## Layout

| Path              | What it is                                   |
| ----------------- | -------------------------------------------- |
| `app/`            | React + Vite SPA, the whole site             |
| `infrastructure/` | AWS CDK: S3 bucket, CloudFront, deploy role  |
| `design/`         | VectorCraft source for the favicon           |

Content lives in `app/src/content/` (`projects.ts`, `bookmarks.ts`).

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

## Domain

`chrisbridewell.dev` is served by the distribution with an ACM certificate
(`www` joins later; see CLAUDE.md). DNS stays at Namecheap:

1. On the first deploy the certificate waits on DNS validation. The Deploy
   run's summary lists the validation CNAME records and the run stops early.
   Add them at Namecheap, then run Deploy by hand with "Keep waiting while the
   certificate is pending" ticked, so it waits for ACM to validate.
2. To send traffic here, point the apex at the stack's
   `DistributionDomainName` output with an ALIAS record, replacing the old
   GitHub Pages records.
