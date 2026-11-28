import { adminConfig } from './config.js';
import type { CostSnapshot } from './CostSnapshot.js';

async function call(path: string, method: 'GET' | 'POST', accessToken: string): Promise<CostSnapshot> {
  const response = await fetch(`${adminConfig.costApiUrl}${path}`, {
    method,
    headers: { authorization: `Bearer ${accessToken}` },
  });
  const body = (await response.json().catch(() => ({}))) as { error?: string };
  if (!response.ok) throw new Error(body.error ?? `Cost API returned ${response.status}`);
  return body as CostSnapshot;
}

export function fetchCosts(accessToken: string): Promise<CostSnapshot> {
  return call('/costs', 'GET', accessToken);
}

export function refreshCosts(accessToken: string): Promise<CostSnapshot> {
  return call('/costs/refresh', 'POST', accessToken);
}
