/**
 * Interface for the address response
 * @interface AddressResponse
 * @property {string} bairro - The neighborhood
 * @property {string} cep - The CEP
 * @property {string} complemento - The complement
 * @property {string} ddd - The DDD
 * @property {string} estado - The state
 * @property {string} gia - The GIA
 * @property {string} ibge - The IBGE
 * @property {string} localidade - The city
 * @property {string} logradouro - The street
 * @property {string} regiao - The region
 * @property {string} siafi - The SIAFI
 * @property {string} uf - The state
 * @property {string} unidade - The unit
 */
export interface AddressResponse {
  bairro: string;
  cep: string;
  complemento: string;
  ddd: string;
  estado: string;
  gia: string;
  ibge: string;
  localidade: string;
  logradouro: string;
  regiao: string;
  siafi: string;
  uf: string;
  unidade: string;
}

/**
 * Fetch address by CEP
 * @param cep - The CEP to fetch the address for
 * @returns The address data
 */
export const fetchAddressByCep = async (cep: string): Promise<AddressResponse> => {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const data = await response.json();
    console.log(data);
    return data;
  };
  