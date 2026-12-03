import { lazy, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, Route, Routes } from 'react-router';
import './styles.css';
import { Masthead } from './components/Masthead.js';
import { About } from './routes/About.js';
import { Home } from './routes/Home.js';
import { Links } from './routes/Links.js';
import { NotFound } from './routes/NotFound.js';
import { Privacy } from './routes/Privacy.js';
import { applyTheme, savedTheme } from './theme/theme.js';
import { ExternalLink } from './components/ExternalLink.js';

applyTheme(savedTheme());

const AdminRoute = lazy(() => import('./admin/AdminRoute.js'));

const root = document.getElementById('root');
if (!root) throw new Error('#root not found');

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <Masthead />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/links" element={<Links />} />
        <Route path="/privacy" element={<Privacy />} />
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
        <Link to="/privacy">Privacy</Link>
      </footer>
    </BrowserRouter>
  </StrictMode>,
);
