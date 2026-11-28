import { CognitoAuthProvider } from '@chrisbridewell/auth';
import '@chrisbridewell/auth/styles.css';
import { useEffect } from 'react';
import { AdminGate } from './components/AdminGate.js';
import { adminConfig } from './config.js';
import './admin.css';

export default function AdminRoute() {
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.append(meta);
    return () => meta.remove();
  }, []);

  if (adminConfig.userPoolId === '' || adminConfig.userPoolClientId === '') {
    return (
      <main className="page page--narrow">
        <h1>Admin</h1>
        <p>Sign-in is not configured for this build. The deploy workflow sets it from the HomeWebsite stack outputs.</p>
      </main>
    );
  }

  return (
    <CognitoAuthProvider config={{ userPoolId: adminConfig.userPoolId, userPoolClientId: adminConfig.userPoolClientId }}>
      <AdminGate />
    </CognitoAuthProvider>
  );
}
