"use client";

import { useAlert } from "@/components/common/Alert/useAlert";
import { createClient } from "@/lib/services/clientService";
import { AddressResponse, fetchAddressByCep } from "@/lib/utils/fetchAdress";
import { applyCepMask, applyCnpjMask, applyPhoneMask } from "@/lib/utils/masks";
import { CreateClientSchema, createClientSchema } from "@/schemas/create-client.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box, Button, Modal, TextField, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";

/**
 * Interface for the props of the NewClientModal
 * @interface NewClientModalProps - Interface for the props of the NewClientModal
 * @property {boolean} open - Whether the modal is open
 * @property {() => void} handleClose - Function to handle the close event
 * @property {() => void} onSuccess - Function to handle the success event
 */
interface NewClientModalProps {
  open: boolean;
  handleClose: () => void;
  onSuccess?: () => void;
}

/**
 * NewClientModal component
 * @description Modal to create a new client
 * @param {NewClientModalProps} props - The props for the NewClientModal component
 * @param {boolean} props.open - Whether the modal is open
 * @param {() => void} props.handleClose - Function to handle the close event
 * @param {() => void} props.onSuccess - Function to handle the success event
 */
const NewClientModal = ({ open, handleClose, onSuccess }: NewClientModalProps) => {
  const { showAlert } = useAlert();

  const [address, setAddress] = useState<AddressResponse | null>(null);
  const [isLoadingCep, setIsLoadingCep] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { control, handleSubmit, formState: { errors }, reset, setValue, watch } = useForm<CreateClientSchema>({
    resolver: zodResolver(createClientSchema),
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

  const watchedCep = watch("cep");

  /**
   * Function to handle the submit of the form
   * @param {CreateClientSchema} data - Data of the form
   */
  const onSubmit = async (data: CreateClientSchema) => {
    try {
      setIsSubmitting(true);
      
      await createClient(data);
      
      handleClose();
      reset();
      
      showAlert({
        message: "Cliente criado com sucesso",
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
          message: "Erro inesperado ao criar cliente. Tente novamente.",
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

  /**
   * Function to handle the change of the CEP
   * @param {string} cep - CEP to change
   * @param {function(value: string): void} onChange - Function to handle the change of the CEP
   */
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

  /**
   * Function to handle the cancel of the form
   */
  const handleCancel = () => {
    reset();
    setAddress(null);
    setIsLoadingCep(false);
    handleClose();
  };

  /**
   * Function to handle the change of the CEP
   * @param {string} watchedCep - CEP to change
   * @param {function(value: string): void} setValue - Function to handle the change of the CEP
   */
  useEffect(() => {
    if (watchedCep && watchedCep.length === 8) {
      handleCepChange(watchedCep, (value) => setValue('cep', value));
    }
  }, [watchedCep, setValue]);

  // Reset form when modal opens/closes
  useEffect(() => {
    if (open) {
      reset();
      setAddress(null);
      setIsLoadingCep(false);
    }
  }, [open, reset]);

  return (
    <>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="novo-cliente-titulo"
        aria-describedby="novo-cliente-descricao"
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
            id="novo-cliente-titulo"
            variant="h5"
            fontWeight={600}
            gutterBottom
            sx={{
              fontSize: { xs: "1rem", sm: "1.1rem", md: "1.2rem" },
              mb: { xs: 0.5, sm: 0.75, md: 1 }
            }}
          >
            Novo Cliente
          </Typography>
          <Typography
            id="novo-cliente-descricao"
            variant="body2"
            color="text.secondary"
            mb={{ xs: 1, sm: 1.5, md: 2 }}
            sx={{ fontSize: { xs: "0.75rem", sm: "0.8rem", md: "0.85rem" } }}
          >
            Preencha as informações abaixo para criar um novo cliente.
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
              <Controller
                control={control}
                name="name"
                render={({ field }) => (
                  <TextField
                    label="Nome"
                    {...field}
                    error={!!errors.name}
                    helperText={errors.name?.message}
                    fullWidth
                  />
                )}
              />

              <Controller
                control={control}
                name="cnpj"
                render={({ field }) => (
                  <TextField
                    label="CNPJ"
                    {...field}
                    value={field.value ? applyCnpjMask(field.value) : ''}
                    onChange={(e) => {
                      const unmasked = e.target.value.replace(/\D/g, '');
                      if (unmasked.length <= 14) {
                        field.onChange(unmasked);
                      }
                    }}
                    error={!!errors.cnpj}
                    helperText={errors.cnpj?.message}
                    fullWidth
                    placeholder="00.000.000/0000-00"
                  />
                )}
              />

              <Controller
                control={control}
                name="sector"
                render={({ field }) => (
                  <TextField
                    label="Setor da empresa"
                    {...field}
                    fullWidth
                  />
                )}
              />

              <Controller
                control={control}
                name="email"
                render={({ field }) => (
                  <TextField
                    label="Email (opcional)"
                    {...field}
                    fullWidth
                    placeholder="exemplo@email.com"
                  />
                )}
              />

              <Controller
                control={control}
                name="phone"
                render={({ field }) => (
                  <TextField
                    label="Telefone (opcional)"
                    {...field}
                    value={field.value ? applyPhoneMask(field.value) : ''}
                    onChange={(e) => {
                      const unmasked = e.target.value.replace(/\D/g, '');
                      if (unmasked.length <= 11) {
                        field.onChange(unmasked);
                      }
                    }}
                    fullWidth
                    placeholder="(00) 00000-0000"
                  />
                )}
              />

              <Controller
                control={control}
                name="cep"
                render={({ field }) => (
                  <TextField
                    label="CEP"
                    {...field}
                    value={field.value ? applyCepMask(field.value) : ''}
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
                    disabled={isLoadingCep}
                  />
                )}
              />

              <Controller
                control={control}
                name="address"
                render={({ field }) => (
                  <TextField
                    label="Endereço"
                    {...field}
                    error={!!errors.address}
                    helperText={errors.address?.message}
                    fullWidth
                  />
                )}
              />

              <Controller
                control={control}
                name="number"
                render={({ field }) => (
                  <TextField
                    label="Número"
                    {...field}
                    error={!!errors.number}
                    helperText={errors.number?.message}
                    fullWidth
                  />
                )}
              />

              <Controller
                control={control}
                name="complement"
                render={({ field }) => (
                  <TextField
                    label="Complemento (opcional)"
                    {...field}
                    fullWidth
                  />
                )}
              />

              <Controller
                control={control}
                name="neighborhood"
                render={({ field }) => (
                  <TextField
                    label="Bairro"
                    {...field}
                    error={!!errors.neighborhood}
                    helperText={errors.neighborhood?.message}
                    fullWidth
                  />
                )}
              />

              <Controller
                control={control}
                name="city"
                render={({ field }) => (
                  <TextField
                    label="Cidade"
                    {...field}
                    error={!!errors.city}
                    helperText={errors.city?.message}
                    fullWidth
                  />
                )}
              />

              <Controller
                control={control}
                name="state"
                render={({ field }) => (
                  <TextField
                    label="Estado"
                    {...field}
                    error={!!errors.state}
                    helperText={errors.state?.message}
                    fullWidth
                  />
                )}
              />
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
                {isSubmitting ? "Salvando..." : "Salvar"}
              </Button>
            </Box>
          </form>
        </Box>
      </Modal>
    </>
  );
}

export default NewClientModal;