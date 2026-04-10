// @polaris/generated — edit with caution
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './app/app';

const root = document.getElementById('root');
if (!root) throw new Error('Root element #root not found in the DOM');

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
