"use server"
import ProductService from "../service/Product";
import { createProductSchema } from "../validation/product.schema";
import { createPlanSchema } from "../validation/plan.schema";
export async function createPlanAction(
  state: FormState,
  formData: FormData
): Promise<FormState> {

  const validatedFields = createProductSchema.safeParse({
    
        name: String(formData.get("name")),
        description: String(formData.get("description")),
        price: Number(formData.get("price")),
        currency: String(formData.get("currency")),
        periodDays: Number(formData.get("periodDays") || 0),
        isLifetime: formData.get("isLifetime") === "on",
        isRecurring: formData.get("isRecurring") === "on",
        maxDevices: Number(formData.get("maxDevices") || 1),
        maxProjects: Number(formData.get("maxProjects") || 0) || null,
        maxRequests: Number(formData.get("maxRequests") || 0) || null,
        isActive: formData.get("isActive") === "on",
      
    });

  
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { name, version, description, url } = validatedFields.data;
  const licenceReq = formData.get("licenceReq")=="on" ? true :false ;

  try {


    console.log(formData)

    const service = new ProductService()


    const created = await service.createProduct( { name, version, description, url, licenceReq } )

    
  } catch (error) {

     console.error("❌ Signup error:", error);
        return {
          errors: {
            general: ["Ocurrió un error al crear el usuario."],
          },
        };

  }
}




export async function listPlanesAction(
  filter:any,page:number,limit:number
): Promise<FormState> {


    try {
        

    const service = new ProductService()


    const products = await service.listProducts(filter,{
        page:page ?? 1,
        limit:limit ?? 5
    } )

    
        return {
            data:products,
            errors:{}
        }
    } catch (error) {
           console.error("❌ Signup error:", error);
        return {
          errors: {
            general: ["Ocurrió un error al crear el usuario."],
          },
        };
    }
}
