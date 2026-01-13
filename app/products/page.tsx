
import AdminProducts from "../components/Products";
import { listProductsAction } from "../actions/products.action";


export default async function Products( searchParams?: URLSearchParams | { [key: string]: string | string[] | undefined }) {


  // Si searchParams viene como Promise (nuevo Next.js 13+)
  const params = await searchParams  // Desempaquetamos

  // Extraer parámetros
  const page = Number(params?.page || 1)
  const limit = Number(params?.limit || 10)
  const name = params?.name as string | undefined

  const skip = (page - 1) * limit

  const res = await listProductsAction({
    name,
  },page,limit)

  console.log(res)
  return (
   <main className="flex-1 p-8">

       <AdminProducts
       total={res.data.total}
        products={res.data.products}
         currentPage={page}
         itemsPerPage={limit}
          totalPages ={res.data.totalPages }></AdminProducts>
      </main>
  );
}

