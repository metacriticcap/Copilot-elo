"use client";

import { useState, useEffect } from "react";
import type { Copilot } from "@/lib/copilots";
import type { CopilotStats } from "@/lib/store";

type RankedCopilot = Copilot & CopilotStats;

export default function LeaderboardPage() {
  const [data, setData] = useState<{
    leaderboard: RankedCopilot[];
    totalVotes: number;
  } | null>(null);
  const [filter, setFilter] = useState<string>("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/ratings")
      .then((res) => res.json())
      .then(setData)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12 text-center text-[var(--muted)]">
        Loading rankings...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12 text-center text-[var(--danger)]">
        Failed to load leaderboard. Is your Vercel KV configured?
      </div>
    );
  }

  const categories = [
    "All",
    ...Array.from(new Set(data.leaderboard.map((c) => c.category))),
  ];

  const filtered =
    filter === "All"
      ? data.leaderboard
      : data.leaderboard.filter((c) => c.category === filter);

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold tracking-tight mb-3">
          Leaderboard
        </h1>
        <p className="text-[var(--muted)]">
          {data.totalVotes.toLocaleString()} total votes cast
        </p>
      </div>

      <div className="flex flex-wrap gap-2 justify-center mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`
              text-xs font-medium px-3 py-1.5 rounded-full border transition-colors
              ${
                filter === cat
                  ? "bg-[var(--foreground)] text-[var(--background)] border-[var(--foreground)]"
                  : "bg-[var(--card)] text-[var(--muted)] border-[var(--border)] hover:border-[var(--foreground)]"
              }
            `}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="bg-[var(--card)] rounded-xl border border-[var(--border)] overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[var(--border)] text-xs uppercase tracking-wider text-[var(--muted)]">
              <th className="text-left px-6 py-3 w-12">#</th>
              <th className="text-left px-6 py-3">Copilot</th>
              <th className="text-left px-6 py-3 hidden sm:table-cell">
                Category
              </th>
              <th className="text-right px-6 py-3">Elo</th>
              <th className="text-right px-6 py-3 hidden sm:table-cell">
                W / L
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((copilot, i) => {
              const totalGames = copilot.wins + copilot.losses;
              const winRate =
                totalGames > 0
                  ? ((copilot.wins / totalGames) * 100).toFixed(1)
                  : "—";
              return (
                <tr
                  key={copilot.id}
                  className="border-b border-[var(--border)] last:border-b-0 hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 text-sm text-[var(--muted)] font-mono">
                    {i + 1}
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-sm">
                      {copilot.name}
                    </div>
                    <div className="text-xs text-[var(--muted)] mt-0.5 line-clamp-1 max-w-md">
                      {copilot.description}
                    </div>
                  </td>
                  <td className="px-6 py-4 hidden sm:table-cell">
                    <span className="text-xs px-2 py-1 bg-gray-100 rounded text-[var(--muted)]">
                      {copilot.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right font-mono text-sm font-semibold">
                    {copilot.rating}
                  </td>
                  <td className="px-6 py-4 text-right hidden sm:table-cell text-sm text-[var(--muted)]">
                    <span className="text-[var(--success)]">
                      {copilot.wins}
                    </span>
                    {" / "}
                    <span className="text-[var(--danger)]">
                      {copilot.losses}
                    </span>
                    {totalGames > 0 && (
                      <span className="ml-2 text-xs">({winRate}%)</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
