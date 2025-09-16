// src/context/PromptContext.jsx
import { createContext, useState, useEffect } from 'react';
import { generatePrompt } from '../api/api';

export const PromptContext = createContext();

export function PromptProvider({ children }) {
  const [prompts, setPrompts] = useState([]);
  const [loading, setLoading] = useState(false);


  const addPrompt = async (contextText, type) => {
    setLoading(true);
    const res = await generatePrompt(contextText, type);
    setPrompts(prev => [res.data, ...prev]);
    setLoading(false);
  };

  const deletePrompt = (id) => {
    // call delete endpoint, then filter out
    setPrompts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <PromptContext.Provider value={{ prompts, addPrompt, deletePrompt, loading }}>
      {children}
    </PromptContext.Provider>
  );
}
