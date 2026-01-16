import AdminPlanes from "../components/Plans";
import AdminProducts from "../components/Products";
import { listPlanesAction } from "../actions/planes.action";


export default function Products() {


  return (
   <main className="flex-1 p-8">

       <AdminPlanes planes={[]} page={1} totalPages={1}></AdminPlanes>
      </main>
  );
}

