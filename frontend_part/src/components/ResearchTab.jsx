import { useState } from "react";
import axios from "axios";

export default function ResearchTab({ apiBase, lang }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const searchResearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setResults([]);
    setSummary("");

    try {
      // Use POST request with apiBase
      const res = await axios.post(`${apiBase}/research`, {
        query,
        language: lang || "en",
        max_results: 5, // optional
      });

      setResults(res.data.results || []);
      setSummary(res.data.summary || "");
    } catch (err) {
      console.error("Research API Error:", err);
      alert("Error fetching research data from server: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {/* Search input */}
      <div className="flex gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 border rounded p-2 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          placeholder="Search medical topic..."
          onKeyDown={(e) => e.key === "Enter" && searchResearch()}
        />
        <button
          onClick={searchResearch}
          className="bg-cyan-600 text-white px-4 py-2 rounded hover:bg-cyan-700"
        >
          Search
        </button>
      </div>

      {/* Suggested topics */}
      <div className="flex gap-2 flex-wrap">
        {["Diabetes guidelines", "Hypertension treatment", "Malaria prevention"].map(
          (t) => (
            <button
              key={t}
              onClick={() => setQuery(t)}
              className="bg-gray-200 px-3 py-1 rounded-full text-sm hover:bg-gray-300"
            >
              {t}
            </button>
          )
        )}
      </div>

      {loading && <p className="text-center text-gray-500">Loading...</p>}

      {/* Summary section */}
      {summary && (
        <div className="bg-blue-50 border-l-4 border-blue-400 p-3 rounded">
          <h3 className="font-bold text-blue-700 mb-1">Summary</h3>
          <p>{summary}</p>
        </div>
      )}

      {/* Results */}
      {results.length > 0 &&
        results.map((r, i) => (
          <div key={i} className="bg-white shadow p-4 rounded space-y-1">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-cyan-700">{r.title}</h3>
              <span className="text-sm bg-blue-100 text-blue-700 px-2 py-1 rounded">
                {r.score ? `Score: ${r.score.toFixed(2)}` : "Research"}
              </span>
            </div>
            <p className="text-gray-700">{r.content}</p>
            {r.url && (
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 underline"
              >
                View Source
              </a>
            )}
          </div>
        ))}

      {!loading && query && results.length === 0 && (
        <p className="text-center text-gray-500 mt-4">
          No research results found.
        </p>
      )}
    </div>
  );
}
