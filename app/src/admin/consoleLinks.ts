import { GOOGLE_ANALYTICS_URL } from './apps.js';

const BILLING = 'https://us-east-1.console.aws.amazon.com/costmanagement/home#';

export const consoleLinks = [
  { label: 'Cost Explorer', href: `${BILLING}/cost-explorer` },
  { label: 'Bills', href: `${BILLING}/bills` },
  { label: 'Budgets', href: `${BILLING}/budgets` },
  { label: 'Cost allocation tags', href: `${BILLING}/tags` },
  { label: 'Cognito user pools', href: 'https://us-east-1.console.aws.amazon.com/cognito/v2/idp/user-pools?region=us-east-1' },
  { label: 'Google Analytics', href: GOOGLE_ANALYTICS_URL },
  { label: 'Firebase console', href: 'https://console.firebase.google.com/' },
];
