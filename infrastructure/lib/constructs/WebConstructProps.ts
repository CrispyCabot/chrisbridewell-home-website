import type * as acm from 'aws-cdk-lib/aws-certificatemanager';

export interface WebConstructProps {
  readonly domainNames: string[];
  readonly certificate: acm.ICertificate;
}
