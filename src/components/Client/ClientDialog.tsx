import React, { useState, useEffect, useCallback } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Grid, Chip, Divider, List, ListItem, ListItemText, ListItemIcon, IconButton, Alert, AlertTitle, Button } from '@mui/material';
import { Close as CloseIcon, AttachFile as AttachFileIcon, Delete as DeleteIcon, CloudUpload as UploadIcon, Visibility as VisibilityIcon, Info as InfoIcon } from '@mui/icons-material';
import { useDropzone } from 'react-dropzone';
import SoftBox from '../SoftBox';
import SoftButton from '../SoftButton';
import SoftInput from '../SoftInput';
import SoftTypography from '../SoftTypography';
import SoftSelect from '../SoftSelect';
import { useClientStore } from '../../store/clientStore';
import { useColumnStore } from '../../store/columnStore';
import { useCategoryStore } from '../../store/categoryStore';
import { Client, ClientCreateRequest, ClientUpdateRequest } from '../../service/clientService';
import { DynamicFieldRenderer } from './DynamicFieldRenderer';
import { FieldGroup, FormField } from './FormComponents';
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { ApiError, DuplicateResourceError, ValidationError, UploadError } from '../../service/errors';
import { toUserMessage, getUploadErrorMessage } from '../../service/errorMessages';

// Import UploadResult type from store
import type { UploadResult } from '../../store/clientStore';
// DatePicker removed to keep SoftInput visual consistency for date fields

interface ClientDialogProps {
  open: boolean;
  onClose: () => void;
  client?: Client | null;
  mode: 'create' | 'edit' | 'view';
}

type Option = { value: string; label: string };
const CLIENT_STATUSES: Option[] = [
  { value: 'Lead', label: 'Lead' },
  { value: 'Prospect', label: 'Prospect' },
  { value: 'Active', label: 'Active' },
  { value: 'Inactive', label: 'Inactive' },
];

// Document upload error alert component
const DocumentUploadErrorAlert: React.FC<{
  errors: string[];
  onClose: () => void;
  clientId?: string;
}> = ({ errors, onClose, clientId }) => (
  <Alert 
    severity="warning" 
    onClose={onClose}
    sx={{ mb: 2 }}
    icon={<InfoIcon />}
  >
    <AlertTitle>Document Upload Issues</AlertTitle>
    <SoftBox>
      <SoftTypography variant="body2" mb={1}>
        Some documents failed to upload, but your client was saved successfully.
      </SoftTypography>
      {errors.map((err, idx) => (
        <SoftTypography key={idx} variant="body2" color="error" display="block">
          • {err}
        </SoftTypography>
      ))}
      <SoftTypography variant="body2" mt={1} fontWeight="medium">
        To upload these documents later, open the client and go to the Documents section.
      </SoftTypography>
    </SoftBox>
  </Alert>
);

