// components/StatCard.jsx
export default function StatCard({ title, value }) {
  return (
    <div className="bg-zinc-900 p-6 rounded-2xl border border-white/10">
      <p className="text-gray-400">{title}</p>
      <p className="text-2xl font-bold mt-2">{value}</p>
    </div>
  );
}