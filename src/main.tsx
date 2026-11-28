import {createRoot} from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// Fallback sync for static hosting where server-side OG URL injection does not run
if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  const currentUrl = window.location.origin + window.location.pathname;
  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = currentUrl;
    document.head.appendChild(canonical);
  }
  const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
  if (ogUrl && ogUrl.getAttribute('content') === '/') {
    ogUrl.setAttribute('content', currentUrl);
  }
}

createRoot(document.getElementById('root')!).render(<App />);
