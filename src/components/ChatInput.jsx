import { useState } from 'react';

export default function ChatInput({ onSend, loading }) {
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!value.trim()) return;

    onSend(value);
    setValue('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 border-t border-zinc-800 flex gap-2"
    >
      <input
        className="flex-1 bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3"
        placeholder="Type instruction..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      <button
        disabled={loading}
        className="bg-blue-600 px-5 rounded-xl"
      >
        Send
      </button>
    </form>
  );
}
