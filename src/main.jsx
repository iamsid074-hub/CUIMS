import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { StudentDataProvider } from './context/StudentDataContext';
import './index.css';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <StudentDataProvider>
      <App />
    </StudentDataProvider>
  </React.StrictMode>
);
