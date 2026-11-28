import type { Lead } from "./types";
const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
export function leadsToCsv(leads: Lead[]): string {
  const head = ["Name","Phone","Interest","Interest Type","Preferred Contact Time","Detected Time","Status","Submitted At","Follow Up At","AI Summary","Transcript"];
  const rows = leads.map(l => [l.name,l.phone,l.interest,l.interestType,l.preferredContactTime,l.detectedTime,l.status,l.submittedAt,l.followUpAt||"",l.aiSummary,l.transcript].map(esc).join(","));
  return [head.map(esc).join(","), ...rows].join("\r\n");
}
