export interface AdminPageProps {
  accessToken: string;
  email: string | null;
  onSignOut: () => void;
}
