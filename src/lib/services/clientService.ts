import axios, { AxiosError } from "axios";
import api from "../api";
import { IClient, ClientOptionsDto } from "../interfaces/Iclient";
import { ApiResponse } from "../interfaces/apiResponse";
import { CreateClientSchema } from "@/schemas/create-client.schema";
import { UpdateClientSchema } from "@/schemas/update-client.schema";

/**
 * Handle API errors
 * @param {unknown} error - The error to handle
 * @returns {never} - Never returns
 */
const handleApiError = (error: unknown): never => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError;
    if (axiosError.response?.data) {
      const data = axiosError.response.data as { 
        error?: string; 
        code?: string; 
        details?: Array<{ field: string; message: string }>;
        message?: string;
      };
      
      if (data?.code === "VALIDATION_ERROR" && data?.details && data.details.length > 0) {
        const fieldMessages = data.details.map(detail => 
          `${detail.field}: ${detail.message}`
        );
        throw new Error(fieldMessages.join(". "));
      }
      
      throw new Error(data?.message || data?.error || "Erro interno do servidor");
    }
    throw new Error(axiosError.message || "Erro interno do servidor");
  }
  throw new Error((error as Error).message || "Erro interno do servidor");
};

/**
 * Get all clients with filtering, sorting, and pagination
 * @description Get all clients from the API with advanced filtering options
 * @param {ClientOptionsDto} options - Filtering, sorting, and pagination options
 * @throws {AxiosError}
 * @returns {Promise<ApiResponse<IClient[]>>}
 */
export const getClients = async (options?: ClientOptionsDto): Promise<ApiResponse<IClient[]>> => {
  try {
    console.log('=== GET CLIENTS SERVICE ===');
    console.log('Options received:', options);
    
    const queryParams = new URLSearchParams();
    
    if (options?.page) queryParams.set("page", options.page.toString());
    if (options?.limit) queryParams.set("limit", options.limit.toString());
    
    if (options?.search && options.search.trim() !== '') {
      queryParams.set("search", options.search.trim());
    }
    
    if (options?.sort) queryParams.set("sort", options.sort);
    if (options?.orderBy) queryParams.set("orderBy", options.orderBy);
    
    if (options?.where) {
      console.log('Processing where filters:', options.where);
      Object.entries(options.where).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '' && value.toString().trim() !== '') {
          const paramKey = `where[${key}]`;
          const paramValue = value.toString().trim();
          queryParams.set(paramKey, paramValue);
          console.log(`Setting query param: ${paramKey} = ${paramValue}`);
        }
      });
    }

    const queryString = queryParams.toString();
    const url = queryString ? `/clients?${queryString}` : '/clients';
    
    console.log('Final URL:', url);
    console.log('Query string:', queryString);
    
    const response = await api.get(url);
    return {
      message: response.data.message,
      status: response.status,
      data: response.data.data,
    };
  } catch (error) {
    return handleApiError(error);
  }
};

/**
 * Get a client by id
 * @description Get a client by id from the API
 * @param {string} id - The id of the client
 * @throws {AxiosError}
 * @returns {Promise<ApiResponse<IClient>>}
 */
export const getClient = async (id: string): Promise<ApiResponse<IClient>> => {
  try {
    const response = await api.get(`/clients/${id}`);
    return {
      message: response.data.message,
      status: response.status,
      data: response.data.data,
    };
  } catch (error) {
    return handleApiError(error);
  }
};

/**
 * Create a client
 * @description Create a client in the API
 * @param {CreateClientSchema} client - The client to create
 * @throws {AxiosError}
 * @returns {Promise<ApiResponse<IClient>>}
 */
export const createClient = async (client: CreateClientSchema): Promise<ApiResponse<IClient>> => {
  try {
    const response = await api.post("/clients", client);
    return {
      message: response.data.message,
      status: response.status,
      data: response.data.data,
    };
  } catch (error) {
    return handleApiError(error);
  }
};

/**
 * Delete a client
 * @description Delete a client from the API
 * @param {string} id - The id of the client
 * @throws {AxiosError}
 * @returns {Promise<ApiResponse<IClient>>}
 */
export const deleteClient = async (id: string): Promise<ApiResponse<IClient>> => {
  try {
    const response = await api.delete(`/clients/${id}`);
    return {
      message: response.data.message,
      status: response.status,
      data: response.data.data,
    };
  } catch (error) {
    return handleApiError(error);
  }
};

/**
 * Update a client
 * @description Update a client in the API
 * @param {string} id - The id of the client
 * @param {UpdateClientSchema} client - The client data to update
 * @throws {AxiosError}
 * @returns {Promise<ApiResponse<IClient>>}
 */
export const updateClient = async (id: string, client: UpdateClientSchema): Promise<ApiResponse<IClient>> => {
  try {
    const response = await api.put(`/clients/${id}`, client);
    return {
      message: response.data.message,
      status: response.status,
      data: response.data.data,
    };
  } catch (error) {
    return handleApiError(error);
  }
};