import type { StackProps } from 'aws-cdk-lib';
import type * as acm from 'aws-cdk-lib/aws-certificatemanager';

export interface MainStackProps extends StackProps {
  readonly domainNames: string[];
  readonly certificate: acm.ICertificate;
}
