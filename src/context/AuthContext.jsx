// src/context/AuthContext.jsx
import { createContext, useState } from 'react';
import { loginRequest, signupRequest } from '../api/api';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = async (creds) => {
    const res = await loginRequest(creds);
    setUser(res.data.user);
    localStorage.setItem('token', res.data.token);
  };

  const signup = async (data) => {
    const res = await signupRequest(data);
    setUser(res.data.user);
    localStorage.setItem('token', res.data.token);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
