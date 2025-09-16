// src/components/PromptEditor.jsx
import { useState } from 'react';

export default function PromptEditor({ initialText, onSave }) {
  const [text, setText] = useState(initialText);

  return (
    <div className="bg-white p-4 rounded shadow space-y-2">
      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        rows={6}
        className="w-full border-gray-300 rounded"
      />
      <div className="flex space-x-2">
        <button
          onClick={() => onSave(text)}
          className="px-3 py-1 bg-green-500 text-white rounded"
        >
          Save
        </button>
        <button
          onClick={() => navigator.clipboard.writeText(text)}
          className="px-3 py-1 bg-yellow-500 text-white rounded"
        >
          Copy
        </button>
        <a
          href={`data:text/plain;charset=utf-8,${encodeURIComponent(text)}`}
          download="prompt.txt"
          className="px-3 py-1 bg-blue-500 text-white rounded"
        >
          Export
        </a>
      </div>
    </div>
  );
}
