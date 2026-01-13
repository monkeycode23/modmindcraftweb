import { z } from "zod"

export const createProductSchema = z.object({
  name: z.string().min(1, "El nombre es obligatorio").max(100, "no debe exeder los 100 caracteres "),
  version: z.string().min(1, "La versión es obligatoria").max(20, "no debe exeder los 200 caracteres "),
  description: z.string().min(1, "La descripción es obligatoria").max(200, "no debe exeder los 200 caracteres "),
 
   url: z.string().min(1, "la url es obligatoria ").max(200, "no debe exeder los 200 caracteres ")
   .url("Debe ser un formato de url valido "),
})


export const editProductSchema = z.object({
  name: z.string().min(1).optional(),
  version: z.string().min(1).optional(),
  description: z.string().min(1).optional(),
  downloads: z.number().int().nonnegative().optional(),
})