import { CfnOutput, Stack, Tags } from 'aws-cdk-lib';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';
import type { BootstrapStackProps } from './BootstrapStackProps.js';

/** Deployed once by hand; it is what lets GitHub Actions deploy everything else. */
export class BootstrapStack extends Stack {
  constructor(scope: Construct, id: string, props: BootstrapStackProps) {
    super(scope, id, props);

    Tags.of(this).add('component', 'ci-cd');

    // Referenced, not created: the account's single GitHub OIDC provider is owned by PosterWallsBootstrap.
    const providerArn = `arn:aws:iam::${this.account}:oidc-provider/token.actions.githubusercontent.com`;

    const role = new iam.Role(this, 'DeployRole', {
      roleName: 'HomeWebsiteGithubDeploy',
      assumedBy: new iam.WebIdentityPrincipal(providerArn, {
        StringEquals: { 'token.actions.githubusercontent.com:aud': 'sts.amazonaws.com' },
        StringLike: {
          'token.actions.githubusercontent.com:sub': [
            `repo:${props.githubOwner}/${props.githubRepo}:*`,
            `repo:${props.githubOwner}@${props.githubOwnerId}/${props.githubRepo}@${props.githubRepoId}:*`,
          ],
        },
      }),
      managedPolicies: [iam.ManagedPolicy.fromAwsManagedPolicyName('AdministratorAccess')],
    });

    new CfnOutput(this, 'DeployRoleArn', { value: role.roleArn });
  }
}
