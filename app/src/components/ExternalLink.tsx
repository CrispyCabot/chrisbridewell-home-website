import type { ExternalLinkProps } from './ExternalLinkProps.js';

export function ExternalLink(props: ExternalLinkProps) {
  return <a {...props} target="_blank" rel="noopener noreferrer" />;
}
