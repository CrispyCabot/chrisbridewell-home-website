export interface AdminApp {
  /** Value of the `project` tag on the app's AWS resources. */
  project: string;
  name: string;
  sourceUrl: string;
  liveUrl?: string;
  analyticsUrl?: string;
}