export const ClientDialog: React.FC<ClientDialogProps> = ({
  open,
  onClose,
  client,
  mode,
}) => {
  const { createClient, updateClient, isCreating, isUpdating, error, clearError, lastError } = useClientStore();
  const { columns, fetchColumns, validateDynamicFields, getCustomFieldsForClient, getCustomFieldsByCategoryForClient, resetEntityColumns } = useColumnStore();
  const { fetchCategories, isLoading: categoriesLoading, error: categoryError } = useCategoryStore();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    primaryEmail: '',
    primaryPhone: '',
    clientStatus: 'Lead',
    tags: [] as string[],
    dynamicFields: {} as Record<string, any>,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [uploadErrors, setUploadErrors] = useState<string[]>([]);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [newTag, setNewTag] = useState('');
  const [showUploadErrorAlert, setShowUploadErrorAlert] = useState(false);
  const [documentUploadResults, setDocumentUploadResults] = useState<UploadResult[]>([]);
  const [failedUploads, setFailedUploads] = useState<File[]>([]);

  // Load dynamic columns and categories when dialog opens
  useEffect(() => {
    if (open) {
      // Only reset Client columns, keep other entity columns intact
      resetEntityColumns('Client');
      fetchColumns('Client', false); // Get active columns only
      fetchCategories('Client'); // Fetch categories for Client entity
      clearError();
    }
  }, [open, fetchColumns, fetchCategories, clearError, resetEntityColumns]);

  // Listen for column updates and refresh if needed
  useEffect(() => {
    const handleColumnsUpdated = (event: CustomEvent) => {
      const { entityType } = event.detail;
      if (entityType === 'Client' && open) {
        // Refresh columns when they are updated
        fetchColumns('Client', false);
      }
    };

    window.addEventListener('columnsUpdated', handleColumnsUpdated as EventListener);
    
    return () => {
      window.removeEventListener('columnsUpdated', handleColumnsUpdated as EventListener);
    };
  }, [open, fetchColumns]);

  // Populate form when editing
  useEffect(() => {
    if (client && mode !== 'create') {
      setFormData({
        firstName: client.firstName,
        lastName: client.lastName,
        primaryEmail: client.primaryEmail,
        primaryPhone: client.primaryPhone,
        clientStatus: client.clientStatus,
        tags: client.tags || [],
        dynamicFields: client.dynamicFields || {},
      });
    } else {
      // Reset form for create mode
      setFormData({
        firstName: '',
        lastName: '',
        primaryEmail: '',
        primaryPhone: '',
        clientStatus: 'Lead',
        tags: [],
        dynamicFields: {},
      });
    }
    setErrors({});
    setUploadErrors([]);
    setShowUploadErrorAlert(false);
    setDocumentUploadResults([]);
    setFailedUploads([]);
  }, [client, mode, open]);

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: '',
      }));
    }
  };
  const [filesToUpload, setFilesToUpload] = useState<File[]>([]);
  const { uploadDocuments } = useClientStore(); 
  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFilesToUpload(prev => [...prev, ...acceptedFiles]);
}, []);

const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
  onDrop, 
  multiple: true,
  disabled: mode === 'view',
  accept: {
    'application/pdf': ['.pdf'],
    'image/jpeg': ['.jpg', '.jpeg'],
    'image/png': ['.png'],
    'text/plain': ['.txt']
  }
});

const handleRemoveFile = (fileToRemove: File) => {
    setFilesToUpload(prev => prev.filter(file => file !== fileToRemove));
};

const handleUploadNewFiles = async () => {
  if (filesToUpload.length === 0 || !client?.id) return;
  setUploadErrors([]);
  setShowUploadErrorAlert(false);
  
  try {
    const { success, results } = await uploadDocuments(client.id, filesToUpload, (p) => setUploadProgress(p));
    setDocumentUploadResults(results || []);
    
    if (success) {
      // Check if there were any failed uploads
      const failed = results?.filter((r: UploadResult) => r.status !== 'saved') || [];
      if (failed.length > 0) {
        const errors = failed.map((r: UploadResult) => {
          const message = getUploadErrorMessage(r.errorCode, r.error);
          return `${r.originalFilename}: ${message}`;
        });
        setUploadErrors(errors);
        setShowUploadErrorAlert(true);
        
        // Keep failed files for retry
        const failedFiles = filesToUpload.filter(file => 
          failed.some((f: UploadResult) => f.originalFilename === file.name)
        );
        setFailedUploads(failedFiles);
      } else {
        setFilesToUpload([]);
        setFailedUploads([]);
      }
      
      // Refresh selected client to reflect new documents immediately
      await useClientStore.getState().fetchClientById(client.id);
    } else {
          // Generic error
    setUploadErrors(["Upload failed. Please check file size and type (PDF, JPG, PNG, TXT), then try again."]);
      setShowUploadErrorAlert(true);
      setFailedUploads([...filesToUpload]);
    }
  } catch (error) {
    console.error('Upload error:', error);
    if (error instanceof UploadError) {
              const errors = error.results?.filter((r: UploadResult) => r.status !== 'saved').map((r: UploadResult) => {
          const message = getUploadErrorMessage(r.errorCode, r.error);
          return `${r.originalFilename}: ${message}`;
        }) || ["An unexpected error occurred during upload. Please try again."];
      setUploadErrors(errors);
      
              // Keep failed files for retry
        const failedFiles = filesToUpload.filter(file => 
          error.results?.some((r: UploadResult) => r.status !== 'saved' && r.originalFilename === file.name)
        );
      setFailedUploads(failedFiles);
    } else {
      setUploadErrors(["An unexpected error occurred during upload. Please try again."]);
      setFailedUploads([...filesToUpload]);
    }
    setShowUploadErrorAlert(true);
  } finally {
    setUploadProgress(null);
  }
};

