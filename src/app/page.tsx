"use client";

import { useAlert } from "@/components/common/Alert/useAlert";
import ClientFilters from "@/components/features/ClientFilters";
import DataTable from "@/components/features/DataTable";
import { Column } from "@/components/features/DataTable/DataTable";
import NewClientModal from "@/components/features/NewClientModal";
import UpdateClientModal from "@/components/features/UpdateClientModal";
import useClients from "@/hooks/useClients";
import { ClientOptionsDto, IClient } from "@/lib/interfaces/Iclient";
import { deleteClient } from "@/lib/services/clientService";
import { Button, Skeleton } from "@mui/material";
import { useEffect, useState } from "react";

const columns: Column<{ id: string; name: string; cnpj: string; sector: string; }>[] = [
  { id: 'id', label: 'ID', numeric: false },
  { id: 'name', label: 'Name', numeric: false },
  { id: 'cnpj', label: 'CNPJ', numeric: false },
  { id: 'sector', label: 'Sector', numeric: false },
];

export default function Home() {
  const { showAlert } = useAlert();

  const [newClientModalOpen, setNewClientModalOpen] = useState(false);
  const [updateClientModalOpen, setUpdateClientModalOpen] = useState(false);

  const [showFilters, setShowFilters] = useState(false);
  const [selectedClient, setSelectedClient] = useState<IClient | null>(null);
  
  const { 
    clients, 
    loading, 
    error, 
    refresh, 
    updateFilters, 
    currentFilters 
  } = useClients({
    sort: 'name',
    orderBy: 'asc',
    limit: 50
  });

  const handleOpenNewClientModal = () => setNewClientModalOpen(true);
  const handleCloseNewClientModal = () => setNewClientModalOpen(false);
  const handleOpenUpdateClientModal = (client: IClient) => {
    console.log('Editing client:', client);
    setSelectedClient(client);
    setUpdateClientModalOpen(true);
  };
  const handleCloseUpdateClientModal = () => setUpdateClientModalOpen(false);

  const handleFiltersChange = (newFilters: Partial<ClientOptionsDto>) => {
    console.log('Applying filters:', newFilters);
    updateFilters(newFilters);
  };

  useEffect(() => {
    console.log('Current filters:', currentFilters);
    console.log('Clients count:', clients.length);
  }, [currentFilters, clients.length]);

  const handleDeleteSelected = async (ids: string[]) => {
    try {
      await Promise.all(ids.map(async (id) => {
        await deleteClient(id);
      }));
      showAlert({
        message: 'Cliente(s) excluído(s) com sucesso',
        type: 'success',
        duration: 5000,
        autoHide: true,
        position: 'top-right'
      });
      refresh();
    } catch (error) {
      console.error('Erro ao excluir clientes:', error);
      showAlert({
        message: 'Erro ao excluir clientes',
        type: 'error',
        duration: 5000,
        autoHide: true,
        position: 'top-right'
      });
    }
  };

  return (
    <div className="font-sans flex flex-col min-h-screen p-4 sm:p-6 lg:p-8 gap-4">
      <div className="mb-4 flex justify-end">
        <Button onClick={handleOpenNewClientModal} variant="contained" color="primary">Novo Cliente</Button>
      </div>

      {showFilters && (
        <ClientFilters 
          onFiltersChange={handleFiltersChange}
          currentFilters={currentFilters}
        />
      )}

      <NewClientModal 
        open={newClientModalOpen} 
        handleClose={handleCloseNewClientModal} 
        onSuccess={refresh}
      />

      <UpdateClientModal
        open={updateClientModalOpen}
        handleClose={handleCloseUpdateClientModal}
        onSuccess={refresh}
        client={selectedClient}
      />

      <div className="flex-1 w-full">
        {loading ? (
          <div className="flex justify-center items-center h-32">
            <Skeleton variant="rectangular" width="100%" height="100%" animation="wave" />
          </div>
        ) : error ? (
          <div className="flex justify-center items-center h-32 text-red-500">
            <p>Erro ao carregar clientes</p>
          </div>
        ) : clients && clients.length > 0 ? (
          <DataTable 
            rows={clients} 
            columns={columns} 
            getRowId={(row) => row.id}
            onDeleteSelected={handleDeleteSelected}
            onRefresh={refresh}
            onFilterClick={() => setShowFilters(!showFilters)}
            onEditClick={(row) => {
              handleOpenUpdateClientModal(row);
            }}
          />
        ) : (
          <div className="flex justify-center items-center h-32 text-gray-500">
            <p>Nenhum cliente encontrado</p>
          </div>
        )}
      </div>
    </div>
  );
}
