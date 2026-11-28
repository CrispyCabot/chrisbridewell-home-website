#!/usr/bin/env node
import { App, Tags } from 'aws-cdk-lib';
import { BootstrapStack } from '../lib/bootstrap-stack.js';
import { MainStack } from '../lib/main-stack.js';

const app = new App();

const env = {
  ...(process.env.CDK_DEFAULT_ACCOUNT ? { account: process.env.CDK_DEFAULT_ACCOUNT } : {}),
  region: process.env.CDK_DEFAULT_REGION ?? 'us-east-1',
};

const main = new MainStack(app, 'HomeWebsite', { stackName: 'HomeWebsite', env });

const bootstrap = new BootstrapStack(app, 'HomeWebsiteBootstrap', {
  stackName: 'HomeWebsiteBootstrap',
  env,
  githubOwner: 'CrispyCabot',
  githubRepo: 'chrisbridewell-home-website',
  githubOwnerId: '18431358',
  githubRepoId: '1475669299',
});

for (const stack of [main, bootstrap]) {
  Tags.of(stack).add('environment', 'prd');
  Tags.of(stack).add('project', 'chrisbridewell-home-website');
}
