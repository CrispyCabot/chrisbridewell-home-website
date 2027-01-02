import { lazy, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, Route, Routes } from 'react-router';
import '@chrisbridewell/analytics/styles.css';
import { ConsentSettingsButton } from '@chrisbridewell/analytics';
import './styles.css';
import { Analytics, analyticsBuiltIn } from './components/Analytics.js';
import { Masthead } from './components/Masthead.js';
import { About } from './routes/About.js';
import { Copyright } from './routes/Copyright.js';
import { Home } from './routes/Home.js';
import { Links } from './routes/Links.js';
import { NotFound } from './routes/NotFound.js';
import { Privacy } from './routes/Privacy.js';
import { Refunds } from './routes/Refunds.js';
import { Terms } from './routes/Terms.js';
import { applyTheme, savedTheme } from './theme/theme.js';
import { ExternalLink } from './components/ExternalLink.js';

applyTheme(savedTheme());

const AdminRoute = lazy(() => import('./admin/AdminRoute.js'));
const ProjectDemoPage = lazy(() => import('./routes/ProjectDemoPage.js'));

const root = document.getElementById('root');
if (!root) throw new Error('#root not found');

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <Masthead />
      <Analytics />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/links" element={<Links />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/refunds" element={<Refunds />} />
        <Route path="/copyright" element={<Copyright />} />
        <Route
          path="/projects/:slug"
          element={
            <Suspense fallback={<p className="page">Loading…</p>}>
              <ProjectDemoPage />
            </Suspense>
          }
        />
        <Route
          path="/admin"
          element={
            <Suspense fallback={<p className="page">Loading…</p>}>
              <AdminRoute />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <footer className="footer">
        <ExternalLink href="https://github.com/CrispyCabot">github.com/CrispyCabot</ExternalLink>
        <Link to="/terms">Terms</Link>
        <Link to="/refunds">Refunds</Link>
        <Link to="/privacy">Privacy</Link>
        <Link to="/copyright">Copyright</Link>
        {analyticsBuiltIn && <ConsentSettingsButton className="footer__button" />}
      </footer>
    </BrowserRouter>
  </StrictMode>,
);
