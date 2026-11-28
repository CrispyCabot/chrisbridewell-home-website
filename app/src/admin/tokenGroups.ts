export function tokenGroups(jwt: string): string[] {
  try {
    const payload = (jwt.split('.')[1] ?? '').replaceAll('-', '+').replaceAll('_', '/');
    const groups = (JSON.parse(atob(payload)) as Record<string, unknown>)['cognito:groups'];
    return Array.isArray(groups) ? groups.map(String) : [];
  } catch {
    return [];
  }
}
