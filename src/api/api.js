// src/api/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080',
  headers: { 'Content-Type': 'application/json' },
});

// prompt generation
export const generatePrompt = (prompt) =>
  api.post('/chat', {prompt});

// fetch history
export const fetchPrompts = () =>
  api.get('/chat');

// auth
export const loginRequest = (credentials) =>
  api.post('/auth/login', credentials);

export const signupRequest = (data) =>
  api.post('/auth/signup', data);

export default api;
