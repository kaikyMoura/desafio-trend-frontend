"use client";

import { IClient, ClientOptionsDto } from "@/lib/interfaces/Iclient";
import { getClients } from "@/lib/services/clientService";
import { useEffect, useState, useCallback, useRef } from "react";

/**
 * useClients hook
 * @description Hook to fetch clients from the API with filtering, sorting, and pagination
 * @param {ClientOptionsDto} initialOptions - Initial filtering options
 * @returns {Object} - Object with clients, loading, error, refresh, and updateFilters functions
 */
const useClients = (initialOptions?: ClientOptionsDto): { 
  clients: IClient[], 
  loading: boolean, 
  error: string | null, 
  refresh: () => void,
  updateFilters: (newOptions: Partial<ClientOptionsDto>) => void,
  currentFilters: ClientOptionsDto
} => {
  const [clients, setClients] = useState<IClient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentFilters, setCurrentFilters] = useState<ClientOptionsDto>(initialOptions || {});
  const isInitialMount = useRef(true);
  
  const fetchClients = useCallback(async (options: ClientOptionsDto) => {
    try {
      console.log('Options received:', options);
      
      setLoading(true);
      setError(null);
      const response = await getClients(options);
      console.log('API response:', response);
      setClients(response.data ?? []);
    } catch (error) {
      console.error('Error fetching clients:', error);
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Erro ao buscar clientes");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch clients only on initial mount or when explicitly called
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      fetchClients(currentFilters);
    }
  }, []);

  /**
   * Refreshes the clients list.
   * @returns {void}
   */
  const refresh = useCallback(async () => {
    await fetchClients(currentFilters);
  }, [fetchClients, currentFilters]);

  /**
   * Updates the filters.
   * @param {Partial<ClientOptionsDto>} newOptions - The new options.
   * @returns {void}
   */
  const updateFilters = useCallback((newOptions: Partial<ClientOptionsDto>) => {
    console.log('Current filters:', currentFilters);
    console.log('New options:', newOptions);
    
    setCurrentFilters(prev => {
      const updated = {
        ...prev,
        ...newOptions,
        // Reset page when filters change (except when explicitly setting page)
        page: newOptions.page !== undefined ? newOptions.page : 1
      };
      
      // Clean up empty filters
      if (updated.where) {
        Object.keys(updated.where).forEach(key => {
          if (!updated.where![key as keyof typeof updated.where]) {
            delete updated.where![key as keyof typeof updated.where];
          }
        });
        // If there are no where filters, delete the where property
        if (Object.keys(updated.where).length === 0) {
          delete updated.where;
        }
      }
      
      console.log('Updated filters:', updated);
      return updated;
    });
    
    const filtersToApply = {
      ...currentFilters,
      ...newOptions,
      page: newOptions.page !== undefined ? newOptions.page : 1
    };
    
    console.log('Filters to apply:', filtersToApply);
    
    fetchClients(filtersToApply);
  }, [currentFilters, fetchClients]);

  return { 
    clients, 
    loading, 
    error, 
    refresh, 
    updateFilters, 
    currentFilters 
  };
}

export default useClients;