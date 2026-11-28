import type { Lead, LeadStatus } from "./types";
// In-memory store for the session. Swap this file for Prisma/SQLite later:
// keep the same function signatures and replace the array with DB queries.
const g = globalThis as unknown as { __leads?: Lead[] };
if (!g.__leads) g.__leads = [];
export const leads = g.__leads;
export function createLead(lead: Lead) { leads.unshift(lead); return lead; }
export function listLeads(filters?: { date?: string; interestType?: string; status?: string }) {
  return leads.filter(l =>
    (!filters?.date || l.submittedAt.slice(0,10) === filters.date) &&
    (!filters?.interestType || l.interestType === filters.interestType) &&
    (!filters?.status || l.status === filters.status));
}
export function getLead(id: string) { return leads.find(l => l.id === id); }
export function updateStatus(id: string, status: LeadStatus) { const l = getLead(id); if (l) l.status = status; return l; }
export function markFollowUp(id: string) { const l = getLead(id); if (l) l.followUpAt = new Date().toISOString(); return l; }
