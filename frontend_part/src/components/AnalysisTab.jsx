import { useState } from "react";
import axios from "axios";

export default function AnalysisTab() {
  const [file, setFile] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleUpload = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    try {
      // Call backend via Vite proxy
      const res = await axios.post("/api/analyze-image", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setAnalysis(res.data.analysis || null);
    } catch (err) {
      console.error(err);
      alert("Error analyzing file from server");
    } finally {
      setLoading(false);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragover" || e.type === "dragenter") setDragActive(true);
    if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {/* Drag & Drop / File Upload */}
      <div
        className={`border-2 border-dashed rounded-lg p-6 cursor-pointer bg-gray-50 ${
          dragActive ? "bg-cyan-50 border-cyan-400" : ""
        }`}
        onDragOver={handleDrag}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={() => document.querySelector('input[type="file"]').click()}
      >
        <p>{file ? `Selected file: ${file.name}` : "Drag & drop a file or click to select"}</p>
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="hidden"
        />
      </div>

      {/* Analyze button */}
      <button
        onClick={handleUpload}
        className="bg-cyan-600 text-white px-6 py-2 rounded hover:bg-cyan-700 disabled:bg-gray-300"
        disabled={!file || loading}
      >
        {loading ? "Analyzing..." : "Analyze"}
      </button>

      {/* Analysis results */}
      {analysis && (
  <div className="mt-6 bg-white shadow p-4 rounded space-y-4">
    <div>
      <h3 className="font-bold">Summary</h3>
      <p>{analysis.summary}</p>
    </div>

    <div>
      <h3 className="font-bold">Key Findings</h3>
      <ul>
        {analysis.key_findings.map((item, i) => (
          <li key={i}>• {item}</li>
        ))}
      </ul>
    </div>

    <div>
      <h3 className="font-bold">Recommendations</h3>
      <ul>
        {analysis.recommendations.map((item, i) => (
          <li key={i}>• {item}</li>
        ))}
      </ul>
    </div>

    <div>
      <h3 className="font-bold">Next Steps</h3>
      <ul>
        {analysis.next_steps.map((item, i) => (
          <li key={i}>• {item}</li>
        ))}
      </ul>
    </div>
  </div>
)}
      {/* Medical disclaimer */}
      {/* <p className="mt-4 text-xs text-red-500 text-center">
        ⚠️ For informational purposes only - Always consult healthcare professionals
      </p> */}
    </div>
  );
}
