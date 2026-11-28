import { CfnOutput, Stack } from 'aws-cdk-lib';
import { Construct } from 'constructs';
import { WebConstruct } from './constructs/web.js';
import type { MainStackProps } from './MainStackProps.js';

export class MainStack extends Stack {
  constructor(scope: Construct, id: string, props: MainStackProps) {
    super(scope, id, props);

    const web = new WebConstruct(this, 'Web', { domainNames: props.domainNames, certificate: props.certificate });

    new CfnOutput(this, 'WebUrl', { value: `https://${web.distribution.distributionDomainName}` });
    new CfnOutput(this, 'WebBucketName', { value: web.webBucket.bucketName });
    new CfnOutput(this, 'DistributionDomainName', { value: web.distribution.distributionDomainName });
    new CfnOutput(this, 'DistributionId', { value: web.distribution.distributionId });
  }
}
