import { z } from "zod";

/**
 * Schema for updating a client
 * @description Schema for updating a client with validation
 */
export const updateClientSchema = z.object({
  name: z.string().min(1, "Nome é obrigatório").min(2, "Nome deve ter pelo menos 2 caracteres"),
  email: z.string().optional().refine((value) => {
    if (!value) return true;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }, { message: "O campo Email deve ser um email válido" }).optional().or(z.literal("")),
  phone: z.string().min(10, "Telefone deve ter pelo menos 10 dígitos").optional().or(z.literal("")),
  cnpj: z.string().min(14, "CNPJ deve ter 14 dígitos").max(14, "CNPJ deve ter 14 dígitos"),
  sector: z.string().min(1, "Setor é obrigatório").min(2, "Setor deve ter pelo menos 2 caracteres"),
  cep: z.string().min(8, "CEP deve ter 8 dígitos").max(8, "CEP deve ter 8 dígitos"),
  address: z.string().min(1, "Endereço é obrigatório").min(5, "Endereço deve ter pelo menos 5 caracteres"),
  number: z.string().min(1, "Número é obrigatório").min(1, "Número deve ter pelo menos 1 caractere"),
  complement: z.string().optional().or(z.literal("")),
  neighborhood: z.string().min(1, "Bairro é obrigatório").min(2, "Bairro deve ter pelo menos 2 caracteres"),
  city: z.string().min(1, "Cidade é obrigatória").min(2, "Cidade deve ter pelo menos 2 caracteres"),
  state: z.string().min(1, "Estado é obrigatório").min(2, "Estado deve ter pelo menos 2 caracteres").max(2, "Estado deve ter no máximo 2 caracteres"),
});

export type UpdateClientSchema = z.infer<typeof updateClientSchema>;
