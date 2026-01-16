export default function Dashboard() {
  const user = {
    username: "Steve",
    plan: "Premium",
    status: "Active",
    expires: "Lifetime",
    role:"admin"
  };

  const mods = [
    {
      version: "1.20.1",
      loader: "Fabric",
      file: "/mods/myclient-1.20.1.jar",
    },
    {
      version: "1.19.4",
      loader: "Fabric",
      file: "/mods/myclient-1.19.4.jar",
    },
  ];

  return (
   <main className="flex-1 p-8">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold">Welcome, {user.username}</h1>
          <span className="px-4 py-2 rounded-xl bg-green-500/20 text-green-400">
            {user.status}
          </span>
        </div>

        {/* USER INFO */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <InfoCard title="Plan" value={user.plan} />
          <InfoCard title="Expires" value={user.expires} />
          <InfoCard title="Username" value={user.username} />
        </div>

        {/* DOWNLOADS */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Downloads</h2>

          <div className="bg-zinc-900 rounded-2xl border border-white/10 overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-zinc-800 text-gray-400">
                <tr>
                  <th className="p-4">Version</th>
                  <th className="p-4">Loader</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {mods.map((mod, i) => (
                  <tr key={i} className="border-t border-white/10">
                    <td className="p-4">{mod.version}</td>
                    <td className="p-4">{mod.loader}</td>
                    <td className="p-4">
                      <a
                        href={mod.file}
                        download
                        className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-xl font-semibold"
                      >
                        Download
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
  );
}

function InfoCard({ title, value }) {
  return (
    <div className="bg-zinc-900 p-6 rounded-2xl border border-white/10">
      <p className="text-gray-400">{title}</p>
      <p className="text-2xl font-bold mt-2">{value}</p>
    </div>
  );
}
 