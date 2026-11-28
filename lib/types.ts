export type LeadStatus = "unreviewed" | "qualified" | "rejected";
export interface AiSummary { greeting: string; summarySentence: string; detectedTime: string; interestType: string; aiSummary: string; }
export interface Lead { id: string; name: string; phone: string; interest: string; preferredContactTime: string; submittedAt: string; transcript: string; greeting: string; summarySentence: string; detectedTime: string; interestType: string; aiSummary: string; status: LeadStatus; followUpAt?: string; }
export interface LeadInput { name: string; phone: string; interest: string; preferredContactTime: string; }
