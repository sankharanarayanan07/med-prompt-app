// src/components/PromptGenerator.jsx
import { useState, useContext } from 'react';
import { PromptContext } from '../context/PromptContext';

export default function PromptGenerator() {
  const [contextText, setContextText] = useState('');
  const [type, setType] = useState('SOAP');
  const { addPrompt, loading } = useContext(PromptContext);

  const handleSubmit = e => {
    e.preventDefault();
    addPrompt(contextText, type);
    setContextText('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 bg-white rounded shadow">
      <label className="block">
        <span className="text-gray-700">Patient Context</span>
        <textarea
          required
          value={contextText}
          onChange={e => setContextText(e.target.value)}
          rows={4}
          className="mt-1 block w-full border-gray-300 rounded bg-gray-100"
        />
      </label>

      

      <button
        disabled={loading}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        {loading ? 'Generating...' : 'Generate '}
      </button>
    </form>
  );
}
