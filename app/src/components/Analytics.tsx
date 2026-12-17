import { ConsentBanner, startGoogleAnalytics, useScreenViews } from '@chrisbridewell/analytics';
import { useLocation } from 'react-router';

const measurementId: string | undefined = import.meta.env.VITE_GA_MEASUREMENT_ID;
if (measurementId) startGoogleAnalytics(measurementId);

export const analyticsBuiltIn = Boolean(measurementId);

const SCREENS = ['/', '/about', '/links', '/privacy', '/terms', '/refunds', '/copyright'] as const;

export function Analytics() {
  useScreenViews(useLocation().pathname, SCREENS);
  return analyticsBuiltIn ? <ConsentBanner appName="chrisbridewell.dev" privacyUrl="/privacy#analytics" /> : null;
}
