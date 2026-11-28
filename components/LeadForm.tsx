"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function LeadForm() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", phone: "", interest: "", preferredContactTime: "" });
  const [error, setError] = useState(""); const [loading, setLoading] = useState(false);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setLoading(true); setError("");
    const res = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    const data = await res.json(); setLoading(false);
    if (!res.ok) { setError(data.error || "Submission failed"); return; }
    router.push(`/thank-you/${data.lead.id}`);
  }
  const input = "w-full border rounded px-3 py-2";
  return (<form onSubmit={submit} className="space-y-4 bg-white p-6 rounded shadow">
    <div><label className="block text-sm font-medium mb-1">Name *</label><input required className={input} value={form.name} onChange={set("name")} /></div>
    <div><label className="block text-sm font-medium mb-1">Phone number *</label><input required className={input} value={form.phone} onChange={set("phone")} placeholder="+234 800 123 4567" /></div>
    <div><label className="block text-sm font-medium mb-1">What are you interested in? *</label><textarea required className={input} rows={4} value={form.interest} onChange={set("interest")} /></div>
    <div><label className="block text-sm font-medium mb-1">Preferred contact time *</label><input required className={input} value={form.preferredContactTime} onChange={set("preferredContactTime")} placeholder="Tomorrow afternoon" /></div>
    {error && <p className="text-red-600 text-sm">{error}</p>}
    <button disabled={loading} className="w-full bg-slate-900 text-white py-2 rounded disabled:opacity-50">{loading ? "Talking to the AI receptionist..." : "Submit"}</button>
  </form>);
}
