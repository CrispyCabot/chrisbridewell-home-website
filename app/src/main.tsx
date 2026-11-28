import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';
import './styles.css';
import { Masthead } from './components/Masthead.js';
import { About } from './routes/About.js';
import { Home } from './routes/Home.js';
import { NotFound } from './routes/NotFound.js';

const root = document.getElementById('root');
if (!root) throw new Error('#root not found');

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <Masthead />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <footer className="footer">
        <a href="https://github.com/CrispyCabot">github.com/CrispyCabot</a>
      </footer>
    </BrowserRouter>
  </StrictMode>,
);
