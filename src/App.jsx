import ChatWindow from './components/ChatWindow';
import ChatInput from './components/ChatInput';
import JsonViewer from './components/JsonViewer';
import WireframePreview from './components/WireframePreview';
import { useLayoutAgent } from './hooks/useLayoutAgent';

export default function App() {
  const {
    layout,
    messages,
    loading,
    sendMessage
  } = useLayoutAgent();

  return (
    <div className="h-screen bg-zinc-950 text-white grid grid-cols-2 overflow-hidden">
      <div className="border-r border-zinc-800 flex flex-col">
        <div className="p-4 border-b border-zinc-800">
          <h1 className="text-2xl font-bold">Layout Agent</h1>
        </div>

        <ChatWindow messages={messages} />

        <ChatInput
          onSend={sendMessage}
          loading={loading}
        />
      </div>

      <div className="grid grid-rows-2 overflow-hidden">
        <div className="overflow-auto p-4 border-b border-zinc-800">
          <WireframePreview layout={layout} />
        </div>

        <div className="overflow-auto p-4">
          <JsonViewer layout={layout} />
        </div>
      </div>
    </div>
  );
}