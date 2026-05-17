export default function MessageBubble({ message }) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`
          max-w-[75%]
          px-4
          py-3
          rounded-2xl
          text-sm
          ${isUser ? 'bg-blue-600' : 'bg-zinc-800'}
        `}
      >
        {message.content}
      </div>
    </div>
  );
}