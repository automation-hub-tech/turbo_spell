import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource/fredoka/latin-500.css';
import '@fontsource/fredoka/latin-700.css';
import '@fontsource/noto-sans-tc/chinese-traditional-500.css';
import '@fontsource/noto-sans-tc/chinese-traditional-700.css';
import App from './App';
import { SpellProvider } from './context/SpellContext';
import { prepareVoices } from './speech/speak';
import './index.css';

prepareVoices();

const root = document.getElementById('root');
if (!root) throw new Error('找不到頁面根節點');

createRoot(root).render(
  <StrictMode>
    <SpellProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || undefined}>
        <App />
      </BrowserRouter>
    </SpellProvider>
  </StrictMode>,
);
