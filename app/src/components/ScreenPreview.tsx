import { useEffect, useRef } from 'react';
import type { ScreenPreviewProps } from './ScreenPreviewProps.js';

// A shadow root keeps the app's own stylesheet from clashing with the site's.
export function ScreenPreview({ css, html, label }: ScreenPreviewProps) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (host.current === null) return;
    const root = host.current.shadowRoot ?? host.current.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${css}</style><div class="screen">${html}</div>`;
  }, [css, html]);
  return <div className="phone" ref={host} role="img" aria-label={label} tabIndex={0} />;
}
