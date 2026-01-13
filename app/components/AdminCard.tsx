// components/AdminCard.jsx
export default function AdminCard({ title, href }) {
  return (
    <a
      href={href}
      className="bg-zinc-900 p-6 rounded-2xl border border-white/10 hover:border-blue-500 transition cursor-pointer"
    >
      <p className="text-gray-400">{title}</p>
    </a>
  );
}
