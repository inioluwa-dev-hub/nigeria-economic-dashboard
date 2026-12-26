"use client";

import { useState } from "react";

type EconomicSummary = {
  gdpGrowth: { value: number; year: number };
  inflation: { value: number; year: number };
  population: { value: number; year: number };
  unemployment: { value: number; year: number };
};

type Insights = {
  summary: string;
  observations: string[];
  implications: string[];
  cautions: string[];
};

export default function AIInsights({
  data,
}: {
  data: EconomicSummary;
}) {
  const [insights, setInsights] = useState<Insights | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generateInsights() {
    setLoading(true);
    setError("");
    setInsights(null);

    try {
      const response = await fetch("/api/insights", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Something went wrong.");
      }

      setInsights(result);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to generate insights."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mt-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-gray-900">
          AI Economic Insights
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Get an AI-powered explanation of Nigeria's economic indicators.
        </p>
      </div>

      <button
        onClick={generateInsights}
        disabled={loading}
        className="rounded-lg bg-green-700 px-5 py-3 font-medium text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Analysing economic data..." : "Generate AI Insights"}
      </button>

      {loading && (
        <p className="mt-4 text-sm text-gray-500" aria-live="polite">
          Please wait while AI analyses the data...
        </p>
      )}

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 p-4 text-sm text-red-700">
          {error}
        </p>
      )}

      {insights && (
  <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">

    {/* Summary */}
    <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
      <h3 className="mb-3 text-lg font-bold text-blue-900">
        📊 Summary
      </h3>
      <p className="text-sm leading-7 text-blue-800">
        {insights.summary}
      </p>
    </div>

    {/* Observations */}
    <div className="rounded-xl border border-green-200 bg-green-50 p-5">
      <h3 className="mb-3 text-lg font-bold text-green-900">
        🔍 Observations
      </h3>
      <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-green-800">
        {insights.observations.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>

    {/* Implications */}
    <div className="rounded-xl border border-purple-200 bg-purple-50 p-5">
      <h3 className="mb-3 text-lg font-bold text-purple-900">
        💡 Implications
      </h3>
      <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-purple-800">
        {insights.implications.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>

    {/* Cautions */}
    <div className="rounded-xl border border-orange-200 bg-orange-50 p-5">
      <h3 className="mb-3 text-lg font-bold text-orange-900">
        ⚠️ Cautions
      </h3>
      <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-orange-800">
        {insights.cautions.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>

  </div>
)}
    </section>
  );
}