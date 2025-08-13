import { Edit, Refresh } from '@mui/icons-material';
import DeleteIcon from '@mui/icons-material/Delete';
import FilterListIcon from '@mui/icons-material/FilterList';
import {
  Checkbox,
  IconButton,
  Paper,
  Table, TableBody, TableCell, TableContainer, TableHead,
  TablePagination, TableRow, TableSortLabel,
  Toolbar,
  Tooltip,
  Typography
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import * as React from 'react';

/**
 * Type for the order of the table
 */
export type Order = 'asc' | 'desc';

/**
 * Interface for the columns of the table
 * @template T - Type of the rows
 * @interface Column - Interface for the columns of the table
 * @property {keyof T} id - Id of the column
 * @property {string} label - Label of the column
 * @property {boolean} numeric - If the column is numeric
 */
export interface Column<T> {
  id: keyof T;
  label: string;
  numeric?: boolean;
}

/**
 * Interface for the props of the DataTable
 * @template T - Type of the rows
 * @interface DataTableProps - Interface for the props of the DataTable
 * @property {T[]} rows - Rows of the table
 * @property {Column<T>[]} columns - Columns of the table
 * @property {function(row: T): string} getRowId - Function to get the id of the row
 * @property {function(): void} onDeleteSelected - Function to delete the selected rows
 * @property {function(): void} onRefresh - Function to refresh the table
 * @property {function(): void} onFilterClick - Function to filter the table
 * @property {function(row: T): void} onEditClick - Function to edit the row
 */
interface DataTableProps<T> {
  rows: T[];
  columns: Column<T>[];
  getRowId: (row: T) => string;
  onDeleteSelected?: (ids: string[]) => void;
  onRefresh?: () => void;
  onFilterClick?: () => void;
  onEditClick?: (row: T) => void;
}

/**
 * Function to render the DataTable
 * @template T - Type of the rows
 * @param {DataTableProps<T>} props - Props of the DataTable
 * @returns {JSX.Element} - Rendered DataTable
 */
export const DataTable = <T extends object>({
  rows,
  columns,
  getRowId,
  onDeleteSelected,
  onRefresh,
  onFilterClick,
  onEditClick,
}: DataTableProps<T>) => {
  const [order, setOrder] = React.useState<Order>('asc');
  const [orderBy, setOrderBy] = React.useState<keyof T>(columns[0].id);
  const [selected, setSelected] = React.useState<string[]>([]);
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);

  /**
   * Function to handle the sort of the table
   * @param {keyof T} property - Property to sort the table
   */
  const handleSort = (property: keyof T) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  /**
   * Function to handle the select all of the table
   * @param {React.ChangeEvent<HTMLInputElement>} event - Event of the select all
   */
  const handleSelectAllClick = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelected(event.target.checked ? rows.map(getRowId) : []);
  };

  /**
   * Function to handle the click of the table
   * @param {string} id - Id of the row
   */
  const handleClick = (id: string) => {
    setSelected(prev => {
      const newSelection = prev.includes(id) 
        ? prev.filter(s => s !== id)
        : [...prev, id];
      
      console.log('New selection:', newSelection);
      return newSelection;
    });
  };

  /**
   * Function to handle the change of the page of the table
   * @param {unknown} _ - Event of the change of the page
   * @param {number} newPage - New page of the table
   */
  const handleChangePage = (_: unknown, newPage: number) => setPage(newPage);

  /**
   * Function to handle the change of the rows per page of the table
   * @param {React.ChangeEvent<HTMLInputElement>} event - Event of the change of the rows per page
   */
  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  /**
   * Function to handle the sorted rows of the table
   * @returns {T[]} - Sorted rows of the table
   */
  const sortedRows = React.useMemo(() => {
    return [...rows].sort((a, b) => {
      const aValue = a[orderBy];
      const bValue = b[orderBy];
      return (aValue < bValue ? -1 : aValue > bValue ? 1 : 0) * (order === 'asc' ? 1 : -1);
    });
  }, [rows, order, orderBy]);

  /**
   * Function to handle the paginated rows of the table
   * @returns {T[]} - Paginated rows of the table
   */
  const paginatedRows = sortedRows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Paper className="w-full h-full flex flex-col rounded-lg">
      <Toolbar
        sx={{
          pl: { sm: 2 }, pr: { xs: 1, sm: 1 },
          ...(selected.length > 0 && {
            bgcolor: (theme) => alpha(theme.palette.primary.main, theme.palette.action.activatedOpacity),
          }),
        }}
      >
        {selected.length === 0 && (
          <Tooltip title="Atualizar">
            <IconButton onClick={onRefresh}>
              <Refresh />
            </IconButton>
          </Tooltip>
        )}
        {selected.length > 0 ? (
          <Typography sx={{ flex: '1 1 100%' }} color="inherit" variant="subtitle1">
            {selected.length} selected
          </Typography>
        ) : (
          <Typography sx={{ flex: '1 1 100%' }} variant="h6">Clientes</Typography>
        )}
        {selected.length === 1 && (
          <Tooltip title="Editar">
            <IconButton onClick={() => {
              const selectedRow = rows.find(row => getRowId(row) === selected[0]);
              onEditClick?.(selectedRow as T);
            }}>
              <Edit />
            </IconButton>
          </Tooltip>
        )}
        {selected.length > 0 ? (
          <Tooltip title="Excluir">
            <IconButton onClick={() => onDeleteSelected?.(selected)}>
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        ) : (
          <Tooltip title="Filtrar" onClick={() => onFilterClick?.()}>
            <IconButton><FilterListIcon /></IconButton>
          </Tooltip>
        )}
      </Toolbar>

      <TableContainer className="flex-1">
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox">
                <Checkbox
                  color="primary"
                  indeterminate={selected.length > 0 && selected.length < rows.length}
                  checked={rows.length > 0 && selected.length === rows.length}
                  onChange={handleSelectAllClick}
                />
              </TableCell>
              {columns.map((col) => (
                <TableCell key={String(col.id)} align={col.numeric ? 'right' : 'left'}>
                  <TableSortLabel
                    active={orderBy === col.id}
                    direction={orderBy === col.id ? order : 'asc'}
                    onClick={() => handleSort(col.id)}
                  >
                    {col.label}
                  </TableSortLabel>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {paginatedRows.map((row) => {
              const id = getRowId(row);
              const isSelected = selected.includes(id);
              return (
                <TableRow
                  hover
                  role="checkbox"
                  tabIndex={-1}
                  key={id}
                  selected={isSelected}
                  onClick={() => handleClick(id)}
                >
                  <TableCell padding="checkbox">
                    <Checkbox color="primary" checked={isSelected} />
                  </TableCell>
                  {columns.map((col) => (
                    <TableCell key={String(col.id)} align={col.numeric ? 'right' : 'left'}>
                      {String(row[col.id])}
                    </TableCell>
                  ))}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={rows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
}

export default DataTable;