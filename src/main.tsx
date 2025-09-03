import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from '@chat-app/src/App';

// import css/scss

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
