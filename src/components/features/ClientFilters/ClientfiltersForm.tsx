import { whereFilterFields } from "@/hooks/useClientFilters";
import { ClientOptionsDto } from "@/lib/interfaces/Iclient";
import { Clear as ClearIcon, Search as SearchIcon } from "@mui/icons-material";
import { Box, Button, FormControl, Grid, IconButton, InputAdornment, InputLabel, MenuItem, Select, TextField, Tooltip } from "@mui/material";

/**
 * Props for the ClientFiltersForm component.
 * @param {Partial<ClientOptionsDto>} localFilters - The local filters.
 * @param {Function} handleFilterChange - Function to handle filter changes.
 * @param {Function} applyFilters - Function to apply filters.
 * @param {Function} clearFilters - Function to clear filters.
 * @param {Function} hasActiveFilters - Function to check if there are active filters.
 */
interface ClientFiltersFormProps {
    localFilters: Partial<ClientOptionsDto>;
    handleFilterChange: (field: keyof ClientOptionsDto | keyof ClientOptionsDto["where"], value: string, isWhereFilter?: boolean) => void;
    applyFilters: () => void;
    clearFilters: () => void;
    hasActiveFilters: () => boolean;
}

/**
 * Options for the sort filter.
 * @param {string} value - The value of the sort filter.
 * @param {string} label - The label of the sort filter.
 */
const sortOptions = [
    { value: "name", label: "Nome" },
    { value: "email", label: "Email" },
    { value: "cnpj", label: "CNPJ" },
    { value: "phone", label: "Telefone" },
    { value: "sector", label: "Setor" },
    { value: "cep", label: "CEP" },
    { value: "address", label: "Endereço" },
    { value: "number", label: "Número" },
    { value: "neighborhood", label: "Bairro" },
    { value: "city", label: "Cidade" },
    { value: "state", label: "Estado" },
    { value: "complement", label: "Complemento" },
    { value: "createdAt", label: "Data de Criação" },
    { value: "updatedAt", label: "Data de Atualização" },
];

/**
 * Options for the order filter.
 * @param {string} value - The value of the order filter.
 * @param {string} label - The label of the order filter.
 */
const orderOptions = [
    { value: "asc", label: "Crescente" },
    { value: "desc", label: "Decrescente" },
];

/**
 * ClientFiltersForm component.
 * @param {ClientFiltersFormProps} props - The props for the component.
 * @returns {JSX.Element} The ClientFiltersForm component.
 */
const ClientFiltersForm = ({
    localFilters,
    handleFilterChange,
    applyFilters,
    clearFilters,
    hasActiveFilters,
}: ClientFiltersFormProps) => {
    return (
        <Grid container spacing={2} alignItems="center">
            {/* Search */}
            <Grid size={{
                xs: 12,
                sm: 6,
                md: 2,
            }}>
                <TextField
                    fullWidth
                    size="small"
                    label="Buscar"
                    placeholder="Nome, email, CNPJ..."
                    value={localFilters.search || ""}
                    onChange={(e) => handleFilterChange("search", e.target.value)}
                    slotProps={{
                        input: {
                            endAdornment: (
                                <InputAdornment position="end">
                                    <SearchIcon color="action" />
                                </InputAdornment>
                            ),
                        },
                    }}
                />
            </Grid>

            {/* Sort by */}
            <Grid size={{
                xs: 12,
                sm: 6,
                md: 2,
            }}>
                <FormControl fullWidth size="small">
                    <InputLabel>Ordenar por</InputLabel>
                    <Select
                        value={localFilters.sort || "name"}
                        label="Ordenar por"
                        onChange={(e) => handleFilterChange("sort", e.target.value)}
                    >
                        {sortOptions.map(({ value, label }) => (
                            <MenuItem key={value} value={value}>
                                {label}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </Grid>

            {/* Order by */}
            <Grid size={{
                xs: 12,
                sm: 6,
                md: 2,
            }}>
                <FormControl fullWidth size="small">
                    <InputLabel>Ordem</InputLabel>
                    <Select
                        value={localFilters.orderBy || "asc"}
                        label="Ordem"
                        onChange={(e) => handleFilterChange("orderBy", e.target.value)}
                    >
                        {orderOptions.map(({ value, label }) => (
                            <MenuItem key={value} value={value}>
                                {label}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </Grid>

            {whereFilterFields.map(({ key, label, placeholder }) => (
                <Grid key={key} size={{
                    xs: 12,
                    sm: 6,
                    md: 2,
                }}>
                    <TextField
                        fullWidth
                        size="small"
                        label={label}
                        placeholder={placeholder}
                        value={localFilters.where?.[key as keyof ClientOptionsDto["where"]] || ""}
                        onChange={(e) => handleFilterChange(key as keyof ClientOptionsDto | keyof ClientOptionsDto["where"], e.target.value, true)}
                    />
                </Grid>
            ))}

            {/* Action buttons */}
            <Grid size={{
                xs: 12,
                sm: 6,
                md: 3,
            }}>
                <Box sx={{ display: "flex", gap: 1 }}>
                    <Button
                        variant="contained"
                        onClick={applyFilters}
                        startIcon={<SearchIcon />}
                        size="small"
                    >
                        Aplicar Filtros
                    </Button>

                    {hasActiveFilters() && (
                        <Tooltip title="Limpar filtros">
                            <IconButton
                                onClick={clearFilters}
                                color="error"
                                size="small"
                            >
                                <ClearIcon />
                            </IconButton>
                        </Tooltip>
                    )}
                </Box>
            </Grid>
        </Grid>
    );
}

export default ClientFiltersForm;