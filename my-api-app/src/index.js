import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Находим элемент root в public/index.html
const root = ReactDOM.createRoot(document.getElementById('root'));

// Рендерим наше приложение
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
