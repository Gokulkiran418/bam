'use client';

import React, { useEffect, useState, useRef, Fragment } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import {
  Card,
  Grid,
  Avatar,
  Chip,
  Divider,
  Tab,
  Tabs,
  Box,
  TextField,
  MenuItem,
  LinearProgress,
  Alert,
  Button,
  IconButton,
} from '@mui/material';
import {
  ArrowBack as BackIcon,
  Edit as EditIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Business as BusinessIcon,
  CalendarToday as CalendarIcon,
  AttachFile as FileIcon,
  Person as PersonIcon,
  CloudUpload as UploadIcon,
  Add as AddIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  Close as CloseIcon,
  Save as SaveIcon,
  Delete as DeleteIcon,
  MoreVert as MoreVertIcon,
} from '@mui/icons-material';
import CircularProgress from '@mui/material/CircularProgress';
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import SoftBox from '@/components/SoftBox';
import SoftButton from '@/components/SoftButton';
import SoftTypography from '@/components/SoftTypography';
import SoftBadge from '@/components/SoftBadge';
import SoftInput from '@/components/SoftInput';
import SoftSelect from '@/components/SoftSelect';
import { DynamicFieldRenderer } from '@/components/Client/DynamicFieldRenderer';
import { FieldGroup, FormField } from '@/components/Client/FormComponents';
// Inline editing mode replaces dialog per new UX
import { useClientStore } from '@/store/clientStore';
import { useColumnStore } from '@/store/columnStore';
import { useCategoryStore } from '@/store/categoryStore';
import { useNotesStore } from '@/store/notesStore';
import { Client } from '@/service/clientService';
import { COLUMN_DATA_TYPES } from '@/service/columnService';
import Swal from 'sweetalert2';
import useAuthStore from '@/store/authStore';
import useSignalRStore from '@/store/signalRStore';
import useCommunicationsStore from '@/store/communicationsStore';
import useCommunicationsService from '@/service/useCommunicationsService';
import useWhatsappService from '@/service/useWhatsappService';
import { useState as useReactState, useMemo, useCallback } from 'react';
import Fetch from '@/tools/fetch';
import { db } from '@/indexDb/db';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`client-tabpanel-${index}`}
      aria-labelledby={`client-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

// Read-only field tile for Overview layout
const DetailField: React.FC<{
  label: string;
  value?: React.ReactNode;
  children?: React.ReactNode;
}> = ({ label, value, children }) => (
  <Grid item xs={12} sm={6} md={4}>
    <SoftBox
      sx={{
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        p: 2,
      }}
    >
      <SoftTypography variant="subtitle2" fontWeight="bold" sx={{ mb: 0.5 }}>
        {label}
      </SoftTypography>
      <SoftBox mt={0.5}>
        {children ? (
          <>{children}</>
        ) : (
          <SoftTypography variant="body2" sx={{ fontSize: '0.875rem' }}>
            {value ?? '-'}
          </SoftTypography>
        )}
      </SoftBox>
    </SoftBox>
  </Grid>
);

// Simple tag editor used in edit mode
const TagEditor: React.FC<{ tags: string[]; onChange: (tags: string[]) => void }> = ({
  tags,
  onChange,
}) => {
  const [inputValue, setInputValue] = useState('');

  const addTag = (raw: string) => {
    const tag = raw.trim();
    if (!tag) return;
    const exists = tags.some((t) => t.toLowerCase() === tag.toLowerCase());
    if (!exists) onChange([...tags, tag]);
    setInputValue('');
  };

  const removeTag = (idx: number) => {
    const next = tags.filter((_, i) => i !== idx);
    onChange(next);
  };

  return (
    <SoftBox display="flex" flexWrap="wrap" gap={1} alignItems="center">
      {tags.map((tag, idx) => (
        <Chip key={`${tag}-${idx}`} label={tag} size="small" onDelete={() => removeTag(idx)} />
      ))}
      <TextField
        size="small"
        placeholder="Add tag and press Enter"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            addTag(inputValue);
          }
          if (e.key === 'Backspace' && !inputValue && tags.length) {
            removeTag(tags.length - 1);
          }
        }}
      />
    </SoftBox>
  );
};

export default function ClientDetailPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const clientId = Array.isArray(params?.id) ? params.id[0] : params?.id || '';
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    selectedClient,
    isLoading,
    error,
    fetchClientById,
    downloadDocument,
    deleteDocument,
    uploadDocuments,
    clearError,
  } = useClientStore();

  const { columns, fetchColumns, getCustomFieldsByCategoryForClient } = useColumnStore();
  const { fetchCategories, isLoading: isLoadingCategories, error: categoryError } = useCategoryStore();

  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<any>(null);
  const [showValidationError, setShowValidationError] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  
  const newSwal = Swal.mixin({
    customClass: {
      confirmButton: 'button button-success',
      cancelButton: 'button button-error',
    },
    buttonsStyling: false,
  });

  const setEditField = (field: string, value: any) => {
    setEditForm((prev: any) => ({ ...prev, [field]: value }));
  };

  const setEditDynamicField = (field: string, value: any) => {
    setEditForm((prev: any) => ({
      ...prev,
      dynamicFields: { ...prev.dynamicFields, [field]: value },
    }));
  };
  const [currentTab, setCurrentTab] = useState(0);

  // Handle tab query parameter
  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam === 'notes') {
      setCurrentTab(2);
    } else if (tabParam === 'communication') {
      setCurrentTab(4);
    }
  }, [searchParams]);

  // Update URL when tab changes
  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setCurrentTab(newValue);
    const tabNames = ['', '', 'notes', '', 'communication'];
    const tabName = tabNames[newValue];
    if (tabName) {
      router.replace(`/Cliente/${clientId}?tab=${tabName}`, { scroll: false });
    } else {
      router.replace(`/Cliente/${clientId}`, { scroll: false });
    }
  };

  // Define options for dropdowns


  const clientStatusOptions = [
    { value: 'Lead', label: 'Lead' },
    { value: 'Prospect', label: 'Prospect' },
    { value: 'Active', label: 'Active' },
    { value: 'Inactive', label: 'Inactive' },
  ];

  useEffect(() => {
    if (clientId) {
      fetchClientById(clientId);
      fetchColumns('Client');
      fetchCategories('Client').catch((error: any) => {
        console.warn('Failed to fetch categories:', error);
        // Categories are optional, so we don't show an error to the user
      });
    }
  }, [clientId]);

  const handleEdit = () => {
    if (!selectedClient) return;
    setEditForm({
      firstName: selectedClient.firstName,
      lastName: selectedClient.lastName,
      primaryEmail: selectedClient.primaryEmail,
      primaryPhone: selectedClient.primaryPhone,
      clientStatus: selectedClient.clientStatus,
      tags: [...selectedClient.tags],
      dynamicFields: { ...selectedClient.dynamicFields },
    });
    setFieldErrors({});
    setIsEditing(true);
  };

  const handleDownloadDocument = (documentId: string) => {
    if (selectedClient) {
      downloadDocument(selectedClient.id!, documentId);
    }
  };

  const handleDeleteDocument = async (documentId: string) => {
    if (!selectedClient) return;
    newSwal
      .fire({
        title: '¿Estás seguro?',
        text: '¡El documento será eliminado!',
        showCancelButton: true,
        confirmButtonText: 'Si, Elimínelo',
        cancelButtonText: 'No, Cancelar',
        reverseButtons: true,
        showLoaderOnConfirm: true,
        allowOutsideClick: () => !Swal.isLoading(),
      })
      .then(async (result) => {
        if (result.isConfirmed) {
          const success = await deleteDocument(selectedClient.id!, documentId);
          if (success) {
            await fetchClientById(clientId);
            newSwal.fire('Eliminado!', 'El documento ha sido Eliminado', 'success');
          }
        }
      });
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;

    setIsUploading(true);
    setUploadProgress(0);
    setUploadError(null);
    setUploadSuccess(null);

    try {
      const result = await uploadDocuments(clientId, files, (progress) => {
        setUploadProgress(progress);
      });

      if (result.success) {
        setUploadSuccess(`Successfully uploaded ${result.results?.length || 0} document(s)`);
        // Refresh client data to show new documents
        await fetchClientById(clientId);
      } else {
        setUploadError('Failed to upload some documents');
      }
    } catch (error) {
      setUploadError('Upload failed. Please try again.');
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
      // Clear the file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  const getStatusBadge = (client: Client) => {
    if (!client.isActive) {
      return <SoftBadge variant="contained" color="secondary" size="sm" badgeContent="Inactive" />;
    }
    
    const statusColors: Record<string, any> = {
      'Lead': 'info',
      'Prospect': 'warning', 
      'Active': 'success',
      'Inactive': 'error',
    };

    return (
      <SoftBadge 
        variant="contained" 
        color={statusColors[client.clientStatus] || 'primary'} 
        size="sm" 
        badgeContent={client.clientStatus} 
      />
    );
  };

  const renderDynamicFields = () => {
    if (!selectedClient || !columns.length) return null;

    const dynamicFieldsWithValues = columns;

    if (dynamicFieldsWithValues.length === 0) {
      return (
        <SoftTypography variant="body2" color="secondary">
          No additional information available
        </SoftTypography>
      );
    }

    return (
      <Grid container spacing={3}>
        {dynamicFieldsWithValues.map((column) => (
          <Grid item xs={12} sm={6} md={4} key={column.id}>
            <SoftBox>
              <SoftTypography variant="caption" fontWeight="bold" color="secondary">
                {column.displayName}
              </SoftTypography>
              {!isEditing ? (
                <SoftTypography variant="body2">
                  {selectedClient.dynamicFields[column.columnName]?.toString() || '-'}
                </SoftTypography>
              ) : (
                <SoftTypography variant="body2">
                  {String(editForm.dynamicFields[column.columnName] ?? '')}
                </SoftTypography>
              )}
            </SoftBox>
          </Grid>
        ))}
      </Grid>
    );
  };

  if (isLoading) {
    return (
      <SoftBox py={3}>
        <SoftTypography variant="h4">Loading client details...</SoftTypography>
      </SoftBox>
    );
  }

  if (error || !selectedClient) {
    return (
      <SoftBox py={3}>
        <Button
          variant="outlined"
          color="secondary"
          onClick={() => router.push('/Cliente')}
          startIcon={<BackIcon />}
          sx={{ mb: 2 }}
        >
          Volver a clientes
        </Button>
        <Card>
          <SoftBox p={3}>
            <SoftTypography variant="h5" color="error">
              {error || 'Client not found'}
            </SoftTypography>
          </SoftBox>
        </Card>
      </SoftBox>
    );
  }

  if (isEditing && !editForm) {
    return (
      <SoftBox py={3}>
        <SoftTypography variant="h4">Preparing editor...</SoftTypography>
      </SoftBox>
    );
  }

  return (
    <SoftBox py={3}>
      {/* Error Alert */}
      {error && (
        <SoftBox mb={3}>
          <Alert 
            severity="error" 
            onClose={clearError}
            action={
              <Button color="inherit" size="small" onClick={() => fetchClientById(clientId)}>
                Retry
              </Button>
            }
          >
            {error}
          </Alert>
        </SoftBox>
      )}

      {/* Header */}
      <SoftBox mb={3}>
        <Button
          variant="contained"
          color="primary"
          onClick={() => router.push('/Cliente')}
          startIcon={<BackIcon />}
          sx={{ mb: 2, color: '#fff' }}
        >
          Back to Clients
        </Button>
        
        <Grid container spacing={3} alignItems="center">
          <Grid item>
            <Avatar sx={{ width: 80, height: 80, bgcolor: 'primary.main', fontSize: '2rem' }}>
              {selectedClient.firstName.charAt(0)}{selectedClient.lastName.charAt(0)}
            </Avatar>
          </Grid>
          <Grid item xs>
            <SoftBox>
              <SoftTypography variant="h3" fontWeight="medium">
                {selectedClient.fullName}
              </SoftTypography>
              <SoftBox display="flex" alignItems="center" gap={2} mt={1}>
                {getStatusBadge(selectedClient)}
                {selectedClient.tags.map((tag, index) => (
                  <Chip key={index} label={tag} size="small" />
                ))}
              </SoftBox>
            </SoftBox>
          </Grid>
          <Grid item>
            <SoftBox display="flex" alignItems="center" gap={1}>
              {!isEditing ? (
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleEdit}
                  startIcon={<EditIcon />}
                  sx={{ color: '#fff' }}
                >
                  Editar cliente
                </Button>
              ) : (
                <SoftBox display="flex" gap={1}>
                  <Button
                    variant="contained"
                    color="success"
                    sx={{ backgroundColor: '#2e7d32', color: '#fff', '&:hover': { backgroundColor: '#2e7d32' } }}
                    onClick={async () => {
                      if (!selectedClient) return;
                      // Basic required validation
                      // Basic required validation + phone format (E.164)
                      const newErrors: Record<string, string> = {};
                      const hasMissingRequired =
                        !editForm.firstName?.trim() ||
                        !editForm.lastName?.trim() ||
                        !editForm.primaryEmail?.trim() ||
                        !editForm.primaryPhone?.trim();
                      if (!editForm.primaryPhone?.trim() || !isValidPhoneNumber(editForm.primaryPhone)) {
                        newErrors.primaryPhone = 'Enter a valid phone number';
                      }

                      setFieldErrors(newErrors);
                      if (hasMissingRequired) {
                        setShowValidationError(true);
                        return;
                      }
                      if (Object.keys(newErrors).length > 0) {
                        return;
                      }
                      const { updateClient } = useClientStore.getState();
                      const ok = await updateClient({
                        id: selectedClient.id!,
                        firstName: editForm.firstName,
                        lastName: editForm.lastName,
                        primaryEmail: editForm.primaryEmail,
                        primaryPhone: editForm.primaryPhone,
                        clientStatus: editForm.clientStatus,
                        tags: editForm.tags,
                        dynamicFields: editForm.dynamicFields,
                      });
                      if (ok) {
                        await fetchClientById(clientId);
                        setShowValidationError(false);
                        setIsEditing(false);
                      }
                    }}
                  >
                    Save
                  </Button>
                  <Button 
                    variant="contained" 
                    sx={{ backgroundColor: '#9e9e9e', color: '#fff', '&:hover': { backgroundColor: '#9e9e9e' } }}
                    onClick={() => setIsEditing(false)}
                  >
                    Cancel
                  </Button>
                </SoftBox>
              )}
              <Button
                variant="contained"
                sx={{ 
                  backgroundColor: '#d32f2f', 
                  color: '#fff', 
                  ml: 'auto',
                  '&:hover': {
                    backgroundColor: '#d32f2f'
                  }
                }}
                onClick={() => {
                  if (!selectedClient) return;
                  newSwal
                    .fire({
                      title: '¿Estás seguro?',
                      text: `¡El cliente será eliminado!`,
                      showCancelButton: true,
                      confirmButtonText: 'Si, Elimínelo',
                      cancelButtonText: 'No, Cancelar',
                      reverseButtons: true,
                      showLoaderOnConfirm: true,
                      allowOutsideClick: () => !Swal.isLoading(),
                    })
                    .then(async (result) => {
                      if (result.isConfirmed) {
                        const { deleteClient } = useClientStore.getState();
                        const ok = await deleteClient(selectedClient.id!);
                        if (!ok) return;
                        newSwal.fire('Eliminado!', 'El cliente ha sido Eliminado', 'success');
                        router.push('/Cliente');
                      }
                    });
                }}
                startIcon={<DeleteIcon />}
              >
                Eliminar cliente
              </Button>
            </SoftBox>
          </Grid>
        </Grid>
      </SoftBox>

      {/* Content Tabs */}
      <Card>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs
            value={currentTab}
            onChange={handleTabChange}
            aria-label="client details tabs"
          >
            <Tab label="Resumen de perfil" />
            <Tab label="Detalles de cliente y caso" />
            <Tab label="Notes" />
            <Tab label="Documentos" />
            <Tab label="Communication" />
          </Tabs>
        </Box>
        {isEditing && (
          <SoftBox sx={{ px: 3, py: 2 }}>
            <SoftTypography variant="body2" sx={{ color: 'success.main' }}>
              Los detalles del cliente ahora son editables (Para editar notas, por favor use el botón de edición de la pestaña de notas)
            </SoftTypography>
          </SoftBox>
        )}

        {/* Scale transform applied only to tab content, not the Tabs header */}
        <Box sx={{ 
          transform: 'scale(0.8)', 
          transformOrigin: 'top left', 
          width: '125%',
          overflow: 'visible',
          position: 'relative',
          zIndex: 1
        }}>
          {/* Overview Tab */}
          <TabPanel value={currentTab} index={0}>
            {!isEditing ? (
              <>
                {/* Personal Details Section */}
                <Grid container spacing={2} sx={{ mb: 3 }}>
                  <Grid item xs={12}>
                    <SoftTypography variant="h5" fontWeight="bold" sx={{ mb: 2, color: '#77BEF0' }}>
                      Name
                    </SoftTypography>
                  </Grid>
                  <DetailField label="First Name" value={selectedClient.firstName} />
                  <DetailField label="Last Name" value={selectedClient.lastName} />
                </Grid>

                {/* Contact Section */}
                <Grid container spacing={2} sx={{ mb: 3 }}>
                  <Grid item xs={12}>
                    <SoftTypography variant="h5" fontWeight="bold" sx={{ mb: 2, color: '#77BEF0' }}>
                      Contact
                    </SoftTypography>
                  </Grid>
                  <DetailField label="Primary Phone">
                    <SoftTypography variant="body2">
                      {selectedClient.primaryPhone || '-'}
                    </SoftTypography>
                  </DetailField>
                  <DetailField label="Primary Email" value={selectedClient.primaryEmail} />

                </Grid>

                {/* Client Details Section */}
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <SoftTypography variant="h5" fontWeight="bold" sx={{ mb: 2, color: '#77BEF0' }}>
                    Client Status & Tags
                    </SoftTypography>
                  </Grid>

                  <DetailField label="Client Status">
                    <SoftBox sx={{ mt: 0.5 }}>{getStatusBadge(selectedClient)}</SoftBox>
                  </DetailField>
                  <DetailField label="Tags">
                    {selectedClient.tags?.length ? (
                      <SoftBox display="flex" flexWrap="wrap" gap={1}>
                        {selectedClient.tags.map((tag, idx) => (
                          <Chip key={idx} label={tag} size="small" />
                        ))}
                      </SoftBox>
                    ) : (
                      '-'
                    )}
                  </DetailField>
                </Grid>
              </>
            ) : (
              <>
                {/* Personal Details Section (editable) */}
                <Grid container spacing={2} sx={{ mb: 3 }}>
                  <Grid item xs={12}>
                    <SoftTypography variant="h5" fontWeight="bold" sx={{ mb: 2, color: '#77BEF0' }}>
                      Name
                    </SoftTypography>
                  </Grid>
                  <DetailField label="First Name">
                    <SoftInput
                      placeholder="Enter first name"
                      value={editForm.firstName || ''}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditField('firstName', e.target.value)}
                      error={showValidationError && !editForm.firstName?.trim()}
                    />
                  </DetailField>
                  <DetailField label="Last Name">
                    <SoftInput
                      placeholder="Enter last name"
                      value={editForm.lastName || ''}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditField('lastName', e.target.value)}
                      error={showValidationError && !editForm.lastName?.trim()}
                    />
                  </DetailField>
                </Grid>

                {/* Contact Section (editable) */}
                <Grid container spacing={2} sx={{ mb: 3 }}>
                  <Grid item xs={12}>
                    <SoftTypography variant="h5" fontWeight="bold" sx={{ mb: 2, color: '#77BEF0' }}>
                      Contact
                    </SoftTypography>
                  </Grid>
                  <DetailField label="Primary Phone">
                    <SoftBox
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        border: '1px solid #d2d6da',
                        borderRadius: '0.5rem',
                        px: 1,
                        height: 42,
                        '& .PhoneInput': { width: '100%', display: 'flex', alignItems: 'center' },
                        '& .PhoneInputCountry': { mr: 1 },
                        '& .PhoneInputInput': {
                          border: 'none',
                          outline: 'none',
                          width: '100%',
                          background: 'transparent',
                          fontSize: '0.875rem',
                          padding: '10px 8px',
                          height: '100%',
                        },
                        '& .PhoneInputCountrySelect': { border: 'none', outline: 'none', background: 'transparent' },
                        '& .PhoneInputCountryIcon': { border: 'none' },
                        '& .PhoneInputCountrySelectArrow': { border: 'none' },
                      }}
                    >
                      <PhoneInput
                        defaultCountry="US"
                        value={editForm.primaryPhone || ''}
                        onChange={(value) => setEditField('primaryPhone', value || '')}
                        international
                        countryCallingCodeEditable
                        limitMaxLength
                        placeholder="Enter phone number"
                        countries={["MX", "PE", "US"]}
                      />
                      {fieldErrors.primaryPhone && (
                        <SoftTypography variant="caption" color="error" sx={{ ml: 1 }}>
                          {fieldErrors.primaryPhone}
                        </SoftTypography>
                      )}
                    </SoftBox>
                  </DetailField>
                  <DetailField label="Primary Email">
                    <SoftInput
                      type="email"
                      placeholder="Enter primary email"
                      value={editForm.primaryEmail || ''}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditField('primaryEmail', e.target.value)}
                      error={showValidationError && !editForm.primaryEmail?.trim()}
                    />
                  </DetailField>


                </Grid>

                {/* Client Details Section (editable) */}
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <SoftTypography variant="h5" fontWeight="bold" sx={{ mb: 2, color: '#77BEF0' }}>
                    Client Status & Tags
                    </SoftTypography>
                  </Grid>

                  <DetailField label="Client Status">
                    <SoftSelect
                      value={clientStatusOptions.find(o => o.value === (editForm.clientStatus || '')) || null}
                      onChange={(opt: { value: string } | null) => setEditField('clientStatus', opt?.value ?? '')}
                      options={clientStatusOptions}
                      menuPortalTarget={typeof document !== 'undefined' ? document.body : undefined}
                      menuPlacement="bottom"
                    />
                  </DetailField>
                  <DetailField label="Tags">
                    <TagEditor
                      tags={editForm.tags || []}
                      onChange={(next) => setEditField('tags', next)}
                    />
                  </DetailField>
                </Grid>
              </>
            )}
          </TabPanel>

          {/* Additional Information Tab (index 1) */}

          <TabPanel value={currentTab} index={1}>
            <Grid container spacing={2}>
              {getCustomFieldsByCategoryForClient().map(({ category, fields }) => (
                <React.Fragment key={category}>
                  <Grid item xs={12}>
                    <SoftTypography variant="h5" fontWeight="bold" sx={{ mb: 1, color: '#77BEF0' }}>
                      {category}
                    </SoftTypography>
                  </Grid>
                  {fields.map((column) => (
                    <DetailField key={column.id} label={column.displayName}>
                      {!isEditing ? (
                        <SoftTypography variant="body2" sx={{ fontSize: '1rem' }}>
                          {(() => {
                            const val = selectedClient.dynamicFields[column.columnName];
                            if (val === null || val === undefined || val === '') return '-';
                            if (column.dataType === COLUMN_DATA_TYPES.DATE) {
                              try {
                                const d = new Date(val);
                                if (!isNaN(d.getTime())) return d.toLocaleDateString('en-GB');
                              } catch {}
                            }
                            return String(val);
                          })()}
                        </SoftTypography>
                      ) : (
                        <DynamicFieldRenderer
                          column={column}
                          value={editForm.dynamicFields[column.columnName]}
                          onChange={(val) => setEditDynamicField(column.columnName, val)}
                          disabled={false}
                          showLabel={false}
                        />
                      )}
                    </DetailField>
                  ))}
                </React.Fragment>
              ))}
            </Grid>
          </TabPanel>

          {/* Notes Tab */}
          <TabPanel value={currentTab} index={2}>
            <NotesTab clientId={clientId} />
          </TabPanel>

          {/* Documents Tab */}
          <TabPanel value={currentTab} index={3}>
            <FieldGroup 
              title="Attached Documents"
              subtitle="Upload and manage client documents"
            >
              {/* Hidden file input */}
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png,.gif"
                onChange={handleFileUpload}
                style={{ display: 'none' }}
              />

              {/* Upload Controls */}
              <Grid item xs={12}>
                <SoftBox mb={3}>
                  <Button
                    variant="contained"
                    color="primary"
                    startIcon={<AddIcon />}
                    onClick={triggerFileUpload}
                    disabled={isUploading}
                    sx={{ color: '#fff' }} // Set font color to white
                  >
                    Upload Documents
                  </Button>
                </SoftBox>
              </Grid>

              {/* Upload Progress */}
              {isUploading && (
                <Grid item xs={12}>
                  <SoftBox mb={3}>
                    <SoftBox display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                      <SoftTypography variant="body2">Uploading documents...</SoftTypography>
                      <SoftTypography variant="body2">{uploadProgress}%</SoftTypography>
                    </SoftBox>
                    <LinearProgress variant="determinate" value={uploadProgress} />
                  </SoftBox>
                </Grid>
              )}

              {/* Upload Messages */}
              {uploadError && (
                <Grid item xs={12}>
                  <Alert severity="error" sx={{ mb: 3 }} onClose={() => setUploadError(null)}>
                    {uploadError}
                  </Alert>
                </Grid>
              )}
              {uploadSuccess && (
                <Grid item xs={12}>
                  <Alert severity="success" sx={{ mb: 3 }} onClose={() => setUploadSuccess(null)}>
                    {uploadSuccess}
                  </Alert>
                </Grid>
              )}

              {/* Document List */}
              {selectedClient.documents.length === 0 ? (
                <Grid item xs={12}>
                  <SoftBox textAlign="center" py={4}>
                    <FileIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
                    <SoftTypography variant="body2" color="secondary" mb={2}>
                      No documents attached
                    </SoftTypography>

                  </SoftBox>
                </Grid>
              ) : (
                selectedClient.documents.map((document) => (
                  <Grid item xs={12} sm={6} md={4} key={document.id}>
                    <Card variant="outlined">
                      <SoftBox p={2}>
                        <SoftBox display="flex" alignItems="center" mb={1}>
                          <FileIcon sx={{ mr: 1 }} />
                          <SoftTypography variant="body2" fontWeight="medium">
                            {document.filename}
                          </SoftTypography>
                        </SoftBox>
                        <SoftTypography variant="caption" color="secondary">
                          {(document.fileSize / 1024).toFixed(1)} KB • {new Date(document.uploadedAt).toLocaleDateString('en-GB')}
                        </SoftTypography>
                        <SoftBox display="flex" gap={1} mt={2}>
                          <Button
                            size="small"
                            variant="contained"
                            color="success"
                            sx={{
                              backgroundColor: '#2e7d32',
                              color: '#fff',
                              '&:hover': { backgroundColor: '#2e7d32' }
                            }}
                            onClick={() => handleDownloadDocument(document.id)}
                          >
                            Download
                          </Button>
                          <Button
                            size="small"
                            variant="contained"
                            color="error"
                            sx={{
                              backgroundColor: '#d32f2f',
                              color: '#fff',
                              '&:hover': { backgroundColor: '#d32f2f' }
                            }}
                            onClick={() => handleDeleteDocument(document.id)}
                          >
                            Delete
                          </Button>
                        </SoftBox>
                      </SoftBox>
                    </Card>
                  </Grid>
                ))
              )}
            </FieldGroup>
          </TabPanel>

          {/* Communication Tab */}
          <TabPanel value={currentTab} index={4}>
            <CommunicationTab clientId={clientId} client={selectedClient} />
          </TabPanel>
        </Box>
      </Card>

      {/* Inline edit mode enabled; dialog removed */}
    </SoftBox>
  );
}

// Notes Tab Component
const NotesTab: React.FC<{ clientId: string }> = ({ clientId }) => {
  const auth = useAuthStore();
  const {
    items = [],
    page,
    limit,
    detail,
    selectedId,
    loadingList,
    loadingDetail,
    isCreating,
    isUpdating,
    isDeleting,
    editingNoteId,
    error,
    load,
    select,
    add,
    update,
    remove,
    startEditing,
    stopEditing,
    clearError,
  } = useNotesStore();

  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [dateFrom, setDateFrom] = useState<Date | null>(null);
  const [dateTo, setDateTo] = useState<Date | null>(null);
  const [isAddingNote, setIsAddingNote] = useState(false);
  const [noteForm, setNoteForm] = useState({
    regarding: '',
    content: '',
  });

  // Load notes when component mounts or clientId changes
  useEffect(() => {
    console.log('NotesTab: Loading notes for clientId:', clientId);
    if (!clientId) return;
    // Reset UI and store selection before loading new client's notes
    stopEditing();
    select(undefined);
    setIsAddingNote(false);
    setNoteForm({ regarding: '', content: '' });
    clearError();
    load(clientId);
  }, [clientId, load, select, stopEditing, clearError]);

  // SignalR integration for real-time updates
  const signalRStore = useSignalRStore();

  useEffect(() => {
    const connection = signalRStore.connection;
    if (!connection) {
      console.log('SignalR connection not available');
      return;
    }

    if (connection.state !== 'Connected') {
      console.log('SignalR connection not in Connected state:', connection.state);
      return;
    }

    // Join client group when Notes tab is active
    const joinGroup = async () => {
      try {
        console.log(`Attempting to join client group: ${clientId}`);
        console.log('Available methods on connection:', Object.getOwnPropertyNames(connection));
        await connection.invoke('JoinClientGroup', clientId);
        console.log(`Successfully joined client group: ${clientId}`);
      } catch (error) {
        console.error('Error joining client group:', error);
        console.error('Connection state:', connection.state);
      }
    };

    // Leave client group when Notes tab is inactive
    const leaveGroup = async () => {
      try {
        await connection.invoke('LeaveClientGroup', clientId);
        console.log(`Left client group: ${clientId}`);
      } catch (error) {
        console.error('Error leaving client group:', error);
      }
    };

    // Event handlers
    const handleNoteCreated = async (noteId: string) => {
      console.log('Note created via SignalR:', noteId);

      // If we're currently creating a note locally, let the local add function handle the updates
      if (isCreating) {
        console.log('Skipping SignalR reload - local creation in progress');
        return;
      }

      // Reload first page to get newest notes
      await load(clientId, 1, limit);

      // Auto-select the newly created note
      await select(noteId);
    };

    const handleNoteUpdated = async (noteId: string) => {
      console.log('Note updated:', noteId);
      // Refresh detail if this note is currently selected
      if (selectedId === noteId) {
        await select(noteId);
      }
    };

    const handleNoteDeleted = async (noteId: string) => {
      console.log('Note deleted:', noteId);
      // Clear selection if the deleted note was selected
      if (selectedId === noteId) {
        select(undefined); // Clear selection
      }
      // Reload current page to reflect the deletion
      await load(clientId, page, limit);
    };

    // Set up event listeners
    connection.on('NoteCreated', handleNoteCreated);
    connection.on('NoteUpdated', handleNoteUpdated);
    connection.on('NoteDeleted', handleNoteDeleted);

    // Join group
    joinGroup();

    // Cleanup function
    return () => {
      // Remove event listeners
      connection.off('NoteCreated', handleNoteCreated);
      connection.off('NoteUpdated', handleNoteUpdated);
      connection.off('NoteDeleted', handleNoteDeleted);

      // Leave group
      leaveGroup();
    };
  }, [clientId, signalRStore.connection, load, select, isCreating]);

  // Handle note selection
  const handleSelectNote = (noteId: string) => {
    console.log('selectNote', { noteId, currentEditing: editingNoteId });
    setIsAddingNote(false); // Auto-exit add mode on selection
    stopEditing(); // Clear any editing state when selecting a different note
    select(noteId);
  };

  // Handle add note
  const handleAddNote = async () => {
    if (!noteForm.regarding.trim() || !noteForm.content.trim()) return;

    try {
      await add(clientId, noteForm.regarding, noteForm.content);
      setNoteForm({ regarding: '', content: '' });
      setIsAddingNote(false);
    } catch (error) {
      console.error('Error adding note:', error);
    }
  };

  // Handle update note
  const handleUpdateNote = async () => {
    if (!selectedId || !noteForm.regarding.trim() || !noteForm.content.trim()) return;

    try {
      console.log('updateNote', { selectedId, payload: noteForm });
      await update(selectedId, noteForm.regarding, noteForm.content);
      stopEditing(); // Clear editing state after successful save
      setNoteForm({ regarding: '', content: '' });
    } catch (error) {
      console.error('Error updating note:', error);
    }
  };

  // Handle delete note
  const handleDeleteNote = async (noteId: string) => {
    const confirmed = await Swal.fire({
      title: 'Delete Note',
      text: 'Are you sure you want to delete this note?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d32f2f',
      cancelButtonColor: '#757575',
      confirmButtonText: 'Delete',
    });

    if (confirmed.isConfirmed) {
      try {
        await remove(noteId);
      } catch (error) {
        console.error('Error deleting note:', error);
      }
    }
  };

  const formatDateDMY = (dateStr: string): string => {
    try {
      const [y, m, d] = dateStr.split('-');
      return `${d}/${m}/${y}`;
    } catch {
      return dateStr;
    }
  };

  const formatTime12h = (timeStr: string): string => {
    try {
      const [h, m] = timeStr.split(':');
      let hh = Number(h);
      const ampm = hh >= 12 ? 'pm' : 'am';
      hh = hh % 12;
      if (hh === 0) hh = 12;
      return `${hh}:${m} ${ampm}`;
    } catch {
      return timeStr;
    }
  };

  // Check if current user can edit the selected note
  const canEditCurrentNote = React.useMemo(() => {
    if (!detail || !auth.user?.id) {
      console.log('canEditCurrentNote: Missing detail or user', { detail: !!detail, user: !!auth.user, userId: auth.user?.id });
      return false;
    }

    // Check if the current user is the creator of this note using stable user ID
    const canEdit = detail.userId === auth.user.id;
    console.log('canEditCurrentNote', { detailId: detail.id, noteUserId: detail.userId, currentUserId: auth.user.id, canEdit });
    return canEdit;
  }, [detail, auth.user]);

  // Filter notes based on search term
  const filteredItems = (items || []).filter(item =>
    item.regarding.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.recordManagerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <SoftBox>
      <SoftTypography variant="h6" fontWeight="medium" mb={3}>
        Solo las notas que usted crea pueden ser editadas o eliminadas.
      </SoftTypography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
          <IconButton size="small" onClick={clearError} sx={{ ml: 1 }}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </Alert>
      )}

      <SoftBox display="flex" gap={2} width="100%" height="600px">
        {/* Left side - Notes table */}
        <SoftBox
          flex={1}
          minWidth={360}
          sx={{
            borderRight: 1,
            borderColor: 'divider',
            pr: 2,
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          {/* Header with search and filters */}
          <SoftBox display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <SoftTypography variant="h6">Client Notes</SoftTypography>
            <SoftBox display="flex" gap={1}>
              <SoftButton
                variant="outlined"
                size="small"
                startIcon={<FilterIcon />}
                onClick={() => setShowFilters(!showFilters)}
              >
                Filters
              </SoftButton>
              <SoftButton
                variant="contained"
                color="primary"
                size="small"
                startIcon={<AddIcon />}
                onClick={() => {
                  setIsAddingNote(true);
                  stopEditing();
                  setNoteForm({ regarding: '', content: '' });
                }}
                sx={{ color: '#fff' }}
              >
                Add Note
              </SoftButton>
            </SoftBox>
          </SoftBox>

          {/* Search and filters */}
          <SoftBox mb={2}>
            <SoftInput
              placeholder="Search notes..."
              value={searchTerm}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
              startAdornment={<SearchIcon />}
              fullWidth
            />

            {showFilters && (
              <SoftBox display="flex" gap={2} mt={2}>
                <TextField
                  type="date"
                  label="Date From"
                  value={dateFrom?.toISOString().split('T')[0] || ''}
                  onChange={(e) => setDateFrom(e.target.value ? new Date(e.target.value) : null)}
                  InputLabelProps={{ shrink: true }}
                  size="small"
                  fullWidth
                />
                <TextField
                  type="date"
                  label="Date To"
                  value={dateTo?.toISOString().split('T')[0] || ''}
                  onChange={(e) => setDateTo(e.target.value ? new Date(e.target.value) : null)}
                  InputLabelProps={{ shrink: true }}
                  size="small"
                  fullWidth
                />
              </SoftBox>
            )}
          </SoftBox>

          {/* Notes table */}
          <SoftBox
            sx={{
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 2,
              flex: 1,
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            {loadingList ? (
              <SoftBox display="flex" justifyContent="center" alignItems="center" p={3}>
                <SoftTypography variant="body2">Loading notes...</SoftTypography>
              </SoftBox>
            ) : filteredItems.length === 0 ? (
              <SoftBox display="flex" justifyContent="center" alignItems="center" p={3}>
                <SoftTypography variant="body2" color="secondary">
                  {searchTerm ? 'No notes match your search.' : 'No notes yet. Add your first note!'}
                </SoftTypography>
              </SoftBox>
            ) : (
              <SoftBox sx={{ overflowY: 'auto', flex: 1 }}>
                {filteredItems.map((item) => (
                  <SoftBox
                    key={item.id}
                    sx={{
                      p: 2,
                      borderBottom: '1px solid',
                      borderColor: 'divider',
                      cursor: 'pointer',
                      backgroundColor: selectedId === item.id ? 'action.selected' : 'transparent',
                      '&:hover': {
                        backgroundColor: selectedId === item.id ? 'action.selected' : 'action.hover',
                      },
                    }}
                    onClick={() => handleSelectNote(item.id)}
                  >
                    <SoftBox display="flex" justifyContent="space-between" alignItems="start">
                      <SoftBox flex={1}>
                        <SoftTypography variant="subtitle2" sx={{ mb: 0.25 }}>Regarding:</SoftTypography>
                        <SoftTypography variant="body2" fontWeight="medium" sx={{ mb: 0.75 }} opacity={0.9}>
                          {item.regarding}
                        </SoftTypography>
                        <SoftTypography variant="caption" opacity={0.8}>
                          {formatDateDMY(item.date)} • {formatTime12h(item.time)} • Created By {item.recordManagerName} 
                        </SoftTypography>
                      </SoftBox>
                      <SoftTypography variant="caption" color="primary">
                        {item.shareWithCompany}
                      </SoftTypography>
                    </SoftBox>
                  </SoftBox>
                ))}
              </SoftBox>
            )}
          </SoftBox>
        </SoftBox>

        {/* Right side - Note details/form */}
        <SoftBox flex={2} pl={2}>
          {isAddingNote ? (
            <SoftBox>
              <SoftBox display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <SoftTypography variant="h6">
                  Add New Note
                </SoftTypography>
                <SoftButton
                  variant="text"
                  color="secondary"
                  onClick={async () => {
                    const isDirty = noteForm.regarding.trim() || noteForm.content.trim();
                    if (isDirty) {
                      const result = await Swal.fire({
                        title: 'Discard changes?',
                        text: 'Your new note will be lost.',
                        icon: 'warning',
                        showCancelButton: true,
                        confirmButtonText: 'Discard',
                        cancelButtonText: 'Keep editing'
                      });
                      if (!result.isConfirmed) return;
                    }
                    setIsAddingNote(false);
                    setNoteForm({ regarding: '', content: '' });
                  }}
                >
                  Cancel
                </SoftButton>
              </SoftBox>

              <SoftBox component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <SoftInput
                  label="Regarding"
                  placeholder="Brief description of the note"
                  value={noteForm.regarding}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNoteForm(prev => ({ ...prev, regarding: e.target.value }))}
                  fullWidth
                  required
                />

                <SoftInput
                  label="Content"
                  placeholder="Detailed note content..."
                  value={noteForm.content}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNoteForm(prev => ({ ...prev, content: e.target.value }))}
                  multiline
                  rows={14}
                  fullWidth
                  required
                />

                <SoftBox display="flex" gap={1} justifyContent="flex-end">
                  <SoftButton
                    variant="outlined"
                    onClick={async () => {
                      const isDirty = noteForm.regarding.trim() || noteForm.content.trim();
                      if (isDirty) {
                        const result = await Swal.fire({
                          title: 'Discard changes?',
                          text: 'Your new note will be lost.',
                          icon: 'warning',
                          showCancelButton: true,
                          confirmButtonText: 'Discard',
                          cancelButtonText: 'Keep editing'
                        });
                        if (!result.isConfirmed) return;
                      }
                      setIsAddingNote(false);
                      setNoteForm({ regarding: '', content: '' });
                    }}
                  >
                    Cancel
                  </SoftButton>
                  <SoftButton
                    variant="contained"
                    color="primary"
                    startIcon={<SaveIcon />}
                    onClick={handleAddNote}
                    disabled={!noteForm.regarding.trim() || !noteForm.content.trim()}
                    sx={{ color: '#fff' }}
                  >
                    Create Note
                  </SoftButton>
                </SoftBox>
              </SoftBox>
            </SoftBox>
          ) : detail ? (
            <SoftBox>
              <SoftBox display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <SoftBox>
                  <SoftTypography variant="h6">{detail.regarding}</SoftTypography>
                  {!canEditCurrentNote && (
                    <SoftTypography variant="caption" color="secondary" sx={{ display: 'block', mt: 0.5 }}>
                      Created by {detail.recordManagerName} • You can only edit notes you created
                    </SoftTypography>
                  )}
                </SoftBox>
                {canEditCurrentNote && (
                  <SoftBox display="flex" gap={1}>
                    {editingNoteId === detail.id ? (
                      <SoftBox display="flex" gap={1}>
                        <SoftButton
                          variant="contained"
                          size="small"
                          color="success"
                          startIcon={<SaveIcon />}
                          onClick={handleUpdateNote}
                          disabled={isUpdating || !noteForm.regarding.trim() || !noteForm.content.trim()}
                        >
                          {isUpdating ? 'Saving...' : 'Save'}
                        </SoftButton>
                        <SoftButton
                          variant="outlined"
                          size="small"
                          color="secondary"
                          onClick={async () => {
                            const isDirty = (noteForm.regarding ?? '').trim() !== (detail.regarding ?? '').trim() ||
                                            (noteForm.content ?? '').trim() !== (detail.content ?? '').trim();
                            if (isDirty) {
                              const result = await Swal.fire({
                                title: 'Discard changes?',
                                text: 'Your edits will be lost.',
                                icon: 'warning',
                                showCancelButton: true,
                                confirmButtonText: 'Discard',
                                cancelButtonText: 'Keep editing'
                              });
                              if (!result.isConfirmed) return;
                            }
                            stopEditing();
                            setNoteForm({ regarding: '', content: '' });
                          }}
                        >
                          Cancel
                        </SoftButton>
                      </SoftBox>
                    ) : (
                      <SoftBox display="flex" gap={1}>
                        <SoftButton
                          variant="outlined"
                          color="primary"
                          size="small"
                          startIcon={<EditIcon />}
                          onClick={() => {
                            startEditing(detail.id);
                            setIsAddingNote(false);
                            setNoteForm({
                              regarding: detail.regarding,
                              content: detail.content,
                            });
                          }}
                        >
                          Edit
                        </SoftButton>
                        <SoftButton
                          variant="outlined"
                          size="small"
                          color="error"
                          startIcon={<DeleteIcon />}
                          onClick={() => handleDeleteNote(detail.id)}
                          disabled={isDeleting}
                        >
                          {isDeleting ? 'Deleting...' : 'Delete'}
                        </SoftButton>
                      </SoftBox>
                    )}
                  </SoftBox>
                )}
              </SoftBox>

              {editingNoteId === detail.id && (
                <SoftBox sx={{ mb: 2 }}>
                  <SoftTypography variant="body2" sx={{ color: 'success.main', fontWeight: 'medium' }}>
                    Notes is editable now
                  </SoftTypography>
                </SoftBox>
              )}

              <SoftBox sx={{ mb: 2 }}>
                <SoftTypography variant="caption" color="secondary">
                  {formatDateDMY(detail.date)} {formatTime12h(detail.time)} • {detail.recordManagerName} (Created By) • {detail.shareWithCompany}
                </SoftTypography>
              </SoftBox>

              <SoftBox
                sx={{
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 2,
                  p: 2,
                  minHeight: '300px',
                  whiteSpace: 'pre-wrap',
                }}
              >
                {editingNoteId === detail.id ? (
                  <SoftBox component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <SoftTypography variant="subtitle2">Regarding:</SoftTypography>
                    <SoftInput
                      label="Regarding"
                      placeholder="Brief description of the note"
                      value={noteForm.regarding}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNoteForm(prev => ({ ...prev, regarding: e.target.value }))}
                      fullWidth
                      required
                    />

                    <SoftTypography variant="subtitle2">Content</SoftTypography>
                    <SoftInput
                      label="Content"
                      placeholder="Detailed note content..."
                      value={noteForm.content}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNoteForm(prev => ({ ...prev, content: e.target.value }))}
                      multiline
                      rows={8}
                      fullWidth
                      required
                    />
                  </SoftBox>
                ) : loadingDetail ? (
                  <SoftTypography variant="body2">Loading note details...</SoftTypography>
                ) : (
                  <>
                    <SoftTypography variant="subtitle2" sx={{ mb: 0.5 }}>Regarding:</SoftTypography>
                    <SoftTypography variant="body2" opacity={0.8} sx={{ mb: 2 }}>
                      {detail.regarding}
                    </SoftTypography>
                    <SoftTypography variant="subtitle2" sx={{ mb: 0.5 }}>Content:</SoftTypography>
                    <SoftTypography variant="body2">{detail.content}</SoftTypography>
                  </>
                )}
              </SoftBox>
            </SoftBox>
          ) : (
            <SoftBox>
              <SoftTypography variant="h6" mb={3}>Note Details</SoftTypography>
              <SoftBox
                sx={{
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 2,
                  p: 3,
                  height: '500px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <SoftTypography variant="body2" color="secondary">
                Seleccione una nota de la tabla para ver los detalles.
                </SoftTypography>
              </SoftBox>
            </SoftBox>
          )}
        </SoftBox>
      </SoftBox>
    </SoftBox>
  );
};

// Communication Tab Component
const CommunicationTab: React.FC<{ clientId: string; client: any }> = ({ clientId, client }) => {
  const auth = useAuthStore();
  const signalRStore = useSignalRStore();
  const {
    activeChannel,
    threads,
    threadsPage,
    threadsLimit,
    threadsTotal,
    selectedThread,
    messages,
    messagesPage,
    messagesLimit,
    messagesTotal,
    loading,
    error,
    setActiveChannel,
    setThreads,
    addThreads,
    setSelectedThread,
    setMessages,
    addMessages,
    setLoading,
    setError,
    handleMessageCreated,
    handleMessageStatusUpdated,
    markThreadAsRead,
    clear
  } = useCommunicationsStore();

  const { getThreads, getMessages, markRead, threadsLoading, messagesLoading } = useCommunicationsService();
  const { sendMessage: sendWhatsappMessage, sendTemplate: sendWhatsappTemplate } = useWhatsappService();

  // Message sending state
  const [messageText, setMessageText] = useReactState('');
  const [isSending, setIsSending] = useReactState(false);
  const [sendError, setSendError] = useReactState<string | null>(null);

  // Date separator tracking (using ref to avoid re-renders)
  const currentDateRef = useRef<string>('');

  const messagesBottomRef = useRef<HTMLDivElement | null>(null);
  const scrollMessagesToBottom = () => {
    try {
      messagesBottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    } catch {}
  };

  // Check permissions
  const hasMensajesPermission = auth.user?.role?.permissions?.includes('Mensajes') ?? false;
  const hasEmailPermission = auth.user?.role?.permissions?.includes('Email') ?? false;

  // Available channels based on permissions - memoized to prevent infinite loops
  const availableChannels = useMemo(() => {
    const channels = [] as Array<{ value: 'sms' | 'whatsapp' | 'email'; label: string }>;
    if (hasMensajesPermission) {
      channels.push({ value: 'sms', label: 'SMS' });
      channels.push({ value: 'whatsapp', label: 'WhatsApp' });
    }
    if (hasEmailPermission) {
      channels.push({ value: 'email', label: 'Email' });
    }
    return channels;
  }, [hasMensajesPermission, hasEmailPermission]);

  // Compute stable tab value for MUI Tabs
  const defaultChannel = availableChannels[0]?.value;
  const tabValue = activeChannel && availableChannels.some(c => c.value === activeChannel)
    ? activeChannel
    : defaultChannel;

  // Set default channel if available or reset if current channel is no longer available
  useEffect(() => {
    if (!activeChannel && defaultChannel) {
      setActiveChannel(defaultChannel);
    } else if (activeChannel && !availableChannels.some(c => c.value === activeChannel)) {
      // If current activeChannel is no longer available (due to permission changes), switch to default
      setActiveChannel(defaultChannel);
    }
  }, [activeChannel, defaultChannel, availableChannels, setActiveChannel]);

  // SignalR integration for real-time updates
  useEffect(() => {
    const connection = signalRStore.connection;
    if (!connection) {
      console.log('SignalR connection not available');
      return;
    }

    if (connection.state !== 'Connected') {
      console.log('SignalR connection not in Connected state:', connection.state);
      return;
    }

    // Join client group when Communication tab is active
    const joinGroup = async () => {
      try {
        console.log(`Attempting to join client group: ${clientId}`);
        await connection.invoke('JoinClientGroup', clientId);
        console.log(`Successfully joined client group: ${clientId}`);
      } catch (error) {
        console.error('Error joining client group:', error);
        console.error('Connection state:', connection.state);
      }
    };

    // Leave client group when Communication tab is inactive
    const leaveGroup = async () => {
      try {
        await connection.invoke('LeaveClientGroup', clientId);
        console.log(`Left client group: ${clientId}`);
      } catch (error) {
        console.error('Error leaving client group:', error);
      }
    };

    joinGroup();

    // Event handlers
    const handleMessageCreatedEvent = async (delta: any) => {
      console.log('Message created via SignalR:', delta);
      handleMessageCreated(delta);

      // If the created message belongs to the currently open thread, refresh page 1 and auto-scroll
      try {
        if (selectedThread && delta?.threadId === selectedThread.id) {
          const messagesResponse = await getMessages(selectedThread.id, 1, messagesLimit);
          if (messagesResponse) {
            setMessages(messagesResponse.register, messagesResponse.total, 1);
            setTimeout(scrollMessagesToBottom, 0);
          }
        }
      } catch (err) {
        console.error('Failed to refresh messages for selected thread on MessageCreated:', err);
      }
    };

    const handleMessageStatusUpdatedEvent = (delta: any) => {
      console.log('Message status updated via SignalR:', delta);
      handleMessageStatusUpdated(delta);
    };

    // Register event handlers
    connection.on('MessageCreated', handleMessageCreatedEvent);
    connection.on('MessageStatusUpdated', handleMessageStatusUpdatedEvent);

    // Cleanup
    return () => {
      connection.off('MessageCreated', handleMessageCreatedEvent);
      connection.off('MessageStatusUpdated', handleMessageStatusUpdatedEvent);
      leaveGroup();
    };
  }, [clientId, signalRStore.connection, handleMessageCreated, handleMessageStatusUpdated, selectedThread?.id, getMessages, messagesLimit, setMessages]);

  // Clear selected thread and messages when switching tabs
  useEffect(() => {
    if (tabValue) {
      setSelectedThread(null);
      setMessages([], 0, 1);
      setMessageText('');
      setSendError(null);
      currentDateRef.current = ''; // Reset date separator
    }
  }, [tabValue, setSelectedThread, setMessages, setMessageText, setSendError]);

  // Force tab indicator recalculation when available channels change
  const [tabKey, setTabKey] = useReactState(0);
  useEffect(() => {
    setTabKey(prev => prev + 1);
  }, [availableChannels]);

  // Load threads when component mounts or clientId/channel changes
  useEffect(() => {
    if (!clientId || !tabValue) return;

    let cancelled = false;

    const loadThreads = async () => {
      setLoading(true);
      try {
        const response = await getThreads(clientId, tabValue, threadsPage, threadsLimit);
        if (!cancelled && response) {
          setThreads(response.register, response.total, threadsPage);
        }
      } catch (err) {
        if (!cancelled) {
          setError('Failed to load communication threads');
          console.error('Error loading threads:', err);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadThreads();

    return () => {
      cancelled = true;
    };
  }, [clientId, tabValue, threadsPage, threadsLimit]);

  // Handle thread selection
  const handleThreadSelect = async (thread: any) => {
    setSelectedThread(thread);
    currentDateRef.current = ''; // Reset date separator for new conversation

    try {
      // Load first page of messages
      const messagesResponse = await getMessages(thread.id, 1, messagesLimit);
      if (messagesResponse) {
        setMessages(messagesResponse.register, messagesResponse.total, 1);
        setTimeout(scrollMessagesToBottom, 0);
      }

      // Mark thread as read if it has unread messages
      if (thread.unreadCount > 0) {
        await markRead(thread.id);
        markThreadAsRead(thread.id);
      }
    } catch (err) {
      console.error('Error selecting thread:', err);
      setError('Failed to load conversation');
    }
  };

  // Handle pagination - memoized to prevent recreation on every render
  const handleThreadsPageChange = useCallback(async (newPage: number) => {
    if (!clientId || !tabValue) return;
    
    setLoading(true);
    try {
      const response = await getThreads(clientId, tabValue, newPage, threadsLimit);
      if (response) {
        setThreads(response.register, response.total, newPage);
      }
    } catch (err) {
      setError('Failed to load communication threads');
      console.error('Error loading threads page:', err);
    } finally {
      setLoading(false);
    }
  }, [clientId, tabValue, threadsLimit, getThreads, setThreads, setLoading, setError]);

  // Handle message sending
  const handleSendMessage = async () => {
    if (!selectedThread || !messageText.trim() || !tabValue) return;

    setIsSending(true);
    setSendError(null);

    try {
      let response;
      
      if (tabValue === 'sms') {
        // SMS sending - determine provider from fromIdentity or use default
        const model = {
          from: selectedThread.fromIdentity, // Server phone number
          to: client?.primaryPhone || '', // Client phone number
          message: messageText,
          clientId: clientId
        };
        
        // Route by origin of the server phone (default to Telnyx if not found)
        let url = '/api/Telnyx/Send';
        try {
          const phoneNumbers = await db.phoneNumbers.toArray();
          const matched = phoneNumbers.find(p => `+${p.dial}${p.phone}` === selectedThread.fromIdentity);
          if (matched?.origen === 'Twilio') {
            url = '/api/Twilio/SMS/Send';
          }
        } catch {}
        const fetchResponse = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${auth.token || ''}`
          },
          body: JSON.stringify(model)
        });
        
        if (!fetchResponse.ok) {
          throw new Error('Failed to send SMS');
        }
        response = await fetchResponse.json();
        
      } else if (tabValue === 'whatsapp') {
        // WhatsApp sending
        const model = {
          from: selectedThread.fromIdentity, // Server phone number
          to: client?.primaryPhone || '', // Client phone number
          body: messageText,
          clientId: clientId
        };
        
        response = await sendWhatsappMessage.execute({
          method: 'POST',
          url: '/api/Twilio/Whatsapp/Send',
          data: model
        });
        
      } else if (tabValue === 'email') {
        // Email sending
        const model = {
          to: client?.primaryEmail || '',
          subject: 'Re: Conversation',
          body: messageText,
          clientId: clientId
        };

        const fetchResponse = await Fetch({
          url: '/api/Email/Send',
          method: 'POST',
          body: JSON.stringify(model)
        });

        if (!fetchResponse.ok) {
          throw new Error('Failed to send email');
        }
        // No payload expected from backend Ok(); mark as success to refresh messages
        response = {} as any;
      }

      // Clear message input on success
      setMessageText('');
      
      // Reload messages to show the new sent message
      if (response) {
        const messagesResponse = await getMessages(selectedThread.id, 1, messagesLimit);
        if (messagesResponse) {
          setMessages(messagesResponse.register, messagesResponse.total, 1);
          setTimeout(scrollMessagesToBottom, 0);
        }
      }
      
    } catch (err: any) {
      console.error('Error sending message:', err);
      setSendError(err.message || 'Failed to send message');
    } finally {
      setIsSending(false);
    }
  };

  // Date separator component
  const DateSeparator = ({ date }: { date: string }) => (
    <SoftBox display="flex" justifyContent="center" alignItems="center" my={2}>
      <SoftTypography variant="caption" sx={{ 
        backgroundColor: 'background.paper',
        px: 2,
        py: 1,
        borderRadius: 1,
        border: '1px solid',
        borderColor: 'divider',
        color: 'text.secondary'
      }}>
        {date}
      </SoftTypography>
    </SoftBox>
  );

  // Get formatted date from message
  const getMessageDate = (message: any) => {
    const dateValue = message.CreationOn || message.creationOn || message.creation_on || message.Date || message.date;
    if (dateValue instanceof Date) {
      return dateValue.toLocaleDateString('es-ES', { 
        weekday: 'long', 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric' 
      });
    }
    if (typeof dateValue === 'string') {
      const parsed = new Date(dateValue);
      if (!isNaN(parsed.getTime())) {
        return parsed.toLocaleDateString('es-ES', { 
          weekday: 'long', 
          day: 'numeric', 
          month: 'long', 
          year: 'numeric' 
        });
      }
    }
    return new Date().toLocaleDateString('es-ES', { 
      weekday: 'long', 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  // Render individual message with date separator
  const renderMessage = (message: any, index: number) => {
    const isOutbound = (() => {
      if (selectedThread?.channel === 'email') {
        const fromArr = message.From ?? message.from ?? [];
        const fromAddresses = Array.isArray(fromArr)
          ? fromArr.map((f: any) => f.Address ?? f.address)
          : [];
        return fromAddresses.includes(selectedThread.fromIdentity);
      }
      return message.direction === 'outbound' || message.from === selectedThread?.fromIdentity;
    })();

    // Check if we need to show a date separator (using ref to avoid re-renders)
    const messageDate = getMessageDate(message);
    const showSeparator = currentDateRef.current !== messageDate;
    
    if (showSeparator) {
      currentDateRef.current = messageDate;
    }
    
    return (
      <Fragment key={`msg-${index}`}>
        {showSeparator && <DateSeparator date={messageDate} />}
        <SoftBox 
          display="flex" 
          justifyContent={isOutbound ? 'flex-end' : 'flex-start'} 
          mb={2}
        >
          <SoftBox
            sx={{
              maxWidth: '70%',
              p: 2,
              borderRadius: 2,
              backgroundColor: '#e3f2fd', // Light blue background
              color: 'white' // White text
            }}
          >
            <SoftTypography variant="body2" sx={{ mb: 1 }}>
              {(() => {
                if (selectedThread?.channel === 'email') {
                  const html = message.HtmlBody ?? message.htmlBody;
                  const text = message.TextBody ?? message.textBody;
                  const strippedHtml = typeof html === 'string' ? html.replace(/<[^>]+>/g, '') : '';
                  return (typeof text === 'string' && text.trim()) || (strippedHtml && strippedHtml.trim()) || message.Subject || message.subject || 'No content';
                }
                return message.body || message.text || message.content || message.subject || 'No content';
              })()}
            </SoftTypography>
            
            {/* Attachments */}
            {message.attachment && message.attachment.length > 0 && (
              <SoftBox mt={1}>
                {message.attachment.map((attachment: string, attIndex: number) => (
                  <SoftBox key={attIndex} mb={1}>
                    {attachment.endsWith('.pdf') ? (
                      <iframe 
                        src={`${process.env.NEXT_PUBLIC_API_URL}/${tabValue === 'sms' ? 'Telnyx' : 'Whatsapp'}/${attachment}`}
                        width="100%" 
                        height="200"
                        style={{ border: 'none', borderRadius: '8px' }}
                      />
                    ) : attachment.endsWith('.3gpp') ? (
                      <SoftButton 
                        size="small" 
                        variant="outlined" 
                        onClick={() => window.open(`${process.env.NEXT_PUBLIC_API_URL}/api/Telnyx/GetVideoFromUrl?videoUrl=${process.env.NEXT_PUBLIC_API_URL}/${tabValue === 'sms' ? 'Telnyx' : 'Whatsapp'}/${attachment}`, '_blank')}
                      >
                        Download Video
                      </SoftButton>
                    ) : (
                      <img
                        src={`${process.env.NEXT_PUBLIC_API_URL}/${tabValue === 'sms' ? 'Telnyx' : 'Whatsapp'}/${attachment}`}
                        alt="attachment"
                        style={{
                          maxWidth: '100%',
                          height: 'auto',
                          borderRadius: '8px',
                          cursor: 'pointer'
                        }}
                      />
                    )}
                  </SoftBox>
                ))}
              </SoftBox>
            )}
            
            <SoftBox display="flex" justifyContent="flex-end" alignItems="center" mt={1}>
              <SoftTypography variant="caption" sx={{ opacity: 0.7 }}>
                {(() => {
                  try {
                    // Handle different date field names and formats - check actual MongoDB field names first
                    const dateValue = message.createdAt || message.CreationOn || message.creationOn || message.creation_on || message.date || message.Date || message.updatedOn || message.updated_on;
                    if (!dateValue) return 'Unknown time';

                    // If it's already a Date object
                    if (dateValue instanceof Date) {
                      return dateValue.toLocaleTimeString();
                    }

                    // If it's a string, try to parse it
                    if (typeof dateValue === 'string') {
                      const parsedDate = new Date(dateValue);
                      if (!isNaN(parsedDate.getTime())) {
                        return parsedDate.toLocaleTimeString();
                      }
                    }

                    // If it's a number (timestamp), convert it
                    if (typeof dateValue === 'number') {
                      const parsedDate = new Date(dateValue);
                      if (!isNaN(parsedDate.getTime())) {
                        return parsedDate.toLocaleTimeString();
                      }
                    }

                    return 'Unknown time';
                  } catch (error) {
                    console.warn('Error formatting message date:', error, message);
                    return 'Unknown time';
                  }
                })()}
              </SoftTypography>
            </SoftBox>
          </SoftBox>
        </SoftBox>
      </Fragment>
    );
  };

  if (availableChannels.length === 0) {
    return (
      <SoftBox py={3}>
        <SoftTypography variant="body2" color="text">
          You don't have permission to view communications for this client.
        </SoftTypography>
      </SoftBox>
    );
  }

  return (
    <SoftBox py={3}>
      <SoftTypography variant="h5" fontWeight="bold" mb={3}>
        Communication History
      </SoftTypography>

      {/* Channel Tabs */}
      <SoftBox mb={3}>
        <Tabs
          key={`tabs-${tabKey}-${availableChannels.map(c => c.value).join('-')}`}
          value={tabValue}
          onChange={(_, newValue) => setActiveChannel(newValue)}
          aria-label="communication channels"
          sx={{
            '& .MuiTabs-indicator': {
              display: 'none',
            },
            '& .MuiTab-root': {
              minWidth: 'auto',
              flex: 1,
              maxWidth: 'none',
              transition: 'all 0.2s ease-in-out',
              '&:hover': {
                backgroundColor: 'rgba(119, 190, 240, 0.1)',
                transform: 'translateY(-2px)',
                boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
              },
            }
          }}
        >
          {availableChannels.map((channel) => (
            <Tab key={channel.value} label={channel.label} value={channel.value} />
          ))}
        </Tabs>

        {/* Dynamic heading based on selected tab */}
        <SoftBox mt={2}>
          <SoftTypography variant="h5" fontWeight="bold" sx={{ color: '#77BEF0' }}>
            {tabValue === 'sms' && 'SMS Messages'}
            {tabValue === 'whatsapp' && 'WhatsApp Messages'}
            {tabValue === 'email' && 'Email Messages'}
          </SoftTypography>
        </SoftBox>
      </SoftBox>

      {tabValue && (
        <Grid container spacing={3}>
          {/* Left Pane - Threads */}
          <Grid item xs={12} md={4}>
            <Card>
              <SoftBox p={3}>
                <SoftTypography variant="h6" mb={2}>
                  Recent Conversations
                </SoftTypography>

                {threadsLoading && (
                  <SoftBox display="flex" justifyContent="center" py={3}>
                    <SoftTypography variant="body2">Loading...</SoftTypography>
                  </SoftBox>
                )}

                {error && (
                  <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                  </Alert>
                )}

                {!threadsLoading && threads.length === 0 && (
                  <SoftBox textAlign="center" py={4}>
                    <SoftTypography variant="body2" color="text">
                    No se encontraron conversaciones.
                    </SoftTypography>
                  </SoftBox>
                )}

                {!threadsLoading && threads.length > 0 && (
                  <>
                    <SoftBox sx={{ maxHeight: '400px', overflowY: 'auto' }}>
                      {threads.map((thread) => (
                        <Card
                          key={thread.id}
                          variant="outlined"
                          sx={{
                            mb: 1,
                            cursor: 'pointer',
                            border: selectedThread?.id === thread.id ? '2px solid #1976d2' : '1px solid #e0e0e0',
                            transition: 'border-color 0.2s ease'
                          }}
                          onClick={() => handleThreadSelect(thread)}
                        >
                          <SoftBox p={2}>
                            <SoftBox display="flex" justifyContent="space-between" alignItems="flex-start" mb={1}>
                              <SoftTypography variant="body2" fontWeight="medium" sx={{ mr: 2 }}>
                                {thread.fromIdentity}
                              </SoftTypography>
                              <SoftBox display="flex" flexDirection="column" alignItems="flex-end" gap={0.5}>
                                <SoftTypography variant="caption" color="text">
                                  {new Date(thread.lastMessageAt).toLocaleDateString()}
                                </SoftTypography>
                                <SoftBadge
                                  color={
                                    thread.lastStatus === 'delivered' ? 'success' :
                                    thread.lastStatus === 'sent' ? 'info' :
                                    thread.lastStatus === 'failed' ? 'error' : 'warning'
                                  }
                                  size="xs"
                                  badgeContent={thread.lastStatus}
                                />
                              </SoftBox>
                            </SoftBox>
                            <SoftTypography variant="body2" color="text" sx={{ mb: 1 }}>
                              {thread.lastSnippet || 'No message content'}
                            </SoftTypography>
                            <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                              <SoftTypography variant="caption" color="text">
                                {thread.channel.toUpperCase()}
                              </SoftTypography>
                              {thread.unreadCount > 0 && (
                                <SoftBadge
                                  color="info"
                                  size="sm"
                                  badgeContent={thread.unreadCount}
                                />
                              )}
                            </SoftBox>
                          </SoftBox>
                        </Card>
                      ))}
                    </SoftBox>

                    {/* Pagination */}
                    {threadsTotal > threadsLimit && (
                      <SoftBox display="flex" justifyContent="center" mt={2}>
                        <SoftBox display="flex" gap={1}>
                          <SoftButton
                            variant="outlined"
                            size="small"
                            disabled={threadsPage <= 1}
                            onClick={() => handleThreadsPageChange(threadsPage - 1)}
                          >
                            Previous
                          </SoftButton>
                          <SoftTypography variant="body2" sx={{ alignSelf: 'center', mx: 2 }}>
                            Page {threadsPage} of {Math.ceil(threadsTotal / threadsLimit)}
                          </SoftTypography>
                          <SoftButton
                            variant="outlined"
                            size="small"
                            disabled={threadsPage >= Math.ceil(threadsTotal / threadsLimit)}
                            onClick={() => handleThreadsPageChange(threadsPage + 1)}
                          >
                            Next
                          </SoftButton>
                        </SoftBox>
                      </SoftBox>
                    )}
                  </>
                )}
              </SoftBox>
            </Card>
          </Grid>

          {/* Right Pane - Conversation */}
          <Grid item xs={12} md={8}>
            <Card>
              <SoftBox p={3}>
                {selectedThread ? (
                  <>
                    <SoftBox display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                      <SoftTypography variant="h6">
                        Conversation with {selectedThread.fromIdentity}
                      </SoftTypography>
                      <SoftBadge
                        color={selectedThread.lastStatus === 'delivered' ? 'success' : 'warning'}
                        size="sm"
                        badgeContent={selectedThread.lastStatus}
                      />
                    </SoftBox>

                    {/* Messages Area */}
                    <SoftBox
                      sx={{
                        border: '1px solid',
                        borderColor: 'divider',
                        borderRadius: 2,
                        p: 2,
                        height: '400px',
                        overflowY: 'auto',
                        mb: 2
                      }}
                    >
                      {messagesLoading ? (
                        <SoftBox
                          display="flex"
                          alignItems="center"
                          justifyContent="center"
                          height="100%"
                        >
                          <SoftTypography variant="body2" color="text">
                            Loading messages...
                          </SoftTypography>
                        </SoftBox>
                      ) : messages.length === 0 ? (
                        <SoftBox
                          display="flex"
                          alignItems="center"
                          justifyContent="center"
                          height="100%"
                        >
                          <SoftTypography variant="body2" color="text">
                            {selectedThread ? 'No messages in this conversation' : 'Select a conversation to view messages'}
                          </SoftTypography>
                        </SoftBox>
                      ) : (
                        <SoftBox sx={{ height: '100%', overflowY: 'auto', p: 2 }}>
                          {messages.map((message: any, index: number) => renderMessage(message, index))}
                          <div ref={messagesBottomRef} />
                        </SoftBox>
                      )}
                    </SoftBox>

                    {/* Send Message Area */}
                    {(hasMensajesPermission && (tabValue === 'sms' || tabValue === 'whatsapp')) || 
                     (hasEmailPermission && tabValue === 'email') ? (
                      <SoftBox>
                        {sendError && (
                          <Alert severity="error" sx={{ mb: 2 }}>
                            {sendError}
                          </Alert>
                        )}
                        
                        <TextField
                          fullWidth
                          multiline
                          rows={3}
                          placeholder={`Type your ${tabValue} message...`}
                          variant="outlined"
                          value={messageText}
                          onChange={(e) => setMessageText(e.target.value)}
                          disabled={isSending}
                          sx={{
                            '& .MuiInputBase-root': {
                              width: '100%',
                              minWidth: '100%',
                            },
                            '& .MuiInputBase-input': {
                              width: '100%',
                              minWidth: '100%',
                              wordWrap: 'break-word',
                              whiteSpace: 'pre-wrap',
                            }
                          }}
                        />
                        
                        <SoftBox display="flex" justifyContent="space-between" alignItems="center" mt={2}>
                          <SoftBox display="flex" gap={1}>
                            {/* Future: Add file attachment, emoji, etc. */}
                            <SoftTypography variant="caption" color="text">
                              {tabValue === 'whatsapp' && 'WhatsApp messages may require templates after 24h'}
                              {tabValue === 'sms' && 'SMS message'}
                              {tabValue === 'email' && 'Email message'}
                            </SoftTypography>
                          </SoftBox>
                          <SoftButton 
                            variant="contained" 
                            color="primary"
                            disabled={!messageText.trim() || isSending}
                            onClick={handleSendMessage}
                            startIcon={isSending ? <CircularProgress size={16} /> : undefined}
                          >
                            {isSending ? 'Sending...' : 'Send'}
                          </SoftButton>
                        </SoftBox>
                      </SoftBox>
                    ) : (
                      <SoftBox textAlign="center" py={3}>
                        <SoftTypography variant="body2" color="text">
                          You don't have permission to send {tabValue} messages
                        </SoftTypography>
                      </SoftBox>
                    )}
                  </>
                ) : (
                  <SoftBox
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    height="500px"
                  >
                    <SoftTypography variant="body2" color="text">
                    Seleccione una conversación desde el panel izquierdo. Para iniciar una conversación, vaya a Mensajes o Email si tiene acceso.
                    </SoftTypography>
                  </SoftBox>
                )}
              </SoftBox>
            </Card>
          </Grid>
        </Grid>
      )}
    </SoftBox>
  );
};
