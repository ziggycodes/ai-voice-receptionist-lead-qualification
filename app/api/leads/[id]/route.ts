import { NextResponse } from "next/server";
import { getLead, updateStatus } from "@/lib/store";
export async function GET(_: Request, { params }: { params: { id: string } }) { const lead = getLead(params.id); return lead ? NextResponse.json({ lead }) : NextResponse.json({ error: "Not found" }, { status: 404 }); }
export async function PATCH(req: Request, { params }: { params: { id: string } }) { const { status } = await req.json(); if (!["unreviewed","qualified","rejected"].includes(status)) return NextResponse.json({ error: "Invalid status" }, { status: 400 }); const lead = updateStatus(params.id, status); return lead ? NextResponse.json({ lead }) : NextResponse.json({ error: "Not found" }, { status: 404 }); }
