"use client";
import { useEffect, useState } from "react";
import LeadDetail from "@/components/LeadDetail";
import StatusBadge from "@/components/StatusBadge";
import Toast from "@/components/Toast";
import { leadsToCsv } from "@/lib/csv";
export default function Admin() {
  const [authed, setAuthed] = useState(false); const [user, setUser] = useState(""); const [pass, setPass] = useState("");
  const [leads, setLeads] = useState<any[]>([]); const [date, setDate] = useState(""); const [type, setType] = useState(""); const [selected, setSelected] = useState<any>(null); const [toast, setToast] = useState("");
  function notify(msg: string) { setToast(msg); setTimeout(() => setToast(""), 3500); }
  async function load() { const q = new URLSearchParams(); if (date) q.set("date", date); if (type) q.set("interestType", type); const d = await (await fetch(`/api/leads?${q}`)).json(); setLeads(d.leads || []); }
  useEffect(() => { if (sessionStorage.getItem("admin") === "1") setAuthed(true); }, []);
  useEffect(() => { if (authed) load(); }, [authed, date, type]);
  function login(e: React.FormEvent) { e.preventDefault(); if (user === "admin" && pass === "admin123") { sessionStorage.setItem("admin", "1"); setAuthed(true); } else notify("Invalid login. Use admin / admin123"); }
  async function onStatus(id: string, status: string) { await fetch(`/api/leads/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) }); notify(`Lead marked ${status}`); load(); if (selected?.id === id) setSelected({ ...selected, status }); }
  async function onFollowUp(id: string) { const d = await (await fetch(`/api/leads/${id}/follow-up`, { method: "POST" })).json(); console.log("Follow-up simulated:", d.message); notify(d.message || "Follow-up sent"); load(); }
  function download() { const blob = new Blob([leadsToCsv(leads)], { type: "text/csv" }); const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `leads-${new Date().toISOString().slice(0,10)}.csv`; a.click(); URL.revokeObjectURL(a.href); notify(`Downloaded ${leads.length} lead(s)`); }
  if (!authed) return (<main className="max-w-sm mx-auto p-6"><form onSubmit={login} className="bg-white p-6 rounded shadow space-y-4"><h1 className="text-xl font-bold">Admin login</h1><input className="w-full border rounded px-3 py-2" placeholder="Username" value={user} onChange={e => setUser(e.target.value)} /><input type="password" className="w-full border rounded px-3 py-2" placeholder="Password" value={pass} onChange={e => setPass(e.target.value)} /><button className="w-full bg-slate-900 text-white py-2 rounded">Login</button><p className="text-xs text-slate-500">Assessment only: admin / admin123</p></form><Toast message={toast} /></main>);
  const types = Array.from(new Set(leads.map(l => l.interestType)));
  return (<main className="max-w-6xl mx-auto p-6"><div className="flex justify-between flex-wrap gap-3 mb-4"><h1 className="text-2xl font-bold">Admin dashboard</h1><button onClick={download} disabled={!leads.length} className="bg-slate-900 text-white px-4 py-2 rounded disabled:opacity-50">Download CSV ({leads.length})</button></div>
    <div className="flex gap-3 flex-wrap mb-4"><input type="date" value={date} onChange={e => setDate(e.target.value)} className="border rounded px-3 py-2" /><select value={type} onChange={e => setType(e.target.value)} className="border rounded px-3 py-2"><option value="">All interest types</option>{types.map(t => <option key={t}>{t}</option>)}</select><button onClick={() => { setDate(""); setType(""); }} className="underline">Clear filters</button></div>
    <div className="bg-white rounded shadow overflow-auto"><table className="w-full text-sm"><thead><tr className="text-left border-b"><th className="p-3">Name</th><th className="p-3">Phone</th><th className="p-3">Interest</th><th className="p-3">Submitted</th><th className="p-3">AI summary</th><th className="p-3">Type</th><th className="p-3">Status</th><th className="p-3">Actions</th></tr></thead>
    <tbody>{leads.map(l => (<tr key={l.id} className="border-b"><td className="p-3">{l.name}</td><td className="p-3">{l.phone}</td><td className="p-3">{l.interest}</td><td className="p-3">{new Date(l.submittedAt).toLocaleString()}</td><td className="p-3 max-w-xs truncate">{l.aiSummary}</td><td className="p-3">{l.interestType}</td><td className="p-3"><StatusBadge status={l.status} /></td><td className="p-3 space-x-2 whitespace-nowrap"><button className="underline" onClick={() => setSelected(l)}>View</button><button className="underline" onClick={() => onFollowUp(l.id)}>Follow-up</button></td></tr>))}</tbody></table>
    {!leads.length && <p className="p-4 text-slate-500">No leads match. Submit a lead from the home page first.</p>}</div>
    <LeadDetail lead={selected} onClose={() => setSelected(null)} onStatus={onStatus} onFollowUp={onFollowUp} /><Toast message={toast} /></main>);
}
