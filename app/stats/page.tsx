import AdminProducts from "../components/Products";

export default function Products() {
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

       <AdminProducts products={[]}></AdminProducts>
      </main>
  );
}

