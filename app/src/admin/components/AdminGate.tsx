import { SignInScreen, useCognitoAuth } from '@chrisbridewell/auth';
import { ADMIN_GROUP } from '../config.js';
import { tokenGroups } from '../tokenGroups.js';
import { AdminPage } from './AdminPage.js';

export function AdminGate() {
  const { status, session, signOut } = useCognitoAuth();

  if (status === 'loading') return <p className="notice page">Loading…</p>;
  if (status === 'signed-out' || session === null) return <SignInScreen appName="chrisbridewell.dev admin" />;

  // A display check only; the cost API checks the group itself.
  if (!tokenGroups(session.accessToken).includes(ADMIN_GROUP)) {
    return (
      <main className="page page--narrow">
        <h1>Admins only</h1>
        <p>{session.email ?? 'This account'} is signed in but is not in the admin group.</p>
        <div>
          <button type="button" className="btn-secondary" onClick={() => void signOut()}>
            Sign out
          </button>
        </div>
      </main>
    );
  }

  return <AdminPage accessToken={session.accessToken} email={session.email} onSignOut={() => void signOut()} />;
}
