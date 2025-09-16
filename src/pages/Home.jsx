// src/pages/Home.jsx
import PromptGenerator from '../components/PromptGenerator';
import PromptHistory from '../components/PromptHistory';

export default function Home() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <PromptGenerator />
      <PromptHistory />
    </div>
  );
}