// src/pages/Signup.jsx
import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function Signup() {
  const [data, setData] = useState({ name: '', email: '', password: '' });
  const { signup } = useContext(AuthContext);
  const nav = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    await signup(data);
    nav('/');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto bg-white p-6 rounded shadow space-y-4"
    >
      <h2 className="text-xl font-semibold">Sign Up</h2>
      <input
        type="text"
        required
        placeholder="Name"
        value={data.name}
        onChange={e => setData({ ...data, name: e.target.value })}
        className="w-full border-gray-300 rounded p-2"
      />
      <input
        type="email"
        required
        placeholder="Email"
        value={data.email}
        onChange={e => setData({ ...data, email: e.target.value })}
        className="w-full border-gray-300 rounded p-2"
      />
      <input
        type="password"
        required
        placeholder="Password"
        value={data.password}
        onChange={e => setData({ ...data, password: e.target.value })}
        className="w-full border-gray-300 rounded p-2"
      />
      <button className="w-full bg-blue-600 text-white py-2 rounded">
        Sign Up
      </button>
      <p className="text-center">
        Already have an account? <Link to="/login" className="text-blue-600">Login</Link>
      </p>
    </form>
  );
}
