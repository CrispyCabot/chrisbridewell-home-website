import type { StackProps } from 'aws-cdk-lib';

export interface CertificateStackProps extends StackProps {
  readonly domainName: string;
  readonly alternateDomainNames: string[];
}
