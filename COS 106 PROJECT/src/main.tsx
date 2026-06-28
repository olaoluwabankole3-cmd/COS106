import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Intercept and suppress external browser extension / MetaMask errors in iframe sandbox
if (typeof window !== 'undefined') {
  const suppressError = (msg: string) => {
    return (
      msg.includes('Failed to get initial state') ||
      msg.includes('Sender:') ||
      msg.includes('metamask') ||
      msg.includes('brave')
    );
  };

  const originalConsoleError = console.error;
  console.error = function (...args: any[]) {
    const message = args.map(arg => {
      try {
        return typeof arg === 'object' ? JSON.stringify(arg) : String(arg);
      } catch (e) {
        return String(arg);
      }
    }).join(' ');

    if (suppressError(message)) {
      return;
    }
    originalConsoleError.apply(console, args);
  };

  window.addEventListener('error', (event) => {
    if (event.message && suppressError(event.message)) {
      event.stopImmediatePropagation();
      event.preventDefault();
    }
  }, true);

  window.addEventListener('unhandledrejection', (event) => {
    const reason = event.reason;
    const message = reason && (reason.message || String(reason));
    if (message && suppressError(message)) {
      event.stopImmediatePropagation();
      event.preventDefault();
    }
  }, true);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
