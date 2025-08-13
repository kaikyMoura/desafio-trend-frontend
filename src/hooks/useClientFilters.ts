import { ClientOptionsDto } from "@/lib/interfaces/Iclient";
import { useCallback, useEffect, useState } from "react";

/**
 * Fields for the where filter.
 * @param {keyof ClientOptionsDto["where"]} key - The key of the filter.
 * @param {string} label - The label of the filter.
 * @param {string} placeholder - The placeholder of the filter.
 */
export const whereFilterFields: {
    key: string;
    label: string;
    placeholder: string;
  }[] = [
    { key: "name", label: "Nome", placeholder: "Filtrar por nome" },
    { key: "email", label: "Email", placeholder: "Filtrar por email" },
    { key: "cnpj", label: "CNPJ", placeholder: "Filtrar por CNPJ" },
    { key: "phone", label: "Telefone", placeholder: "Filtrar por telefone" },
    { key: "sector", label: "Setor", placeholder: "Filtrar por setor" },
    { key: "cep", label: "CEP", placeholder: "Filtrar por CEP" },
    { key: "address", label: "Endereço", placeholder: "Filtrar por endereço" },
    { key: "number", label: "Número", placeholder: "Filtrar por número" },
    { key: "neighborhood", label: "Bairro", placeholder: "Filtrar por bairro" },
    { key: "city", label: "Cidade", placeholder: "Filtrar por cidade" },
    { key: "state", label: "Estado", placeholder: "Filtrar por estado" },
    { key: "complement", label: "Complemento", placeholder: "Filtrar por complemento" },
  ];

/**
 * Default filters for the ClientFilters component.
 * @param {Partial<ClientOptionsDto>} DEFAULT_FILTERS - The default filters.
 * @returns {Partial<ClientOptionsDto>} - The default filters.
 */
export const DEFAULT_FILTERS: Partial<ClientOptionsDto> = {
    search: "",
    sort: "name",
    orderBy: "asc",
    where: Object.fromEntries(whereFilterFields.map(({ key }) => [key, ""])) as ClientOptionsDto["where"],
  };
  

/**
 * Hook to manage localFilters, synchronization and formatting of filters.
 * @param {ClientOptionsDto} currentFilters - Current filter options.
 * @param {Function} onFiltersChange - Callback function to handle filter changes.
 * @returns {Object} - The hook's return value.
 */
