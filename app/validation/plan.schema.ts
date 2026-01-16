import { z } from "zod";

export const createPlanSchema = z.object({
  name: z.string().min(1, "El nombre es requerido").default(""),
  description: z.string().default(""),
  price: z.number().min(0, "El precio no puede ser negativo").default(5.0),
  currency: z.enum(["USD", "EUR", "MXN", "GBP"]).default("USD"), // puedes agregar más divisas
  periodDays: z.number().int().min(1, "El periodo debe ser al menos 1 día").default(30),
  isLifetime: z.boolean().default(false),
  isRecurring: z.boolean().default(true),
  trialDays: z.number().int().min(0).default(0),
  maxDevices: z.number().int().min(1).default(20),
  maxProjects: z.number().int().min(0).default(10),
  maxRequests: z.number().int().min(0).default(2000),
  isActive: z.boolean().default(true),
});
