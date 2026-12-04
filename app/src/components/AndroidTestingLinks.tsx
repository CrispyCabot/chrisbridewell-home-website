import type { AndroidTestingLinksProps } from './AndroidTestingLinksProps.js';
import { ExternalLink } from './ExternalLink.js';

export function AndroidTestingLinks({ testing }: AndroidTestingLinksProps) {
  const steps = [
    { label: 'Join the testers group', href: testing.testerGroupUrl },
    { label: 'Opt in to testing', href: testing.optInUrl },
    { label: 'Install from Google Play', href: testing.playStoreUrl },
  ].filter((step) => step.href !== '');

  if (steps.length === 0) {
    return null;
  }

  return (
    <div className="android-testing">
      <h4>Android pre-release</h4>
      <p>Use the Google account that is signed in on your phone.</p>
      <ol>
        {steps.map((step) => (
          <li key={step.label}>
            <ExternalLink href={step.href}>{step.label}</ExternalLink>
          </li>
        ))}
      </ol>
    </div>
  );
}
