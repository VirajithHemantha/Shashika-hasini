import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { Admin } from './components/Admin';
import { LangProvider } from './i18n';
import './index.css';

const path = window.location.pathname;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {path.startsWith('/admin') ? <Admin /> : <LangProvider><App /></LangProvider>}
  </StrictMode>,
);