const handleRetryFailedUploads = async () => {
  if (failedUploads.length === 0 || !client?.id) return;
  
  setUploadErrors([]);
  setShowUploadErrorAlert(false);
  setUploadProgress(0);
  
  try {
    const { success, results } = await uploadDocuments(client.id, failedUploads, (p) => setUploadProgress(p));
    setDocumentUploadResults(results || []);
    
    if (success) {
      const stillFailed = results?.filter((r: UploadResult) => r.status !== 'saved') || [];
      if (stillFailed.length > 0) {
        const errors = stillFailed.map((r: UploadResult) => {
          const message = getUploadErrorMessage(r.errorCode, r.error);
          return `${r.originalFilename}: ${message}`;
        });
        setUploadErrors(errors);
        setShowUploadErrorAlert(true);
        
        // Update failed files list
        const newFailedFiles = failedUploads.filter(file => 
          stillFailed.some((f: UploadResult) => f.originalFilename === file.name)
        );
        setFailedUploads(newFailedFiles);
      } else {
        // All retries succeeded
        setFailedUploads([]);
        setFilesToUpload([]);
      }
      
      // Refresh client data
      await useClientStore.getState().fetchClientById(client.id);
    } else {
      setUploadErrors(["Retry failed. Please try again or upload files individually."]);
      setShowUploadErrorAlert(true);
    }
  } catch (error) {
    console.error('Retry upload error:', error);
    setUploadErrors(["Retry failed. Please try again or upload files individually."]);
    setShowUploadErrorAlert(true);
  } finally {
    setUploadProgress(null);
  }
};
  const handleDynamicFieldChange = (columnName: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      dynamicFields: {
        ...prev.dynamicFields,
        [columnName]: value,
      },
    }));

    // Clear dynamic field error
    if (errors[columnName]) {
      setErrors(prev => ({
        ...prev,
        [columnName]: '',
      }));
    }
  };

  const handleAddTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()],
      }));
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
  setFormData(prev => ({
    ...prev,
    tags: prev.tags.filter(tag => tag !== tagToRemove),
  }));
};

const handleCloseUploadErrorAlert = () => {
  setShowUploadErrorAlert(false);
  setUploadErrors([]);
};

const handleViewDocument = (doc: any) => {
  if (!client?.id || !doc.id) return;
  
  try {
    // Open document in new tab using the service endpoint
    const downloadUrl = `/api/Clients/Download/${client.id}?documentId=${doc.id}`;
    window.open(downloadUrl, '_blank');
  } catch (error) {
    console.error('Error opening document:', error);
  }
};

