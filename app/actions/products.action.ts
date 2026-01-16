"use server"
import ProductService from "../service/Product";
import { createProductSchema } from "../validation/product.schema";

export async function createProductAction(
  state: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = createProductSchema.safeParse({
    name: formData.get("name"),
    version: formData.get("version"),
    description: formData.get("description"),
    url: formData.get("url"),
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




export async function listProductsAction(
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
