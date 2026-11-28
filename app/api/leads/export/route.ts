import { NextRequest, NextResponse } from "next/server";
import { listLeads } from "@/lib/store";
import { leadsToCsv } from "@/lib/csv";
export async function GET(req: NextRequest) { const s = req.nextUrl.searchParams; const csv = leadsToCsv(listLeads({ date: s.get("date") || undefined, interestType: s.get("interestType") || undefined })); return new NextResponse(csv, { headers: { "Content-Type": "text/csv", "Content-Disposition": `attachment; filename="leads-${new Date().toISOString().slice(0,10)}.csv"` } }); }
