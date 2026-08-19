"use client";

import { useState, type FormEvent } from "react";
import { OSM_CATEGORIES, type OsmCategoryKey } from "@/lib/osmCategories";
import { DiscoverResultsList } from "@/components/discover/DiscoverResultsList";

type ResultLead = { id: string; businessName: string; category: string };
type SearchResponse = { created: ResultLead[]; skippedCount: number; totalFound: number };

const CATEGORY_OPTIONS = Object.entries(OSM_CATEGORIES) as [OsmCategoryKey, { label: string }][];

export function DiscoverSearchForm() {
  const [category, setCategory] = useState<OsmCategoryKey>(CATEGORY_OPTIONS[0][0]);
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SearchResponse | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!location.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/discover/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category, location }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message ?? "Search failed. Try again.");
        return;
      }
      setResult(data);
    } catch {
      setError("Search failed. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as OsmCategoryKey)}
          className="rounded-full border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
        >
          {CATEGORY_OPTIONS.map(([key, def]) => (
            <option key={key} value={key}>
              {def.label}
            </option>
          ))}
        </select>
        <div className="flex gap-2">
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Austin, TX"
            className="flex-1 rounded-full border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-900 outline-none focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
          />
          <button
            type="submit"
            disabled={loading || !location.trim()}
            className="shrink-0 rounded-full bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900"
          >
            {loading ? "Searching…" : "Search"}
          </button>
        </div>
      </form>
      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
      {result && <DiscoverResultsList result={result} />}
    </div>
  );
}
