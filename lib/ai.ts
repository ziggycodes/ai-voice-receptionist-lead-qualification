import type { AiSummary, LeadInput } from "./types";
export function buildTranscript(input: LeadInput): string {
  return [
    "Receptionist: Hello, thank you for calling. How can I help you today?",
    `Caller: Hi, my name is ${input.name}. ${input.interest}`,
    `Receptionist: Thank you. When would be the best time to contact you?`,
    `Caller: ${input.preferredContactTime}. My phone number is ${input.phone}.`,
    "Receptionist: Perfect, I have noted that. Someone from our team will follow up with you then."
  ].join("\n");
}
export function classifyInterest(interest: string): string {
  const t = interest.toLowerCase();
  if (t.includes("tax")) return "Tax Consultation";
  if (t.includes("fashion") || t.includes("resell") || t.includes("cloth")) return "Fashion Reselling";
  if (t.includes("price") || t.includes("cost") || t.includes("quote")) return "Pricing Enquiry";
  if (t.includes("book") || t.includes("appointment")) return "Booking";
  if (t.includes("buy") || t.includes("purchase") || t.includes("sales")) return "Sales Enquiry";
  if (t.includes("help") || t.includes("support") || t.includes("problem")) return "Support";
  return "General Enquiry";
}
export function mockSummarize(input: LeadInput): AiSummary {
  const interestType = classifyInterest(input.interest);
  const firstName = input.name.trim().split(/\s+/)[0] || "there";
  const greeting = `Hello ${firstName}, thank you for getting in touch with us.`;
  const clean = input.interest.trim().replace(/\s+/g, " ").replace(/\.$/, "");
  const summarySentence = `${input.name} is interested in: ${clean.charAt(0).toLowerCase() + clean.slice(1)}.`;
  const detectedTime = input.preferredContactTime.trim();
  const aiSummary = `${greeting} ${summarySentence} Preferred contact time: ${detectedTime}. Interest type: ${interestType}.`;
  return { greeting, summarySentence, detectedTime, interestType, aiSummary };
}
export async function summarizeLead(input: LeadInput): Promise<AiSummary> {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return mockSummarize(input);
  try {
    const transcript = buildTranscript(input);
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({ model: process.env.OPENAI_MODEL || "gpt-4o-mini", response_format: { type: "json_object" },
        messages: [
          { role: "system", content: "You are an AI voice receptionist. Return JSON only with keys: greeting, summarySentence (one sentence restating the lead interest), detectedTime, interestType (short category e.g. Tax Consultation, Fashion Reselling), aiSummary (one string combining all of the above)." },
          { role: "user", content: transcript }
        ] })
    });
    if (!res.ok) throw new Error("OpenAI request failed");
    const data = await res.json();
    const parsed = JSON.parse(data.choices[0].message.content);
    if (!parsed.greeting || !parsed.summarySentence || !parsed.interestType) throw new Error("Incomplete AI response");
    return { detectedTime: input.preferredContactTime, ...parsed };
  } catch { return mockSummarize(input); }
}
