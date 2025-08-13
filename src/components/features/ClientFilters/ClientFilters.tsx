"use client";

import useClientFilters, { whereFilterFields } from "@/hooks/useClientFilters";
import { ClientOptionsDto } from "@/lib/interfaces/Iclient";
import {
    FilterList as FilterIcon
} from "@mui/icons-material";
import {
    Box,
    Chip
} from "@mui/material";
import ClientFiltersForm from "./ClientfiltersForm";

/**
 * Props for the ClientFilters component.
 * @param {Function} onFiltersChange - Callback function to handle filter changes.
 * @param {ClientOptionsDto} currentFilters - Current filter options.
 */
interface ClientFiltersProps {
    onFiltersChange: (filters: Partial<ClientOptionsDto>) => void;
    currentFilters: ClientOptionsDto;
}

/**
 * Component to display active filters in chips.
 * @param {Partial<ClientOptionsDto>} localFilters - The local filters.
 * @param {Function} removeFilter - Function to remove a filter.
 * @param {Function} getActiveFiltersCount - Function to get the number of active filters.
 */
function ActiveFiltersChips({
    localFilters,
    removeFilter,
    getActiveFiltersCount,
}: {
    localFilters: Partial<ClientOptionsDto>;
    removeFilter: (field: keyof ClientOptionsDto | keyof ClientOptionsDto["where"], isWhereFilter?: boolean) => void;
    getActiveFiltersCount: () => number;
}) {
    const where = localFilters.where || {};

    return (
        <Box sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap" }}>
                    <FilterIcon color="action" fontSize="small" />
            <span style={{ fontSize: "0.875rem", color: "rgba(0, 0, 0, 0.6)" }}>Filtros ativos:</span>

            {localFilters.search && localFilters.search.trim() !== "" && (
                <Chip label={`Busca: "${localFilters.search}"`} size="small" variant="outlined" onDelete={() => removeFilter("search")} />
            )}

            {whereFilterFields.map(({ key, label }) => {
                const value = where[key as keyof ClientOptionsDto["where"]];
                const hasValue = value && String(value).trim() !== "";
                return hasValue ? (
                        <Chip
                        key={key}
                        label={`${label}: "${value}"`}
                            size="small"
                            variant="outlined"
                        onDelete={() => removeFilter(key as keyof ClientOptionsDto | keyof ClientOptionsDto["where"], true)}
                    />
                ) : null;
            })}

            <Chip label={`${getActiveFiltersCount()} filtro(s)`} size="small" color="primary" variant="filled" />
                </Box>
    );
}

/**
 * ClientFilters component.
 * @param {Function} onFiltersChange - Callback function to handle filter changes.
 * @param {ClientOptionsDto} currentFilters - Current filter options.
 */
const ClientFilters = ({ onFiltersChange, currentFilters }: ClientFiltersProps) => {
    const {
        localFilters,
        applyFilters,
        clearFilters,
        removeFilter,
        handleFilterChange,
        hasActiveFilters,
        getActiveFiltersCount,
    } = useClientFilters(currentFilters, onFiltersChange);

    return (
        <Box sx={{ mb: 3, p: 2, bgcolor: "background.paper", borderRadius: 1, boxShadow: 1 }}>
            {/* Active filters */}
            {hasActiveFilters() && (
                <ActiveFiltersChips
                    localFilters={localFilters}
                    removeFilter={removeFilter}
                    getActiveFiltersCount={getActiveFiltersCount}
                />
            )}

            {/* Form */}
            <ClientFiltersForm
                localFilters={localFilters}
                handleFilterChange={handleFilterChange}
                applyFilters={applyFilters}
                clearFilters={clearFilters}
                hasActiveFilters={hasActiveFilters}
            />
        </Box>
    );
};

export default ClientFilters;
