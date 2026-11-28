import { CfnOutput, Stack, Tags } from 'aws-cdk-lib';
import * as acm from 'aws-cdk-lib/aws-certificatemanager';
import { Construct } from 'constructs';
import type { CertificateStackProps } from './CertificateStackProps.js';

/** The domain's DNS lives at the registrar, so validation records are added there by hand. */
export class CertificateStack extends Stack {
  readonly certificate: acm.Certificate;

  constructor(scope: Construct, id: string, props: CertificateStackProps) {
    super(scope, id, props);

    Tags.of(this).add('component', 'web');

    // Kept, with its export, until HomeWebsite has moved to SiteCertificate; then it can go.
    const apexOnly = new acm.Certificate(this, 'Certificate', {
      domainName: props.domainName,
      validation: acm.CertificateValidation.fromDns(),
    });
    this.exportValue(apexOnly.certificateArn);

    this.certificate = new acm.Certificate(this, 'SiteCertificate', {
      domainName: props.domainName,
      subjectAlternativeNames: props.alternateDomainNames,
      validation: acm.CertificateValidation.fromDns(),
    });

    new CfnOutput(this, 'CertificateArn', { value: this.certificate.certificateArn });
  }
}
