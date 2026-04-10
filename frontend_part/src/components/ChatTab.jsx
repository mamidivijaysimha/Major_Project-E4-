import { useState, useRef, useEffect } from "react";
import axios from "axios";

export default function ChatTab({ apiBase, lang }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { sender: "user", text: input }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post(`${apiBase}/chat`, {
        message: input,
        language: lang || "en",
      });

      setMessages([
        ...newMessages,
        { sender: "ai", text: res.data.response || "No response" },
      ]);
    } catch (err) {
      console.error(err);
      setMessages([
        ...newMessages,
        { sender: "ai", text: "Error fetching response from server" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[75vh] max-w-3xl mx-auto">
      <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-white rounded shadow">
        {messages.length === 0 && (
          <p className="text-center text-gray-400">
            Start a conversation...
          </p>
        )}

        {messages.map((m, i) => (
          <div
            key={i}
            className={`p-3 rounded-lg max-w-[80%] ${
              m.sender === "user"
                ? "ml-auto bg-orange-100"
                : "mr-auto bg-blue-100"
            }`}
          >
            {m.text}
          </div>
        ))}

        {loading && (
          <div className="text-center text-gray-400 italic">Typing...</div>
        )}

        <div ref={bottomRef}></div>
      </div>

      <div className="mt-3 flex items-center space-x-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 border rounded p-2"
          placeholder="Ask something..."
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          disabled={loading}
          className="bg-cyan-600 text-white px-4 py-2 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}