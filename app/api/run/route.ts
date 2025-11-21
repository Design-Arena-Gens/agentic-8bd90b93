import { NextResponse } from "next/server";
import { runAgent } from "@/lib/agent";

export const runtime = "edge";

export async function POST(request: Request) {
  try {
    const payload = await request.json().catch(() => ({}));
    const response = await runAgent(payload ?? {});

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.error("Agent execution failed", error);
    return NextResponse.json(
      {
        message: "Agent failed to complete the requested run.",
        error:
          error instanceof Error ? error.message : "Unknown agent execution error",
      },
      { status: 500 },
    );
  }
}

export async function GET() {
  return NextResponse.json(
    {
      message:
        "POST to this endpoint with agent parameters to generate viral-ready clip suggestions.",
      samplePayload: {
        keywords: ["ai", "challenge"],
        minimumDuration: 60,
        maximumDuration: 90,
        platforms: ["youtube", "tiktok", "instagram"],
        horizonHours: 18,
      },
    },
    { status: 200 },
  );
}
