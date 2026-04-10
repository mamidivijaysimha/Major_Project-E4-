import React, { useState } from "react";
import axios from "axios";

// ✅ FIX: direct backend URL (no /api, no proxy needed)
const API_URL = "http://localhost:8000";

export default function SymptomsTab() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [confirmed, setConfirmed] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Start chat
  const sendInitial = async () => {
    if (!input.trim()) return;

    const userSymptoms = input.split(",").map(s => s.trim().toLowerCase());

    setLoading(true);
    setError("");

    try {
      const res = await axios.post(`${API_URL}/symptoms/chat`, {
        symptoms: userSymptoms
      });

      setMessages([
        { sender: "user", text: input },
        { sender: "bot", data: res.data }
      ]);

      setConfirmed(userSymptoms);
      setInput("");
    } catch (err) {
      console.error(err);
      setError("❌ API error. Make sure backend is running on port 8000.");
    } finally {
      setLoading(false);
    }
  };

  // Handle suggestion click
  const selectSymptom = async (symptom) => {
    const updated = [...new Set([...confirmed, symptom])];

    setLoading(true);
    setError("");

    try {
      const res = await axios.post(`${API_URL}/symptoms/chat`, {
        symptoms: updated
      });

      setMessages(prev => [
        ...prev,
        { sender: "user", text: symptom },
        { sender: "bot", data: res.data }
      ]);

      setConfirmed(updated);
    } catch (err) {
      console.error(err);
      setError("❌ API error while selecting symptom.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto flex flex-col space-y-4">

      <h2 className="text-xl font-bold">AI Doctor Chat 🩺</h2>

      {/* Chat box */}
      <div className="bg-white p-4 h-[400px] overflow-y-auto rounded shadow">

        {messages.length === 0 && (
          <p className="text-gray-400 text-center">
            Enter symptoms to start diagnosis...
          </p>
        )}

        {messages.map((m, i) => (
          <div
            key={i}
            className={`mb-3 ${m.sender === "user" ? "text-right" : "text-left"}`}
          >
            {m.sender === "user" ? (
              <div className="inline-block bg-blue-100 p-2 rounded">
                {m.text}
              </div>
            ) : (
              <div className="inline-block bg-gray-100 p-3 rounded max-w-[80%]">

                {/* FINAL RESULT */}
                {m.data?.final ? (
                  <>
                    <p className="font-bold text-green-600">
                      ✅ Final Disease: {m.data.disease}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-semibold">
                      {m.data?.message}
                    </p>

                    {/* Possible diseases */}
                    <p className="mt-2 text-sm text-gray-600">
                      Possible: {m.data?.possible_diseases?.join(", ")}
                    </p>

                    {/* Suggested symptoms */}
                    <div className="mt-3 flex flex-wrap gap-2">
                      {m.data?.next_question?.map((sym, idx) => (
                        <button
                          key={idx}
                          onClick={() => selectSymptom(sym)}
                          className="bg-yellow-200 px-2 py-1 rounded hover:bg-yellow-300 text-sm"
                        >
                          {sym}
                        </button>
                      ))}
                    </div>
                  </>
                )}

              </div>
            )}
          </div>
        ))}

        {loading && (
          <p className="text-gray-500 text-sm">⏳ Thinking...</p>
        )}
      </div>

      {/* Error */}
      {error && <p className="text-red-500">{error}</p>}

      {/* Input */}
      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter symptoms (fever, headache)"
          className="flex-1 border p-2 rounded"
        />
        <button
          onClick={sendInitial}
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          Start
        </button>
      </div>
    </div>
  );
}