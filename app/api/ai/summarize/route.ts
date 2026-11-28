import { NextRequest, NextResponse } from "next/server";
import { buildTranscript, summarizeLead } from "@/lib/ai";
// POST /api/ai/summarize - receives lead data, returns the AI (or mocked) summary.
export async function POST(req: NextRequest) {
  const input = await req.json();
  if (!input?.name || !input?.interest) return NextResponse.json({ error: "name and interest are required" }, { status: 400 });
  const summary = await summarizeLead(input);
  return NextResponse.json({ ...summary, transcript: buildTranscript(input), aiSummary: summary.aiSummary });
}
