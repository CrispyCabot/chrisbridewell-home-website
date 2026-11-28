#!/usr/bin/env node
import { App, Tags } from 'aws-cdk-lib';
import { BootstrapStack } from '../lib/bootstrap-stack.js';
import { CertificateStack } from '../lib/certificate-stack.js';
import { MainStack } from '../lib/main-stack.js';
import { SITE_DOMAIN, SITE_DOMAIN_NAMES } from '../lib/site-domain.js';

const app = new App();

const env = {
  ...(process.env.CDK_DEFAULT_ACCOUNT ? { account: process.env.CDK_DEFAULT_ACCOUNT } : {}),
  region: process.env.CDK_DEFAULT_REGION ?? 'us-east-1',
};

const certificate = new CertificateStack(app, 'HomeWebsiteCertificate', {
  stackName: 'HomeWebsiteCertificate',
  env,
  domainName: SITE_DOMAIN,
  alternateDomainNames: SITE_DOMAIN_NAMES.filter((name) => name !== SITE_DOMAIN),
});

const main = new MainStack(app, 'HomeWebsite', {
  stackName: 'HomeWebsite',
  env,
  domainNames: SITE_DOMAIN_NAMES,
  certificate: certificate.certificate,
});

const bootstrap = new BootstrapStack(app, 'HomeWebsiteBootstrap', {
  stackName: 'HomeWebsiteBootstrap',
  env,
  githubOwner: 'CrispyCabot',
  githubRepo: 'chrisbridewell-home-website',
  githubOwnerId: '18431358',
  githubRepoId: '1475669299',
});

for (const stack of [certificate, main, bootstrap]) {
  Tags.of(stack).add('environment', 'prd');
  Tags.of(stack).add('project', 'chrisbridewell-home-website');
}
