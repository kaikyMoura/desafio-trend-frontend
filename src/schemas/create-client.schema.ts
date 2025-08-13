import { z } from "zod";

/**
 * CreateClientSchema
 * @description Schema to validate the data for creating a new client
 * @returns {z.ZodObject<{name: z.ZodString, cnpj: z.ZodString, sector: z.ZodString}>} - The schema for creating a new client
 */
export const createClientSchema = z.object({
  name: z.string().min(1, { message: "O campo Nome é obrigatório" }),
  email: z.string().optional().refine((value) => {
    if (!value) return true;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }, { message: "O campo Email deve ser um email válido" }),
  phone: z.string().optional(),
  cnpj: z.string().min(1, { message: "O campo CNPJ é obrigatório" }).refine((value) => {
    return value.length === 14;
  }, { message: "O campo CNPJ deve ter 14 dígitos" }),
  sector: z.string().min(1, { message: "O campo Setor é obrigatório" }),
  cep: z.string().min(1, { message: "O campo CEP é obrigatório" }),
  address: z.string().min(1, { message: "O campo Endereço é obrigatório" }),
  number: z.string().min(1, { message: "O campo Número é obrigatório" }),
  complement: z.string().optional(),
  neighborhood: z.string().min(1, { message: "O campo Bairro é obrigatório" }),
  city: z.string().min(1, { message: "O campo Cidade é obrigatório" }),
  state: z.string().min(1, { message: "O campo Estado é obrigatório" }),
});

/**
 * CreateClientSchema
 * @description Type for the data for creating a new client
 * @returns {z.infer<typeof createClientSchema>} - The type for creating a new client
 */
export type CreateClientSchema = z.infer<typeof createClientSchema>;
