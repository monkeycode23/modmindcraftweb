// components/AdminUsers.jsx
export default function AdminUsers({ users }) {
  return (
    <div className="bg-zinc-900 rounded-2xl border border-white/10 overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-zinc-800 text-gray-400">
          <tr>
            <th className="p-4">Username</th>
            <th className="p-4">Email</th>
            <th className="p-4">Plan</th>
            <th className="p-4">Status</th>
            <th className="p-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="border-t border-white/10">
              <td className="p-4">{user.username}</td>
              <td className="p-4">{user.email}</td>
              <td className="p-4">{user.plan}</td>
              <td className="p-4">{user.status}</td>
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