const handleDeleteDocument = async (documentId: string) => {
  if (!client?.id) return;
  
  try {
    const success = await useClientStore.getState().deleteDocument(client.id, documentId);
    if (success) {
      // Refresh client data to reflect deleted document
      await useClientStore.getState().fetchClientById(client.id);
    }
  } catch (error) {
    console.error('Error deleting document:', error);
  }
};

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    // Required field validation
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.primaryEmail.trim()) newErrors.primaryEmail = 'Primary email is required';
    if (!formData.primaryPhone || !isValidPhoneNumber(formData.primaryPhone)) newErrors.primaryPhone = 'Enter a valid phone number for Mexico, Peru, or USA';

    // Case date: allow any date (no max restriction)

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.primaryEmail && !emailRegex.test(formData.primaryEmail)) {
      newErrors.primaryEmail = 'Invalid email format';
    }


    // Validate dynamic fields
    const dynamicValidation = validateDynamicFields(formData.dynamicFields);
    if (!dynamicValidation.isValid) {
      Object.assign(newErrors, dynamicValidation.errors);
    }

    setErrors(newErrors);
    
    // Auto-scroll to first error field
    if (Object.keys(newErrors).length > 0) {
      setTimeout(() => {
        const firstErrorField = Object.keys(newErrors)[0];
        const errorElement = document.querySelector(`[name="${firstErrorField}"], [data-field="${firstErrorField}"]`);
        if (errorElement) {
          errorElement.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
          });
        }
      }, 100);
    }
    
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      if (mode === 'create') {
        const createData: ClientCreateRequest = {
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          primaryEmail: formData.primaryEmail.trim(),
          primaryPhone: formData.primaryPhone.trim(),
          clientStatus: formData.clientStatus,
          tags: formData.tags,
          dynamicFields: formData.dynamicFields,
        };

        const result = await createClient(createData);
        if (result) {
          // Upload any selected documents after client creation
          if (filesToUpload.length > 0) {
            try {
              const { success, results } = await uploadDocuments(result.id!, filesToUpload, (p) => setUploadProgress(p));
              setDocumentUploadResults(results || []);
              
              // Check for upload errors
              const failedUploads = results?.filter((r: UploadResult) => r.status !== 'saved') || [];
              if (failedUploads.length > 0) {
                const errors = failedUploads.map((r: UploadResult) => {
                  const message = getUploadErrorMessage(r.errorCode, r.error);
                  return `${r.originalFilename}: ${message}`;
                });
                setUploadErrors(errors);
                setShowUploadErrorAlert(true);
                // Don't close dialog if there are upload errors - let user see the alert
                return;
              }
              
              setFilesToUpload([]);
            } catch (error) {
              console.error('Document upload error:', error);
              if (error instanceof UploadError) {
                const errors = error.results?.filter((r: UploadResult) => r.status !== 'saved').map((r: UploadResult) => {
                  const message = getUploadErrorMessage(r.errorCode, r.error);
                  return `${r.originalFilename}: ${message}`;
                }) || ["Failed to upload documents. You can upload them later from the client's document section."];
                setUploadErrors(errors);
              } else {
                setUploadErrors(["Failed to upload documents. You can upload them later from the client's document section."]);
              }
              setShowUploadErrorAlert(true);
              return;
            } finally {
              setUploadProgress(null);
            }
          }
          handleDialogClose();
        }
      } else if (mode === 'edit' && client) {
        const updateData: ClientUpdateRequest = {
          id: client.id!,
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          primaryEmail: formData.primaryEmail.trim(),
          primaryPhone: formData.primaryPhone.trim(),
          clientStatus: formData.clientStatus,
          tags: formData.tags,
          dynamicFields: formData.dynamicFields,
        };

        const result = await updateClient(updateData);
        if (result) {
          // Upload any new files after client update
          if (filesToUpload.length > 0) {
            try {
              const { success, results } = await uploadDocuments(result.id!, filesToUpload, (p) => setUploadProgress(p));
              setDocumentUploadResults(results || []);
              
              if (success) {
                // Check for upload errors
                const failedUploads = results?.filter((r: UploadResult) => r.status !== 'saved') || [];
                if (failedUploads.length > 0) {
                  const errors = failedUploads.map((r: UploadResult) => {
                    const message = getUploadErrorMessage(r.errorCode, r.error);
                    return `${r.originalFilename}: ${message}`;
                  });
                  setUploadErrors(errors);
                  setShowUploadErrorAlert(true);
                  // Don't close dialog if there are upload errors - let user see the alert
                  return;
                }
                
                setFilesToUpload([]);
                await useClientStore.getState().fetchClientById(result.id!);
              } else {
                setUploadErrors(["Failed to upload documents. You can upload them later from the client's document section."]);
                setShowUploadErrorAlert(true);
                return;
              }
            } catch (error) {
              console.error('Document upload error:', error);
              if (error instanceof UploadError) {
                const errors = error.results?.filter((r: UploadResult) => r.status !== 'saved').map((r: UploadResult) => {
                  const message = getUploadErrorMessage(r.errorCode, r.error);
                  return `${r.originalFilename}: ${message}`;
                }) || ["Failed to upload documents. You can upload them later from the client's document section."];
                setUploadErrors(errors);
              } else {
                setUploadErrors(["Failed to upload documents. You can upload them later from the client's document section."]);
              }
              setShowUploadErrorAlert(true);
              return;
            } finally {
              setUploadProgress(null);
            }
          }
          handleDialogClose();
        }
      }
    } catch (error) {
      console.error('Error saving client:', error);
    }
  };

  const isReadOnly = mode === 'view';
  const isLoading = isCreating || isUpdating;

  const handleDialogClose = () => {
    // Clear upload-related state when closing
    setFilesToUpload([]);
    setUploadErrors([]);
    setShowUploadErrorAlert(false);
    setDocumentUploadResults([]);
    setUploadProgress(null);
    setFailedUploads([]);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleDialogClose}
      maxWidth="md"
      fullWidth
      scroll="paper"
      PaperProps={{
        sx: {
          borderRadius: 2,
          display: 'flex',
          flexDirection: 'column',
          height: 'auto',
          maxHeight: '95vh',
          overflow: 'hidden',
        },
      }}
    >
      <DialogTitle>
        <SoftBox display="flex" justifyContent="space-between" alignItems="center">
          <SoftTypography variant="h5" fontWeight="bold">
            {mode === 'create' ? 'Create New Client' : mode === 'edit' ? 'Edit Client' : 'View Client'}
          </SoftTypography>
          <IconButton onClick={handleDialogClose} size="small">
            <CloseIcon />
          </IconButton>
        </SoftBox>
      </DialogTitle>

      <DialogContent>
        {/* Error Alert */}
        {error && (
          <Alert 
            severity="error" 
            onClose={clearError}
            sx={{ mb: 2 }}
          >
            {error}
          </Alert>
        )}

        {/* Field-specific errors for duplicate email */}
        {lastError instanceof DuplicateResourceError && lastError.code === 'DUPLICATE_CLIENT_EMAIL' && (
          <Alert severity="warning" sx={{ mb: 2 }}>
            A client with this email already exists. Open the existing record or use a different email.
          </Alert>
        )}

        {/* Document Upload Error Alert */}
        {showUploadErrorAlert && (
          <DocumentUploadErrorAlert
            errors={uploadErrors}
            onClose={handleCloseUploadErrorAlert}
            clientId={client?.id}
          />
        )}
        
        <SoftBox component="form" role="form">
          <Grid container spacing={3}>
            {/* Basic Information */}
            <Grid item xs={12}>
              <SoftTypography variant="h6" fontWeight="medium" mb={2}>
              Información del cliente
              </SoftTypography>
            </Grid>

            <Grid item xs={12} md={6}>
              <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                <SoftTypography component="label" variant="caption" fontWeight="bold">
                  First Name
                </SoftTypography>
              </SoftBox>
              <SoftInput
                type="text"
                placeholder="First Name"
                value={formData.firstName}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('firstName', e.target.value)}
                error={!!errors.firstName}
                disabled={isReadOnly}
                required
                name="firstName"
              />
              {errors.firstName && (
                <SoftTypography variant="caption" color="error">
                  {errors.firstName}
                </SoftTypography>
              )}
            </Grid>

            <Grid item xs={12} md={6}>
              <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                <SoftTypography component="label" variant="caption" fontWeight="bold">
                  Last Name
                </SoftTypography>
              </SoftBox>
              <SoftInput
                type="text"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('lastName', e.target.value)}
                error={!!errors.lastName}
                disabled={isReadOnly}
                required
                name="lastName"
              />
              {errors.lastName && (
                <SoftTypography variant="caption" color="error">
                  {errors.lastName}
                </SoftTypography>
              )}
            </Grid>

            <Grid item xs={12} md={6}>
              <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                <SoftTypography component="label" variant="caption" fontWeight="bold">
                  Primary Email
                </SoftTypography>
              </SoftBox>
              <SoftInput
                type="email"
                placeholder="Primary Email"
                value={formData.primaryEmail}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('primaryEmail', e.target.value)}
                error={!!errors.primaryEmail}
                disabled={isReadOnly}
                required
                name="primaryEmail"
              />
              {errors.primaryEmail && (
                <SoftTypography variant="caption" color="error">
                  {errors.primaryEmail}
                </SoftTypography>
              )}
            </Grid>

            <Grid item xs={12} md={6}>
              <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                <SoftTypography component="label" variant="caption" fontWeight="bold">
                  Primary Phone
                </SoftTypography>
              </SoftBox>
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
                  '& .PhoneInputCountrySelect': {
                    border: 'none',
                    outline: 'none',
                    background: 'transparent',
                  },
                  '& .PhoneInputCountryIcon': {
                    border: 'none',
                  },
                  '& .PhoneInputCountrySelectArrow': {
                    border: 'none',
                  },
                }}
                data-field="primaryPhone"
              >
                <PhoneInput
                  defaultCountry="US"
                  value={formData.primaryPhone || ''}
                  onChange={(value) => handleInputChange('primaryPhone', value || '')}
                  disabled={isReadOnly}
                  international
                  countryCallingCodeEditable
                  limitMaxLength
                  placeholder="Enter phone number"
                  countries={["MX", "PE", "US"]}
                />
              </SoftBox>
              {errors.primaryPhone && (
                <SoftTypography variant="caption" color="error">
                  {errors.primaryPhone}
                </SoftTypography>
              )}
            </Grid>





            <Grid item xs={12} md={6}>
              <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                <SoftTypography component="label" variant="caption" fontWeight="bold">
                  Client Status
                </SoftTypography>
              </SoftBox>
              <SoftSelect
                placeholder="Select status"
                value={CLIENT_STATUSES.find((o) => o.value === formData.clientStatus) || null}
                options={CLIENT_STATUSES}
                isClearable={false}
                onChange={(opt: Option | null) => handleInputChange('clientStatus', opt?.value || '')}
                isDisabled={isReadOnly}
              />
            </Grid>

            {/* Custom Fields */}
            {getCustomFieldsForClient().length > 0 && (
              <>
                {categoriesLoading ? (
                  <Grid item xs={12}>
                    <SoftBox textAlign="center" py={2}>
                      <SoftTypography variant="body2" color="secondary">
                        Loading categories...
                      </SoftTypography>
                    </SoftBox>
                  </Grid>
                ) : categoryError ? (
                  <Grid item xs={12}>
                    <Alert severity="warning" sx={{ mb: 2 }}>
                      <SoftTypography variant="body2">
                        Warning: Unable to load field categories. Fields will be displayed without grouping.
                      </SoftTypography>
                    </Alert>
                  </Grid>
                ) : (
                  getCustomFieldsByCategoryForClient().map(({ category, fields }) => (
                    <React.Fragment key={category}>
                      <Grid item xs={12}>
                        <Divider sx={{ my: 2 }} />
                        <SoftTypography variant="h6" fontWeight="medium" mb={2}>
                          {category}
                        </SoftTypography>
                      </Grid>
                      {fields.map((column) => (
                        <Grid item xs={12} md={6} key={column.id}>
                          <DynamicFieldRenderer
                            column={column}
                            value={formData.dynamicFields[column.columnName]}
                            onChange={(value) => handleDynamicFieldChange(column.columnName, value)}
                            error={errors[column.columnName]}
                            disabled={isReadOnly}
                          />
                        </Grid>
                      ))}
                    </React.Fragment>
                  ))
                )}
              </>
            )}

            {/* Tags Section */}
            <Grid item xs={12}>
              <Divider sx={{ my: 2 }} />
              <SoftTypography variant="h6" fontWeight="medium" mb={2}>
                Tags
              </SoftTypography>
              
              {!isReadOnly && (
                <SoftBox display="flex" gap={1} mb={2}>
                  <SoftInput
                    type="text"
                    placeholder="Add tag"
                    value={newTag}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewTag(e.target.value)}
                    onKeyPress={(e: React.KeyboardEvent<HTMLInputElement>) => e.key === 'Enter' && handleAddTag()}
                  />
                  <SoftButton 
                    variant="contained" 
                    color="primary" 
                    onClick={handleAddTag}
                    disabled={!newTag.trim()}
                  >
                    Add
                  </SoftButton>
                </SoftBox>
              )}
              <SoftBox display="flex" flexWrap="wrap" gap={1}>
                {formData.tags.map((tag, index) => (
                  <Chip
                    key={index}
                    label={tag}
                    onDelete={isReadOnly ? undefined : () => handleRemoveTag(tag)}
                    size="small"
                  />
                ))}
              </SoftBox>
            </Grid>

            {/* Documents Section */}
            <Grid item xs={12}>
              <Divider sx={{ my: 2 }} />
              <SoftTypography variant="h6" fontWeight="medium" mb={2}>
                Documents
              </SoftTypography>

              {/* Display existing documents */}
              {client?.documents && client.documents.length > 0 && (
                <List dense>
                  {client.documents.map((doc) => (
                    <ListItem 
                      key={doc.id}
                      secondaryAction={
                        <SoftBox display="flex" gap={1}>
                          <IconButton
                            edge="end"
                            aria-label="view"
                            onClick={() => handleViewDocument(doc)}
                            size="small"
                            color="primary"
                          >
                            <VisibilityIcon />
                          </IconButton>
                          {!isReadOnly && (
                            <IconButton
                              edge="end"
                              aria-label="delete"
                              onClick={() => handleDeleteDocument(doc.id!)}
                              size="small"
                              color="error"
                            >
                              <DeleteIcon />
                            </IconButton>
                          )}
                        </SoftBox>
                      }
                    >
                      <ListItemIcon>
                        <AttachFileIcon />
                      </ListItemIcon>
                      <ListItemText
                        primary={doc.filename}
                        secondary={`${(doc.fileSize / 1024).toFixed(1)} KB`}
                      />
                    </ListItem>
                  ))}
                </List>
              )}

              {!isReadOnly && (
                <SoftBox
                  {...getRootProps()}
                  sx={{
                    border: '2px dashed',
                    borderColor: isDragActive ? 'primary.main' : 'grey.300',
                    borderRadius: 2,
                    p: 3,
                    textAlign: 'center',
                    cursor: 'pointer',
                    bgcolor: isDragActive
                      ? (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
                          ? 'rgba(255,255,255,0.06)'
                          : 'rgba(0,0,0,0.04)')
                      : 'transparent',
                    mt: 2,
                  }}
                >
                  <input {...getInputProps()} />
                  <UploadIcon sx={{ fontSize: 40, color: 'text.secondary', mb: 1 }} />
                  <SoftTypography variant="body2" color="secondary" mb={1}>
                    Drag & drop files here, or click to select files
                  </SoftTypography>
                  <SoftTypography variant="caption" color="secondary">
                    Supported formats: PDF, JPG, PNG, TXT (Max 10MB per file)
                  </SoftTypography>
                </SoftBox>
              )}

              {/* List of new files to be uploaded */}
              {!isReadOnly && filesToUpload.length > 0 && (
                <List dense sx={{ mt: 2 }}>
                  {filesToUpload.map((file, index) => (
                    <ListItem
                      key={index}
                      secondaryAction={
                        <IconButton edge="end" aria-label="delete" onClick={() => handleRemoveFile(file)}>
                          <DeleteIcon />
                        </IconButton>
                      }
                    >
                      <ListItemIcon>
                        <AttachFileIcon color="primary" />
                      </ListItemIcon>
                      <ListItemText primary={file.name} secondary={`${(file.size / 1024).toFixed(1)} KB`} />
                    </ListItem>
                  ))}
                </List>
              )}

              {!isReadOnly && uploadProgress !== null && (
                <SoftTypography variant="caption" color="secondary" display="block" sx={{ mt: 1 }}>
                  Uploading... {uploadProgress}%
                </SoftTypography>
              )}

              {!isReadOnly && uploadErrors.length > 0 && (
                <SoftBox mt={1}>
                  {uploadErrors.map((err, idx) => (
                    <SoftTypography key={idx} variant="caption" color="error" display="block">
                      {err}
                    </SoftTypography>
                  ))}
                </SoftBox>
              )}
            </Grid>
          </Grid>
        </SoftBox>
      </DialogContent>

      <DialogActions
        sx={{
          p: 2,
          position: 'fixed',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'calc(100% - 32px)',
          maxWidth: 'md',
          bgcolor: 'transparent',
          borderBottom: 1,  // Changed from borderTop
          borderColor: 'divider',
          zIndex: 1300,
          boxShadow: 3,
        }}
      >
        <SoftButton variant="outlined" color="secondary" onClick={handleDialogClose}>
          {isReadOnly ? 'Close' : 'Cancel'}
        </SoftButton>
        {!isReadOnly && (
          <SoftButton
            variant="contained"
            color="primary"
            onClick={handleSubmit}
            disabled={isLoading}
          >
            {isLoading ? 'Saving...' : mode === 'create' ? 'Create Client' : 'Update Client'}
          </SoftButton>
        )}
      </DialogActions>
    </Dialog>
  );
};