export default function useClientFilters(
    currentFilters: ClientOptionsDto,
    onFiltersChange: (filters: Partial<ClientOptionsDto>) => void
  ) {
    const [localFilters, setLocalFilters] = useState<Partial<ClientOptionsDto>>(() => {
      // Initialize localFilters merging currentFilters with DEFAULT_FILTERS
      return {
        ...DEFAULT_FILTERS,
        ...currentFilters,
        where: {
          ...DEFAULT_FILTERS.where,
          ...currentFilters.where,
        },
      };
    });
  
    // Update localFilters if currentFilters changes
    useEffect(() => {
      setLocalFilters({
        ...DEFAULT_FILTERS,
        ...currentFilters,
        where: {
          ...DEFAULT_FILTERS.where,
          ...currentFilters.where,
        },
      });
    }, [currentFilters]);
  
    // Formats the filters before sending to the parent component
    const formatFilters = useCallback((filters: Partial<ClientOptionsDto>) => {
      const filtersToApply: Partial<ClientOptionsDto> = {};

      if (filters.search && filters.search.trim() !== "") {
        filtersToApply.search = filters.search.trim();
        console.log('Added search filter:', filtersToApply.search);
      }
      
      filtersToApply.sort = filters.sort || "name";
      filtersToApply.orderBy = filters.orderBy || "asc";
      console.log('Added sort filters:', { sort: filtersToApply.sort, orderBy: filtersToApply.orderBy });

      if (filters.where) {
        console.log('Processing where filters:', filters.where);
        const whereFiltered = Object.entries(filters.where).reduce((acc, [key, value]) => {
          if (value && value.toString().trim() !== "") {
            acc[key] = value.toString().trim();
            console.log(`Added where filter: ${key} = ${acc[key]}`);
          }
          return acc;
        }, {} as Record<string, string>);

        if (Object.keys(whereFiltered).length > 0) {
          filtersToApply.where = whereFiltered as ClientOptionsDto["where"];
          console.log('Final where filters:', filtersToApply.where);
        } else {
          console.log('No where filters to apply, removing where object');
          // Don't add where if all filters are empty
        }
      }

      console.log('Final formatted filters:', filtersToApply);
      console.log('=== END FORMATTING FILTERS ===');
      return filtersToApply;
    }, []);
  
    /**
     * Applies the updated filters, sending to the parent component.
     * @returns {void}
     */
    const applyFilters = useCallback(() => {
      console.log('=== APPLYING FILTERS ===');
      console.log('Local filters before formatting:', localFilters);
      
      const formatted = formatFilters(localFilters);
      console.log('Formatted filters:', formatted);

      onFiltersChange(formatted);
    }, [localFilters, onFiltersChange, formatFilters]);
  
    /**
     * Clears all filters.
     * @returns {void}
     */
    const clearFilters = useCallback(() => {
      console.log('Local filters before clearing:', localFilters);
      
      // Set local filters to default
      setLocalFilters(DEFAULT_FILTERS);
      
      // Send empty filters to parent to trigger API call
      const clearedFilters = {
        search: "",
        sort: "name" as const,
        orderBy: "asc" as const,
        where: {}
      };
      
      console.log('Sending cleared filters to parent:', clearedFilters);
      
      onFiltersChange(clearedFilters);
    }, [onFiltersChange]);
  
    /**
     * Removes a specific filter.
     * @param {keyof ClientOptionsDto | keyof ClientOptionsDto["where"]} field - The field to remove.
     * @param {boolean} isWhereFilter - Whether the filter is a where filter.
     * @returns {void}
     */
    const removeFilter = useCallback(
      (field: keyof ClientOptionsDto | keyof ClientOptionsDto["where"], isWhereFilter = false) => {
        console.log('Field:', field, 'isWhereFilter:', isWhereFilter);
        console.log('Current local filters:', localFilters);
        
        // Create a copy of current filters and update it
        const updatedFilters = { ...localFilters };
        
        if (isWhereFilter) {
          if (updatedFilters.where) {
            updatedFilters.where = { ...updatedFilters.where, [field]: "" };
          }
        } else {
          if (field === "search") {
            updatedFilters.search = "";
          } else if (field === "sort") {
            updatedFilters.sort = "name" as const;
          } else if (field === "orderBy") {
            updatedFilters.orderBy = "asc" as const;
          }
        }
        
        // Update local state
        setLocalFilters(updatedFilters);
        
        // Format and send the updated filters immediately
        const formatted = formatFilters(updatedFilters);
        console.log('Sending updated filters after removal:', formatted);
        
        onFiltersChange(formatted);
      },
      [localFilters, onFiltersChange, formatFilters]
    );
  
    /**
     * Handles the change of a filter.
     * @param {keyof ClientOptionsDto | keyof ClientOptionsDto["where"]} field - The field to change.
     * @param {string} value - The value to change.
     * @param {boolean} isWhereFilter - Whether the filter is a where filter.
     * @returns {void}
     */
    const handleFilterChange = useCallback(
      (field: keyof ClientOptionsDto | keyof ClientOptionsDto["where"], value: string, isWhereFilter = false) => {
        setLocalFilters((prev) => {
          if (isWhereFilter) {
            return {
              ...prev,
              where: {
                ...prev.where,
                [field]: value,
              },
            };
          } else {
            return {
              ...prev,
              [field]: value,
            };
          }
        });
      },
      []
    );
  
    /**
     * Checks if there are active filters to show conditional UI.
     * @returns {boolean} - Whether there are active filters.
     * @returns {boolean} - Whether there are active filters.
     * @returns {boolean} - Whether there are active filters.
     */
    const hasActiveFilters = useCallback(() => {
      const { search, sort, orderBy, where } = localFilters;
      if (search && search.trim() !== "") return true;
      if (sort && sort !== "name") return true;
      if (orderBy && orderBy !== "asc") return true;
      if (where && Object.values(where).some((v) => v && v.toString().trim() !== "")) return true;
      return false;
    }, [localFilters]);
  
    /**
     * Counts the number of active filters.
     * @returns {number} - The number of active filters.
     * @returns {number} - The number of active filters.
     * @returns {number} - The number of active filters.
     */
    const getActiveFiltersCount = useCallback(() => {
      let count = 0;
      const { search, sort, orderBy, where } = localFilters;
      if (search && search.trim() !== "") count++;
      if (sort && sort !== "name") count++;
      if (orderBy && orderBy !== "asc") count++;
      if (where) {
        count += Object.values(where).filter((v) => v && v.toString().trim() !== "").length;
      }
      return count;
    }, [localFilters]);
  
    return {
      localFilters,
      applyFilters,
      clearFilters,
      removeFilter,
      handleFilterChange,
      hasActiveFilters,
      getActiveFiltersCount,
    };
  }