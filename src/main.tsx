import {createRoot} from 'react-dom/client';
import logoUrl from './assets/images/logo.png';
import App from './App.tsx';
import './index.css';

const favicon = document.createElement('link');
favicon.rel = 'icon';
favicon.type = 'image/png';
favicon.href = logoUrl;
document.head.appendChild(favicon);

createRoot(document.getElementById('root')!).render(<App />);
