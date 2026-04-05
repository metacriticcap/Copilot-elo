import { NextResponse } from "next/server";
import { copilots } from "@/lib/copilots";
import { getAllStats, getTotalVotes } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  const [allStats, totalVotes] = await Promise.all([
    getAllStats(),
    getTotalVotes(),
  ]);

  const leaderboard = copilots
    .map((copilot) => ({
      ...copilot,
      ...allStats[copilot.id],
    }))
    .sort((a, b) => b.rating - a.rating);

  return NextResponse.json({ leaderboard, totalVotes });
}
