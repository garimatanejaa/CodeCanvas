import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/bagel-fat-one/latin-400.css';
import '@fontsource/pangolin/latin-400.css';
import '@fontsource/courier-prime/latin-400.css';
import '@fontsource/courier-prime/latin-700.css';
import './styles.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
