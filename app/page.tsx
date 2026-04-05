"use client";

import { useState, useCallback } from "react";
import { copilots, type Copilot } from "@/lib/copilots";

function getRandomPair(): [Copilot, Copilot] {
  const shuffled = [...copilots].sort(() => Math.random() - 0.5);
  return [shuffled[0], shuffled[1]];
}

export default function VotePage() {
  const [pair, setPair] = useState<[Copilot, Copilot]>(getRandomPair);
  const [voting, setVoting] = useState(false);
  const [voted, setVoted] = useState<string | null>(null);
  const [voteCount, setVoteCount] = useState(0);

  const handleVote = useCallback(
    async (winnerId: string) => {
      if (voting) return;
      setVoting(true);
      setVoted(winnerId);

      const loserId = pair[0].id === winnerId ? pair[1].id : pair[0].id;

      try {
        await fetch("/api/vote", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ winnerId, loserId }),
        });
        setVoteCount((c) => c + 1);
      } catch {
        // Vote failed silently — next round will still work
      }

      setTimeout(() => {
        setPair(getRandomPair());
        setVoted(null);
        setVoting(false);
      }, 600);
    },
    [voting, pair]
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tight mb-3">
          Which Copilot is better?
        </h1>
        <p className="text-[var(--muted)] text-lg">
          Microsoft has at least 78 products called &ldquo;Copilot&rdquo;.
          <br />
          Click the one you think is better. We&apos;ll do the math.
        </p>
        {voteCount > 0 && (
          <p className="text-sm text-[var(--muted)] mt-2">
            You&apos;ve voted {voteCount} time{voteCount !== 1 ? "s" : ""}{" "}
            this session
          </p>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {pair.map((copilot) => (
          <button
            key={copilot.id}
            onClick={() => handleVote(copilot.id)}
            disabled={voting}
            className={`
              text-left p-8 rounded-xl border-2 bg-[var(--card)] card-hover
              ${
                voted === copilot.id
                  ? "border-[var(--success)] bg-green-50"
                  : voted && voted !== copilot.id
                    ? "border-[var(--danger)] opacity-60"
                    : "border-[var(--border)] hover:border-[var(--accent)]"
              }
              ${voting ? "cursor-not-allowed" : "cursor-pointer"}
              transition-all duration-200
            `}
          >
            <span className="inline-block text-xs font-medium uppercase tracking-wider text-[var(--muted)] mb-3 px-2 py-1 bg-gray-100 rounded">
              {copilot.category}
            </span>
            <h2 className="text-xl font-semibold mb-3">{copilot.name}</h2>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              {copilot.description}
            </p>
          </button>
        ))}
      </div>

      <div className="text-center mt-8">
        <button
          onClick={() => {
            setPair(getRandomPair());
            setVoted(null);
          }}
          disabled={voting}
          className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] underline transition-colors"
        >
          Skip this matchup
        </button>
      </div>
    </div>
  );
}
