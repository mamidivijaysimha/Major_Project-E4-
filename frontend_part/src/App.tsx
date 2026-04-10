import React, { useState } from "react";
import WelcomeTab from "./components/WelcomeTab";
import ChatTab from "./components/ChatTab";
import AnalysisTab from "./components/AnalysisTab";
import ResearchTab from "./components/ResearchTab";
import SymptomsTab from "./components/SymptomsTab"; // ✅ import SymptomsTab
import { FaGlobe } from "react-icons/fa";

const API_BASE = "/api"; // ✅ use proxy for dev, no need for full URL

export default function App() {
  const [activeTab, setActiveTab] = useState("welcome");
  const [lang, setLang] = useState(localStorage.getItem("lang") || "en");

  const toggleLang = () => {
    const newLang = lang === "en" ? "te" : "en"; // ✅ en <-> te (Telugu)
    setLang(newLang);
    localStorage.setItem("lang", newLang);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header Tabs */}
      <header className="flex justify-around bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-3 font-semibold">
        {[
          ["welcome", "Welcome"],
          ["chat", "Chat"],
          ["analysis", "Analysis"],
          ["research", "Research"],
          ["symptoms", "Symptoms"], // ✅ added Symptoms tab
        ].map(([key, label]) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`pb-2 border-b-2 transition ${
              activeTab === key ? "border-yellow-400" : "border-transparent"
            }`}
          >
            {label}
          </button>
        ))}
      </header>

      {/* Tabs */}
      <main className="flex-1 p-4 md:p-6">
        {activeTab === "welcome" && <WelcomeTab />}
        {activeTab === "chat" && <ChatTab apiBase={API_BASE} lang={lang} />}
        {activeTab === "analysis" && <AnalysisTab apiBase={API_BASE} />}
        {activeTab === "research" && <ResearchTab apiBase={API_BASE} />}
        {activeTab === "symptoms" && <SymptomsTab apiBase={API_BASE} />} {/* ✅ */}
      </main>

      {/* Disclaimer */}
      <footer className="text-center text-sm text-gray-500 border-t border-gray-200 dark:border-gray-700 py-3">
        ⚠️ For informational purposes only - Always consult healthcare
        professionals.
      </footer>

      {/* Language Toggle */}
      <button
        onClick={toggleLang}
        className="fixed bottom-4 right-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-3 shadow-lg transition"
      >
        {lang === "en" ? "🇬🇧" : "🇮🇳"} {/* ✅ changed to India flag for Telugu */}
      </button>
    </div>
  );
}
