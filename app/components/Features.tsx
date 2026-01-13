// components/AdminFeatures.jsx
export default function AdminFeatures({ features }) {
  return (
    <div className="bg-zinc-900 rounded-2xl border border-white/10 overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-zinc-800 text-gray-400">
          <tr>
            <th className="p-4">Name</th>
            <th className="p-4">Description</th>
            <th className="p-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {features.map((feature) => (
            <tr key={feature.id} className="border-t border-white/10">
              <td className="p-4">{feature.name}</td>
              <td className="p-4">{feature.description}</td>
              <td className="p-4 space-x-2">
                <a className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded-md text-sm">
                  Edit
                </a>
                <a className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-md text-sm">
                  Delete
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
