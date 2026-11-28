import { NextRequest, NextResponse } from "next/server";
import { buildTranscript, summarizeLead } from "@/lib/ai";
import { createLead, listLeads } from "@/lib/store";
export async function GET(req: NextRequest) {
  const s = req.nextUrl.searchParams;
  return NextResponse.json({ leads: listLeads({ date: s.get("date") || undefined, interestType: s.get("interestType") || undefined, status: s.get("status") || undefined }) });
}
export async function POST(req: NextRequest) {
  const input = await req.json();
  if (!input.name || !input.phone || !input.interest || !input.preferredContactTime) return NextResponse.json({ error: "All fields are required" }, { status: 400 });
  const summary = await summarizeLead(input);
  const lead = createLead({ id: crypto.randomUUID(), ...input, submittedAt: new Date().toISOString(), transcript: buildTranscript(input), ...summary, status: "unreviewed" });
  return NextResponse.json({ lead }, { status: 201 });
}
