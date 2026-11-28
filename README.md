# chrisbridewell-home-website

Personal portfolio for Chris Bridewell: a short intro, the live web apps
(Household Manager and Poster Walls Editor), earlier projects, an about page
and a bookmarks page. Dark theme by default, with a light toggle.

## Layout

| Path              | What it is                                   |
| ----------------- | -------------------------------------------- |
| `app/`            | React + Vite SPA, the whole site             |
| `infrastructure/` | AWS CDK: S3 bucket, CloudFront, deploy role  |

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
`HomeWebsite` stack, builds the site and publishes it to CloudFront. The deploy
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

The site is served from the CloudFront URL only. It does not use the
`chrisbridewell.dev` domain yet; see CLAUDE.md for what moving the domain over
involves.
