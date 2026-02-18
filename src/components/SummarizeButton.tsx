"use client";

import { useState } from "react";

export default function SummarizeButton({ text }: { text: string }) {
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSummarize = async () => {
    setLoading(true);

    const res = await fetch("/api/summarize", {
      method: "POST",
      body: JSON.stringify({ text }),
    });

    const data = await res.json();

    setSummary(data.summary);
    setLoading(false);
  };

  return (
    <div className="mt-3">
      <button
        onClick={handleSummarize}
        className="bg-black text-white px-3 py-1 rounded text-sm"
      >
        {loading ? "Summarizing..." : "Summarize"}
      </button>

      {summary && (
        <p className="text-sm text-gray-700 mt-2">
          {summary}
        </p>
      )}
    </div>
  );
}
