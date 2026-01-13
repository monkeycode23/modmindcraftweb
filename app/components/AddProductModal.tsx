
"use client"
import React,{useActionState,useState} from 'react'
import { createProductAction } from '../actions/products.action';
export default function AddProductModal({editingProduct,onClose}) {


      const [formData, setFormData] = useState({
    name: "",
    version: "",
    description: "",
    licenceReq:false,
    url:""
  });
      //  const {setUser,setToken} = useUserStore()


  const [state, formAction, isPending] = useActionState(
    async (prevState: any, formData: FormData) => {
      const res = await createProductAction(prevState, formData)     
      console.log(res)
     /*  if(res && res.data){
        const {username,email,role,_id} = res?.data
        router.push("/dashboard")
      } */
      return res
    },
    {errors:{}}
  )

    const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

    const handleSave = () => {
    if (editingProduct) {
      console.log("Edit product:", formData);
      // Aquí llama tu API para editar
    } else {
      console.log("Add product:", formData);
      // Aquí llama tu API para crear
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-zinc-900 p-8 rounded-2xl w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4">
              {editingProduct ? "Edit Product" : "Add Product"}
            </h2>
            
            <form action={formAction}>
            <div className="flex flex-col gap-4">
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                className="p-3 rounded-md bg-zinc-800 border border-white/10"
              />
               {Array.isArray((state?.errors as any)?.name) && (
              <p className="mt-1 text-sm text-red-600">{(state?.errors as any).name.join(', ')}</p>
            )}
              <input
                type="text"
                name="version"
                placeholder="Version"
                value={formData.version}
                onChange={handleChange}
                className="p-3 rounded-md bg-zinc-800 border border-white/10"
              />
               {Array.isArray((state?.errors as any)?.version) && (
              <p className="mt-1 text-sm text-red-600">{(state?.errors as any).version.join(', ')}</p>
            )}
              <textarea
                name="description"
                placeholder="Description"
                value={formData.description}
                onChange={handleChange}
                className="p-3 rounded-md bg-zinc-800 border border-white/10"
              />
               {Array.isArray((state?.errors as any)?.description) && (
              <p className="mt-1 text-sm text-red-600">{(state?.errors as any).description.join(', ')}</p>
            )}
               <input
                type="text"
                name="url"
                placeholder="url"
                value={formData.url}
                onChange={handleChange}
                className="p-3 rounded-md bg-zinc-800 border border-white/10"
              />
               {Array.isArray((state?.errors as any)?.url) && (
              <p className="mt-1 text-sm text-red-600">{(state?.errors as any).url.join(', ')}</p>
            )}

             <label className="flex items-center gap-3 mt-2">
            <input
              type="checkbox"
              name="licenceReq"
              checked={formData.licenceReq} // ✅ Asegúrate de agregarlo a tu state
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, licenceReq: e.target.checked }))
              }
              className="w-5 h-5 rounded border border-white/20 bg-zinc-800 accent-blue-600 focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-gray-300 select-none">Requires License</span>
          </label>
             
            </div>

            <div className="flex justify-end gap-4 mt-6">
              <button
                onClick={()=>onClose()}
                className="px-4 py-2 rounded-xl border border-white/10 hover:bg-white/10"
              >
                Cancel
              </button>
              <button
               
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700"
              >
                {isPending ? "creando..." : "crear producto"}
              </button>
            </div>
            </form>
          </div>
        </div>
  )
}
