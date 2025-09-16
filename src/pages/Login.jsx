// src/pages/Login.jsx
import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [creds, setCreds] = useState({ email: '', password: '' });
  const { login } = useContext(AuthContext);
  const nav = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    await login(creds);
    nav('/');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto bg-white p-6 rounded shadow space-y-4"
    >
      <h2 className="text-xl font-semibold">Login</h2>
      <input
        type="email"
        required
        placeholder="Email"
        value={creds.email}
        onChange={e => setCreds({ ...creds, email: e.target.value })}
        className="w-full border-gray-300 rounded p-2"
      />
      <input
        type="password"
        required
        placeholder="Password"
        value={creds.password}
        onChange={e => setCreds({ ...creds, password: e.target.value })}
        className="w-full border-gray-300 rounded p-2"
      />
      <button className="w-full bg-blue-600 text-white py-2 rounded">
        Login
      </button>
      <p className="text-center">
        Don't have an account? <Link to="/signup" className="text-blue-600">Sign Up</Link>
      </p>
    </form>
  );
}
