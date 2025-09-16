// src/components/PromptHistory.jsx
import { useContext, useState } from 'react';
import { PromptContext } from '../context/PromptContext';
import PromptEditor from './PromptEditor';

export default function PromptHistory() {
  const { prompts, deletePrompt } = useContext(PromptContext);
  const [editingId, setEditingId] = useState(null);

  return (
    <div className="mt-6 space-y-4">
      {prompts.map(prompt => (
        <div key={prompt.id} className="bg-white p-4 rounded shadow">
          {editingId === prompt.id ? (
            <PromptEditor
              initialText={prompt.text}
              onSave={(newText) => {
                // implement update logic
                setEditingId(null);
              }}
            />
          ) : (
            <>
              <p className="whitespace-pre-wrap">{prompt.text}</p>
              <div className="mt-2 space-x-2">
                <button
                  onClick={() => setEditingId(prompt.id)}
                  className="text-blue-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => deletePrompt(prompt.id)}
                  className="text-red-600"
                >
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
