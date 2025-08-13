/**
 * IClient interface
 * @description Interface for the client object
 * @property {string} id - The id of the client
 * @property {string} name - The name of the client
 * @property {string} email - The email of the client
 * @property {string} phone - The phone of the client
 * @property {string} address - The address of the client
 */
export interface IClient {
    id: string;
    name: string;
    email?: string;
    phone?: string;
    cnpj: string;
    sector: string;
    cep: string;
    address: string;
    number: string;
    complement?: string;
    neighborhood: string;
    city: string;
    state: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface ClientFilterDto {
  name?: string;
  email?: string;
  phone?: string;
  cnpj?: string;
  sector?: string;
  cep?: string;
  address?: string;
  number?: string;
  neighborhood?: string;
  city?: string;
  state?: string;
  complement?: string;
}

export interface ClientOptionsDto {
  where?: ClientFilterDto;
  page?: number;
  limit?: number;
  search?: string;
  sort?: 'name' | 'email' | 'cnpj' | 'phone' | 'sector' | 'cep' | 'address' | 'number' | 'neighborhood' | 'city' | 'state' | 'complement' | 'createdAt' | 'updatedAt';
  orderBy?: 'asc' | 'desc';
}
