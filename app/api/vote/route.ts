import { NextResponse } from "next/server";
import { getCopilotById } from "@/lib/copilots";
import { recordVote } from "@/lib/store";

export async function POST(request: Request) {
  const body = await request.json();
  const { winnerId, loserId } = body;

  if (!winnerId || !loserId || winnerId === loserId) {
    return NextResponse.json({ error: "Invalid vote" }, { status: 400 });
  }

  if (!getCopilotById(winnerId) || !getCopilotById(loserId)) {
    return NextResponse.json(
      { error: "Unknown copilot" },
      { status: 400 }
    );
  }

  const result = await recordVote(winnerId, loserId);
  return NextResponse.json(result);
}
