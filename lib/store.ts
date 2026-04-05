import { Redis } from "@upstash/redis";
import { copilots } from "./copilots";
import { calculateNewRatings, DEFAULT_RATING } from "./elo";

const redis = Redis.fromEnv();

export interface CopilotStats {
  rating: number;
  wins: number;
  losses: number;
}

function statsKey(id: string): string {
  return `copilot:${id}`;
}

export async function getStats(id: string): Promise<CopilotStats> {
  const stats = await redis.get<CopilotStats>(statsKey(id));
  return stats ?? { rating: DEFAULT_RATING, wins: 0, losses: 0 };
}

export async function getAllStats(): Promise<
  Record<string, CopilotStats>
> {
  const pipeline = redis.pipeline();
  for (const copilot of copilots) {
    pipeline.get(statsKey(copilot.id));
  }
  const results = await pipeline.exec<(CopilotStats | null)[]>();

  const statsMap: Record<string, CopilotStats> = {};
  copilots.forEach((copilot, i) => {
    statsMap[copilot.id] = results[i] ?? {
      rating: DEFAULT_RATING,
      wins: 0,
      losses: 0,
    };
  });
  return statsMap;
}

export async function recordVote(
  winnerId: string,
  loserId: string
): Promise<{ winner: CopilotStats; loser: CopilotStats }> {
  const [winnerStats, loserStats] = await Promise.all([
    getStats(winnerId),
    getStats(loserId),
  ]);

  const { newWinnerRating, newLoserRating } = calculateNewRatings(
    winnerStats.rating,
    loserStats.rating
  );

  const newWinner: CopilotStats = {
    rating: newWinnerRating,
    wins: winnerStats.wins + 1,
    losses: winnerStats.losses,
  };

  const newLoser: CopilotStats = {
    rating: newLoserRating,
    wins: loserStats.wins,
    losses: loserStats.losses + 1,
  };

  await Promise.all([
    redis.set(statsKey(winnerId), newWinner),
    redis.set(statsKey(loserId), newLoser),
    redis.incr("total_votes"),
  ]);

  return { winner: newWinner, loser: newLoser };
}

export async function getTotalVotes(): Promise<number> {
  return (await redis.get<number>("total_votes")) ?? 0;
}
