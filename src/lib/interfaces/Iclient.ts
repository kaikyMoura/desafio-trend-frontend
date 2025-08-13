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

/**
 * ClientFilterDto interface
 * @description Interface for the client filter object
 * @property {string} name - The name of the client
 * @property {string} email - The email of the client
 * @property {string} phone - The phone of the client
 * @property {string} cnpj - The cnpj of the client
 * @property {string} sector - The sector of the client
 * @property {string} cep - The cep of the client
 * @property {string} address - The address of the client
 * @property {string} number - The number of the client
 * @property {string} neighborhood - The neighborhood of the client
 * @property {string} city - The city of the client
 * @property {string} state - The state of the client
 * @property {string} complement - The complement of the client
 */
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

/**
 * ClientOptionsDto interface
 * @description Interface for the client options object
 * @property {ClientFilterDto} where - The where of the client
 * @property {number} page - The page of the client
 * @property {number} limit - The limit of the client
 * @property {string} search - The search of the client
 * @property {string} sort - The sort of the client
 * @property {string} orderBy - The orderBy of the client
 */
export interface ClientOptionsDto {
  where?: ClientFilterDto;
  page?: number;
  limit?: number;
  search?: string;
  sort?: 'name' | 'email' | 'cnpj' | 'phone' | 'sector' | 'cep' | 'address' | 'number' | 'neighborhood' | 'city' | 'state' | 'complement' | 'createdAt' | 'updatedAt';
  orderBy?: 'asc' | 'desc';
}
