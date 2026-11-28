export default function StatusBadge({ status }: { status: string }) {
  const cls = status === "qualified" ? "bg-green-100 text-green-800" : status === "rejected" ? "bg-red-100 text-red-800" : "bg-amber-100 text-amber-800";
  return <span className={`px-2 py-1 rounded text-xs font-medium capitalize ${cls}`}>{status}</span>;
}
