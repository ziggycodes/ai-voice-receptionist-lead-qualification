import { NextResponse } from "next/server";
import { markFollowUp } from "@/lib/store";
export async function POST(_: Request, { params }: { params: { id: string } }) { const lead = markFollowUp(params.id); if (!lead) return NextResponse.json({ error: "Not found" }, { status: 404 }); const message = `Follow-up sent to ${lead.name} on ${lead.phone}`; console.log("[follow-up]", message, lead.followUpAt); return NextResponse.json({ lead, message }); }
