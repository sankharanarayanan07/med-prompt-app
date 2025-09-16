// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { PromptProvider } from './context/PromptContext';
import { AuthProvider } from './context/AuthContext';
import App from './App';
import './App.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthProvider>
      <PromptProvider>
        <App />
      </PromptProvider>
    </AuthProvider>
  </BrowserRouter>
);
