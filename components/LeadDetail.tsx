import StatusBadge from "./StatusBadge";
export default function LeadDetail({ lead, onClose, onStatus, onFollowUp }: any) {
  if (!lead) return null;
  return (<div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-40"><div className="bg-white rounded shadow max-w-2xl w-full max-h-[90vh] overflow-auto p-6 space-y-4">
    <div className="flex justify-between"><h2 className="text-xl font-bold">{lead.name}</h2><button onClick={onClose}>Close</button></div>
    <p><strong>Phone:</strong> {lead.phone}</p><p><strong>Interest:</strong> {lead.interest}</p>
    <p><strong>Preferred / detected time:</strong> {lead.preferredContactTime} / {lead.detectedTime}</p>
    <p><strong>Interest type:</strong> {lead.interestType}</p><p><strong>Status:</strong> <StatusBadge status={lead.status} /></p>
    <p><strong>Submitted:</strong> {new Date(lead.submittedAt).toLocaleString()}</p>
    <div><h3 className="font-semibold">AI summary</h3><p>{lead.aiSummary}</p></div>
    <div><h3 className="font-semibold">Full simulated call transcript</h3><pre className="whitespace-pre-wrap bg-slate-50 p-3 rounded text-sm">{lead.transcript}</pre></div>
    <div className="flex gap-2 flex-wrap"><select value={lead.status} onChange={e => onStatus(lead.id, e.target.value)} className="border rounded px-2 py-2"><option value="unreviewed">Unreviewed</option><option value="qualified">Qualified</option><option value="rejected">Rejected</option></select>
    <button onClick={() => onFollowUp(lead.id)} className="bg-slate-900 text-white px-4 py-2 rounded">Trigger follow-up</button></div>
  </div></div>);
}
