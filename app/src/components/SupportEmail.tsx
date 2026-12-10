export const supportEmail = 'support@chrisbridewell.dev';

export function SupportEmail() {
  return <a href={`mailto:${supportEmail}`}>{supportEmail}</a>;
}
