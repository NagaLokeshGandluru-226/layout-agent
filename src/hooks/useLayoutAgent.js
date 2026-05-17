import { useState } from 'react';
import axios from 'axios';
import initialLayout from '../data/initialLayout.json';

export function useLayoutAgent() {
  const [layout, setLayout] = useState(initialLayout);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hi! Try asking me to convert the layout or move elements.'
    }
  ]);

  const [loading, setLoading] = useState(false);

  const sendMessage = async (text) => {
    const userMessage = {
      role: 'user',
      content: text
    };

    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    try {
      const response = await axios.post(
        'http://localhost:3001/api/chat',
        {
          message: text,
          layout,
          history: messages.slice(-6)
        }
      );

      setLayout(response.data.updatedLayout);

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: response.data.assistantMessage
        }
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'Something went wrong.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return {
    layout,
    messages,
    loading,
    sendMessage
  };
}