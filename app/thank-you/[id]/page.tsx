"use client";
import { useEffect, useState } from "react";
export default function ThankYou({ params }: { params: { id: string } }) {
  const [lead, setLead] = useState<any>(null);
  useEffect(() => { fetch(`/api/leads/${params.id}`).then(r => r.json()).then(d => setLead(d.lead)); }, [params.id]);
  if (!lead) return <main className="max-w-xl mx-auto p-6">Loading...</main>;
  return (<main className="max-w-xl mx-auto p-6"><div className="bg-white p-6 rounded shadow space-y-3"><h1 className="text-2xl font-bold">Thank you, {lead.name.split(" ")[0]}!</h1><p>{lead.greeting}</p><h2 className="font-semibold">What our AI receptionist understood</h2><p><strong>Interest:</strong> {lead.summarySentence}</p><p><strong>Preferred contact time:</strong> {lead.detectedTime}</p><p><strong>Interest type:</strong> {lead.interestType}</p><p className="text-slate-600">{lead.aiSummary}</p><a className="underline text-sm" href="/">Submit another lead</a></div></main>);
}
