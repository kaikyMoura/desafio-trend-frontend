"use client";

import { useAlert } from "@/components/common/Alert/useAlert";
import { IClient } from "@/lib/interfaces/Iclient";
import { getClient, updateClient } from "@/lib/services/clientService";
import { AddressResponse, fetchAddressByCep } from "@/lib/utils/fetchAdress";
import { applyCepMask, applyCnpjMask, applyPhoneMask } from "@/lib/utils/masks";
import { UpdateClientSchema, updateClientSchema } from "@/schemas/update-client.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Edit as EditIcon } from "@mui/icons-material";
import { Box, Button, IconButton, Modal, TextField, Tooltip, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";

/**
 * Interface for the props of the UpdateClientModal
 * @interface UpdateClientModalProps - Interface for the props of the UpdateClientModal
 * @property {boolean} open - Whether the modal is open
 * @property {() => void} handleClose - Function to handle the close event
 * @property {() => void} onSuccess - Function to handle the success event
 * @property {IClient | null} client - The client to update
 */
interface UpdateClientModalProps {
  open: boolean;
  handleClose: () => void;
  onSuccess?: () => void;
  client: IClient | null;
}

/**
 * UpdateClientModal component
 * @description Modal to update an existing client
 * @param {UpdateClientModalProps} props - The props for the UpdateClientModal component
 * @param {boolean} props.open - Whether the modal is open
 * @param {() => void} props.handleClose - Function to handle the close event
 * @param {() => void} props.onSuccess - Function to handle the success event
 * @param {IClient | null} props.client - The client to update
 */
const UpdateClientModal = ({ open, handleClose, onSuccess, client }: UpdateClientModalProps) => {

  const { showAlert } = useAlert();

  const [address, setAddress] = useState<AddressResponse | null>(null);
  const [isLoadingCep, setIsLoadingCep] = useState(false);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editableFields, setEditableFields] = useState<Record<string, boolean>>({});
  const [isLoadingClient, setIsLoadingClient] = useState(false);

  const { control, handleSubmit, formState: { errors }, reset, setValue, watch } = useForm<UpdateClientSchema>({
    resolver: zodResolver(updateClientSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      cnpj: "",
      sector: "",
      cep: "",
      address: "",
      number: "",
      complement: "",
      neighborhood: "",
      city: "",
      state: "",
    },
  });

  // Watch CEP value for auto-completion
  const watchedCep = watch("cep");

  useEffect(() => {
    console.log('Fetching client data for ID:', client?.id);
    const fetchClient = async () => {
      if (!client?.id) {
        console.log('No client ID found');
        return;
      }

      try {
        setIsLoadingClient(true);
        console.log('Fetching client data for ID:', client.id);

        const response = await getClient(client.id);

        const clientData = response.data;

        if (clientData) {
          console.log('Client data extracted:', clientData);

          setValue('name', clientData.name || '');
          setValue('email', clientData.email || '');
          setValue('phone', clientData.phone || '');
          setValue('cnpj', clientData.cnpj || '');
          setValue('sector', clientData.sector || '');
          setValue('cep', clientData.cep || '');
          setValue('address', clientData.address || '');
          setValue('number', clientData.number || '');
          setValue('complement', clientData.complement || '');
          setValue('neighborhood', clientData.neighborhood || '');
          setValue('city', clientData.city || '');
          setValue('state', clientData.state || '');

          console.log('Form values set successfully');
        } else {  
          setValue('name', client.name || '');
          setValue('email', client.email || '');
          setValue('phone', client.phone || '');
          setValue('cnpj', client.cnpj || '');
          setValue('sector', client.sector || '');
          setValue('cep', client.cep || '');
          setValue('address', client.address || '');
          setValue('number', client.number || '');
          setValue('complement', client.complement || '');
          setValue('neighborhood', client.neighborhood || '');
          setValue('city', client.city || '');
          setValue('state', client.state || '');
        }
      } catch (error) {
        console.error('Error fetching client:', error);
        showAlert({
          message: 'Erro ao carregar dados do cliente',
          type: 'error',
          duration: 5000,
          autoHide: true,
          position: 'top-right'
        });
      } finally {
        setIsLoadingClient(false);
      }
    };

    if (open && client?.id) {
      console.log('Modal opened, fetching client data...');
      fetchClient();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, client?.id]);

  const onSubmit = async (data: UpdateClientSchema) => {
    if (!client?.id) {
      showAlert({
        message: 'Cliente não encontrado',
        type: 'error',
        duration: 5000,
        autoHide: true,
        position: 'top-right'
      });
      return;
    }

    try {
      setIsSubmitting(true);

      await updateClient(client.id, data);

      handleClose();
      reset();

      showAlert({
        message: 'Cliente atualizado com sucesso',
        type: 'success',
        duration: 5000,
        autoHide: true,
        position: 'top-right'
      });
      if (onSuccess) {
        onSuccess();
      }

    } catch (error) {
      if (error instanceof Error) {
        showAlert({
          message: error.message,
          type: 'error',
          duration: 5000,
          autoHide: true,
          position: 'top-right'
        });
      } else {
        showAlert({
          message: 'Erro inesperado ao atualizar cliente. Tente novamente.',
          type: 'error',
          duration: 5000,
          autoHide: true,
          position: 'top-right'
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCepChange = async (cep: string, onChange: (value: string) => void) => {
    const unmasked = cep.replace(/\D/g, '');
    if (unmasked.length <= 8) {
      onChange(unmasked);
    }

    // Auto-complete address when CEP is complete
    if (unmasked.length === 8) {
      setIsLoadingCep(true);
      try {
        const addressData = await fetchAddressByCep(unmasked);
        if (addressData) {
          setAddress(addressData);

          // Pre-fill address fields automatically
          setValue('address', addressData.logradouro || '');
          setValue('neighborhood', addressData.bairro || '');
          setValue('city', addressData.localidade || '');
          setValue('state', addressData.uf || '');
        }
      } catch (error) {
        setValue('address', '');
        setValue('neighborhood', '');
        setValue('city', '');
        setValue('state', '');
      } finally {
        setIsLoadingCep(false);
      }
    }
  };

  const handleCancel = () => {
    reset();
    setAddress(null);
    setIsLoadingCep(false);
    setEditableFields({});
    handleClose();
  };

  const toggleFieldEdit = (fieldName: string) => {
    setEditableFields(prev => ({
      ...prev,
      [fieldName]: !prev[fieldName]
    }));
  };

  // Reset form when modal opens/closes or client changes
  useEffect(() => {
    if (open && client) {
      // Reset other states when modal opens
      setAddress(null);
      setIsLoadingCep(false);
      setEditableFields({});
    } else if (!open) {
      reset();
      setAddress(null);
      setIsLoadingCep(false);
      setEditableFields({});
    }
  }, [open, client, reset]);

  // Auto-complete address when CEP changes
  useEffect(() => {
    if (watchedCep && watchedCep.length === 8) {
      handleCepChange(watchedCep, (value) => setValue('cep', value));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [watchedCep, setValue]);

  // Debug: Monitor form values changes
  useEffect(() => {
    console.log('Form values changed:', watch());
  }, [watch]);

  if (!client) {
    return null;
  }

  if (isLoadingClient) {
    return (
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="atualizar-cliente-titulo"
        sx={{ overflowY: "auto" }}
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: { xs: "100vw", sm: "85%", md: "80%" },
            maxWidth: { xs: "100vw", sm: 600, md: 700 },
            height: { xs: "100vh", sm: "auto" },
            minHeight: { xs: 200, sm: 250 },
            bgcolor: "background.paper",
            borderRadius: { xs: 0, sm: 3 },
            boxShadow: 24,
            p: { xs: 1.5, sm: 2, md: 2.5 },
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Typography variant="h6" color="text.secondary">
            Carregando dados do cliente...
          </Typography>
        </Box>
      </Modal>
    );
  }

  const renderField = (fieldName: keyof UpdateClientSchema, label: string, placeholder?: string, isOptional = false) => {
    const isEditable = editableFields[fieldName];
    const fieldValue = watch(fieldName);

    return (
      <Box sx={{ position: 'relative' }}>
        <Controller
          control={control}
          name={fieldName}
          render={({ field }) => (
            <TextField
              label={label}
              {...field}
              value={fieldValue || ''}
              onChange={field.onChange}
              error={!!errors[fieldName]}
              helperText={errors[fieldName]?.message}
              fullWidth
              placeholder={placeholder}
              disabled={!isEditable}
              sx={{
                '& .MuiInputBase-input': {
                  color: isEditable ? 'text.primary' : 'text.secondary',
                },
                '& .MuiInputLabel-root': {
                  color: isEditable ? 'text.primary' : 'text.secondary',
                },
                '& .MuiOutlinedInput-root': {
                  backgroundColor: isEditable ? 'transparent' : 'action.hover',
                }
              }}
            />
          )}
        />
        <Tooltip title={isEditable ? "Desabilitar edição" : "Habilitar edição"}>
          <IconButton
            size="small"
            onClick={() => toggleFieldEdit(fieldName)}
            sx={{
              position: 'absolute',
              right: 8,
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 1,
              backgroundColor: isEditable ? 'primary.main' : 'action.hover',
              color: isEditable ? 'white' : 'action.active',
              '&:hover': {
                backgroundColor: isEditable ? 'primary.dark' : 'action.selected',
              }
            }}
          >
            <EditIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>
    );
  };

  const renderMaskedField = (fieldName: keyof UpdateClientSchema, label: string, placeholder: string, maskFunction: (value: string) => string, maxLength: number) => {
    const isEditable = editableFields[fieldName];
    const fieldValue = watch(fieldName);

    return (
      <Box sx={{ position: 'relative' }}>
        <Controller
          control={control}
          name={fieldName}
          render={({ field }) => (
            <TextField
              label={label}
              {...field}
              value={fieldValue ? maskFunction(fieldValue) : ''}
              onChange={(e) => {
                const unmasked = e.target.value.replace(/\D/g, '');
                if (unmasked.length <= maxLength) {
                  field.onChange(unmasked);
                }
              }}
              error={!!errors[fieldName]}
              helperText={errors[fieldName]?.message}
              fullWidth
              placeholder={placeholder}
              disabled={!isEditable}
              sx={{
                '& .MuiInputBase-input': {
                  color: isEditable ? 'text.primary' : 'text.secondary',
                },
                '& .MuiInputLabel-root': {
                  color: isEditable ? 'text.primary' : 'text.secondary',
                },
                '& .MuiOutlinedInput-root': {
                  backgroundColor: isEditable ? 'transparent' : 'action.hover',
                }
              }}
            />
          )}
        />
        <Tooltip title={isEditable ? "Desabilitar edição" : "Habilitar edição"}>
          <IconButton
            size="small"
            onClick={() => toggleFieldEdit(fieldName)}
            sx={{
              position: 'absolute',
              right: 8,
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 1,
              backgroundColor: isEditable ? 'primary.main' : 'action.hover',
              color: isEditable ? 'white' : 'action.active',
              '&:hover': {
                backgroundColor: isEditable ? 'primary.dark' : 'action.selected',
              }
            }}
          >
            <EditIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>
    );
  };

  const renderCepField = () => {
    const isEditable = editableFields["cep"];
    const fieldValue = watch("cep");

    return (
      <Box sx={{ position: 'relative' }}>
        <Controller
          control={control}
          name="cep"
          render={({ field }) => (
            <TextField
              label="CEP"
              {...field}
              value={fieldValue ? applyCepMask(fieldValue) : ''}
              onChange={(e) => handleCepChange(e.target.value, field.onChange)}
              error={!!errors.cep}
              helperText={
                isLoadingCep
                  ? "Buscando endereço..."
                  : address?.logradouro !== ""
                    ? "Endereço preenchido automaticamente"
                    : errors.cep?.message || "Digite o CEP para preenchimento automático"
              }
              fullWidth
              placeholder="00000-000"
              disabled={!isEditable || isLoadingCep}
              sx={{
                '& .MuiInputBase-input': {
                  color: isEditable ? 'text.primary' : 'text.secondary',
                },
                '& .MuiInputLabel-root': {
                  color: isEditable ? 'text.primary' : 'text.secondary',
                },
                '& .MuiOutlinedInput-root': {
                  backgroundColor: isEditable ? 'transparent' : 'action.hover',
                }
              }}
            />
          )}
        />
        <Tooltip title={isEditable ? "Desabilitar edição" : "Habilitar edição"}>
          <IconButton
            size="small"
            onClick={() => toggleFieldEdit("cep")}
            sx={{
              position: 'absolute',
              right: 8,
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 1,
              backgroundColor: isEditable ? 'primary.main' : 'action.hover',
              color: isEditable ? 'white' : 'action.active',
              '&:hover': {
                backgroundColor: isEditable ? 'primary.dark' : 'action.selected',
              }
            }}
          >
            <EditIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>
    );
  };

  return (
    <>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="atualizar-cliente-titulo"
        aria-describedby="atualizar-cliente-descricao"
        sx={{
          overflowY: "auto",
        }}
        slotProps={{
          backdrop: {
            style: {
              backgroundColor: "rgba(0, 0, 0, 0.4)",
              backdropFilter: "blur(4px)"
            }
          }
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: { xs: "100vw", sm: "85%", md: "80%" },
            maxWidth: { xs: "100vw", sm: 600, md: 700 },
            height: { xs: "100vh", sm: "auto" },
            overflowY: "auto",
            minHeight: { xs: 200, sm: 250 },
            bgcolor: "background.paper",
            borderRadius: { xs: 0, sm: 3 },
            boxShadow: 24,
            p: { xs: 1.5, sm: 2, md: 2.5 },
            outline: "none",
            m: { xs: 0, sm: "auto", md: "auto" },
            boxSizing: "border-box",
            WebkitOverflowScrolling: "touch",
          }}
        >
          <Typography
            id="atualizar-cliente-titulo"
            variant="h5"
            fontWeight={600}
            gutterBottom
            sx={{
              fontSize: { xs: "1rem", sm: "1.1rem", md: "1.2rem" },
              mb: { xs: 0.5, sm: 0.75, md: 1 }
            }}
          >
            Atualizar Cliente
          </Typography>
          <Typography
            id="atualizar-cliente-descricao"
            variant="body2"
            color="text.secondary"
            mb={{ xs: 1, sm: 1.5, md: 2 }}
            sx={{ fontSize: { xs: "0.75rem", sm: "0.8rem", md: "0.85rem" } }}
          >
            Clique no ícone de lápis para editar cada campo. Atualize as informações do cliente {client.name}.
          </Typography>

          <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: { xs: 1.5, sm: 2, md: 2.5 },
                mb: { xs: 1, sm: 1.5, md: 2 }
              }}
            >
              {renderField("name", "Nome")}
              {renderMaskedField("cnpj", "CNPJ", "00.000.000/0000-00", applyCnpjMask, 14)}
              {renderField("sector", "Setor da empresa")}
              {renderField("email", "Email (opcional)", "exemplo@email.com", true)}
              {renderMaskedField("phone", "Telefone (opcional)", "(00) 00000-0000", applyPhoneMask, 11)}
              {renderCepField()}
              {renderField("address", "Endereço")}
              {renderField("number", "Número")}
              {renderField("complement", "Complemento (opcional)", "", true)}
              {renderField("neighborhood", "Bairro")}
              {renderField("city", "Cidade")}
              {renderField("state", "Estado")}
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                justifyContent: "flex-end",
                gap: { xs: 1, sm: 1.5, md: 2 },
                mt: { xs: 1, sm: 1.5, md: 2 }
              }}
            >

              <Button
                onClick={handleCancel}
                variant="outlined"
                color="inherit"
                fullWidth
                size="small"
                disabled={isSubmitting}
                sx={{
                  order: { xs: 2, sm: 1 },
                  minHeight: { xs: "32px", sm: "36px", md: "auto" },
                  fontSize: { xs: "0.8rem", sm: "0.85rem", md: "0.9rem" },
                  py: { xs: 0.25, sm: 0.5, md: 0.75 },
                  px: { xs: 1, sm: 1.5, md: 2 }
                }}
              >
                Cancelar
              </Button>
              <Button
                variant="contained"
                color="primary"
                type="submit"
                fullWidth
                size="small"
                disabled={isSubmitting}
                sx={{
                  order: { xs: 1, sm: 2 },
                  minHeight: { xs: "32px", sm: "36px", md: "auto" },
                  fontSize: { xs: "0.8rem", sm: "0.85rem", md: "0.9rem" },
                  py: { xs: 0.25, sm: 0.5, md: 0.75 },
                  px: { xs: 1, sm: 1.5, md: 2 }
                }}
              >
                {isSubmitting ? "Atualizando..." : "Atualizar"}
              </Button>
            </Box>
          </form>
        </Box>
      </Modal>
    </>
  );
}

export default UpdateClientModal;
