'use client';

import React, { useEffect, useState, useCallback } from 'react';
import {
  Card,
  Grid,
  Modal,
  Grow,
  Switch,
  FormControlLabel,
  Chip,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Menu,
  MenuItem,
  Box,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  MoreVert as MoreVertIcon,
} from '@mui/icons-material';
import SoftBox from '@/components/SoftBox';
import SoftButton from '@/components/SoftButton';
import SoftTypography from '@/components/SoftTypography';
import SoftInput from '@/components/SoftInput';
import SoftSelect from '@/components/SoftSelect';
import SoftAlert from '@/components/SoftAlert';
import Link from 'next/link';
import { useColumnStore } from '@/store/columnStore';
import { useCategoryStore } from '@/store/categoryStore';
import { ColumnMetadata, ColumnMetadataCreateRequest, ColumnMetadataUpdateRequest, COLUMN_DATA_TYPES } from '@/service/columnService';
import HeadCell from '@/components/reactTable/HeadCell';
import FieldCreationHelper from '@/components/HelperModal/ColumnHelper';

interface ColumnDialogProps {
  open: boolean;
  onClose: () => void;
  column?: ColumnMetadata | null;
  mode: 'create' | 'edit';
}
const COLUMN_WIDTHS = {
  label: 200,
  category: 150,
  type: 120,
  required: 120,
  status: 120,
  actions: 120,
};

type Option = { value: string; label: string };

// Categories will be loaded dynamically from the store

const DATA_TYPES: Option[] = [
  { value: COLUMN_DATA_TYPES.STRING, label: 'Text' },
  { value: COLUMN_DATA_TYPES.NUMBER, label: 'Number' },
  { value: COLUMN_DATA_TYPES.DATE, label: 'Date' },
  { value: COLUMN_DATA_TYPES.BOOLEAN, label: 'Yes/No' },
  { value: COLUMN_DATA_TYPES.SELECT, label: 'Select List' },
  { value: COLUMN_DATA_TYPES.PHONE, label: 'Phone Number' },
];

const ColumnDialog: React.FC<ColumnDialogProps> = ({ open, onClose, column, mode }) => {
  const { createColumn, updateColumn, isCreating, isUpdating } = useColumnStore();
  const { getCategoriesForEntity } = useCategoryStore();

  const [formData, setFormData] = useState({
    columnName: '',
    displayName: '',
    dataType: '' as string, // empty to show placeholder until selection
    isRequired: false,
    validationRules: {
      minLength: undefined as number | undefined,
      maxLength: undefined as number | undefined,
      selectOptions: [] as string[],
      minValue: undefined as number | undefined,
      maxValue: undefined as number | undefined,
    },
    displayOrder: 0,
    categoryId: '' as string, // empty to show placeholder until selection
  });

  const [newOption, setNewOption] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (column && mode === 'edit') {
      setFormData({
        columnName: column.columnName,
        displayName: column.displayName,
        dataType: column.dataType as any,
        isRequired: column.isRequired,
        validationRules: {
          minLength: column.validationRules.minLength,
          maxLength: column.validationRules.maxLength,
          selectOptions: column.validationRules.selectOptions || [],
          minValue: column.validationRules.minValue,
          maxValue: column.validationRules.maxValue,
        },
        displayOrder: column.displayOrder,
        categoryId: (column as any).categoryId || '',
      });
    } else {
      // Reset for create mode
      setFormData({
        columnName: '',
        displayName: '',
        dataType: '',
        isRequired: false,
        validationRules: {
          minLength: undefined,
          maxLength: undefined,
          selectOptions: [],
          minValue: undefined,
          maxValue: undefined,
        },
        displayOrder: 0,
        categoryId: '',
      });
    }
    setErrors({});
  }, [column, mode, open]);

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => {
      const updated = { ...prev, [field]: value };
      
      // Automatically set appropriate validation rules based on data type
      if (field === 'dataType') {
        switch (value) {
          case COLUMN_DATA_TYPES.STRING:
            updated.validationRules = {
              minLength: 1,
              maxLength: 255,
              selectOptions: [],
              minValue: undefined,
              maxValue: undefined,
            };
            break;
          case COLUMN_DATA_TYPES.NUMBER:
            updated.validationRules = {
              minLength: undefined,
              maxLength: undefined,
              selectOptions: [],
              minValue: 0,
              maxValue: undefined,
            };
            break;
          case COLUMN_DATA_TYPES.PHONE:
            updated.validationRules = {
              minLength: undefined,
              maxLength: undefined,
              selectOptions: [],
              minValue: undefined,
              maxValue: undefined,
            };
            break;
          case COLUMN_DATA_TYPES.DATE:
          case COLUMN_DATA_TYPES.BOOLEAN:
            updated.validationRules = {
              minLength: undefined,
              maxLength: undefined,
              selectOptions: [],
              minValue: undefined,
              maxValue: undefined,
            };
            break;
          case COLUMN_DATA_TYPES.SELECT:
            updated.validationRules = {
              minLength: undefined,
              maxLength: undefined,
              selectOptions: [],
              minValue: undefined,
              maxValue: undefined,
            };
            break;
          default:
            break;
        }
      }
      
      return updated;
    });

    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleValidationRuleChange = (rule: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      validationRules: {
        ...prev.validationRules,
        [rule]: value,
      },
    }));
  };

  const handleAddSelectOption = () => {
    if (newOption.trim() && !formData.validationRules.selectOptions.includes(newOption.trim())) {
      handleValidationRuleChange('selectOptions', [
        ...formData.validationRules.selectOptions,
        newOption.trim()
      ]);
      setNewOption('');
    }
  };

  const handleRemoveSelectOption = (optionToRemove: string) => {
    handleValidationRuleChange('selectOptions', 
      formData.validationRules.selectOptions.filter(option => option !== optionToRemove)
    );
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.displayName.trim()) {
      newErrors.displayName = 'Display name is required';
    }

    if (mode === 'create' && !formData.columnName.trim()) {
      newErrors.columnName = 'Field name is required';
    }

    if (mode === 'create') {
      // Validate column name format (lowercase, no spaces, alphanumeric + underscore)
      const columnNameRegex = /^[a-z][a-z0-9_]*$/;
      if (formData.columnName && !columnNameRegex.test(formData.columnName)) {
        newErrors.columnName = 'Field name must start with a letter and contain only lowercase letters, numbers, and underscores';
      }
    }

    if ((formData.dataType as typeof COLUMN_DATA_TYPES[keyof typeof COLUMN_DATA_TYPES]) === COLUMN_DATA_TYPES.SELECT && formData.validationRules.selectOptions.length === 0) {
      newErrors.selectOptions = 'Select options are required for select type fields';
    }

    if (!formData.categoryId) {
      newErrors.categoryId = 'Category is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    // Additional validation for category requirement
    const categories = getCategoriesForEntity('Client');
    if (categories.length === 0) {
      setErrors(prev => ({
        ...prev,
        categoryId: 'Please create a category first before creating fields.'
      }));
      return;
    }

    if (!formData.categoryId) {
      setErrors(prev => ({
        ...prev,
        categoryId: 'Category is required. Please select a category.'
      }));
      return;
    }

    try {
      if (mode === 'create') {
        const createData: ColumnMetadataCreateRequest = {
          entityType: 'Client',
          columnName: formData.columnName.toLowerCase().trim(),
          displayName: formData.displayName.trim(),
          dataType: formData.dataType as string,
          isRequired: formData.isRequired,
          validationRules: formData.validationRules,
          displayOrder: formData.displayOrder,
          categoryId: formData.categoryId,
        };

        await createColumn(createData);
        // Show success message
        if (typeof window !== 'undefined') {
          const event = new CustomEvent('showColumnSuccess', { 
            detail: { message: `Field "${formData.displayName}" created successfully.` }
          });
          window.dispatchEvent(event);
        }
      } else if (mode === 'edit' && column) {
        const updateData: ColumnMetadataUpdateRequest = {
          id: column.id!,
          displayName: formData.displayName.trim(),
          isRequired: formData.isRequired,
          validationRules: formData.validationRules,
          displayOrder: formData.displayOrder,
          isActive: column.isActive,
          categoryId: formData.categoryId,
        };

        await updateColumn(updateData);
        // Show success message
        if (typeof window !== 'undefined') {
          const event = new CustomEvent('showColumnSuccess', { 
            detail: { message: `Field "${formData.displayName}" updated successfully.` }
          });
          window.dispatchEvent(event);
        }
      }

      onClose();
    } catch (error) {
      console.error('Error saving column:', error);
    }
  };

  const renderValidationRules = () => {
    switch (formData.dataType as typeof COLUMN_DATA_TYPES[keyof typeof COLUMN_DATA_TYPES]) {
      case COLUMN_DATA_TYPES.STRING:
        return (
          <>
            <Grid item xs={12} md={6}>
              <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                <SoftTypography component="label" variant="caption" fontWeight="bold">
                  Minimum Length
                </SoftTypography>
              </SoftBox>
              <SoftInput
                type="number"
                placeholder="Minimum Length"
                value={formData.validationRules.minLength || ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleValidationRuleChange('minLength', 
                  e.target.value ? parseInt(e.target.value) : undefined
                )}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                <SoftTypography component="label" variant="caption" fontWeight="bold">
                  Maximum Length
                </SoftTypography>
              </SoftBox>
              <SoftInput
                type="number"
                placeholder="Maximum Length"
                value={formData.validationRules.maxLength || ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleValidationRuleChange('maxLength', 
                  e.target.value ? parseInt(e.target.value) : undefined
                )}
              />
            </Grid>

          </>
        );

      case COLUMN_DATA_TYPES.NUMBER:
        return (
          <>
            <Grid item xs={12} md={6}>
              <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                <SoftTypography component="label" variant="caption" fontWeight="bold">
                  Minimum Value
                </SoftTypography>
              </SoftBox>
              <SoftInput
                type="number"
                placeholder="Minimum Value"
                value={formData.validationRules.minValue || ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleValidationRuleChange('minValue', 
                  e.target.value ? parseFloat(e.target.value) : undefined
                )}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                <SoftTypography component="label" variant="caption" fontWeight="bold">
                  Maximum Value
                </SoftTypography>
              </SoftBox>
              <SoftInput
                type="number"
                placeholder="Maximum Value"
                value={formData.validationRules.maxValue || ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleValidationRuleChange('maxValue', 
                  e.target.value ? parseFloat(e.target.value) : undefined
                )}
              />
            </Grid>
          </>
        );

      case COLUMN_DATA_TYPES.SELECT:
        return (
          <Grid item xs={12}>
            <SoftTypography variant="body2" fontWeight="medium" mb={1}>
              Select Options
            </SoftTypography>
            <SoftBox display="flex" gap={1} mb={2}>
              <SoftInput
                placeholder="Add Option"
                value={newOption}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewOption(e.target.value)}
                onKeyPress={(e: React.KeyboardEvent<HTMLInputElement>) => e.key === 'Enter' && handleAddSelectOption()}
                error={!!errors.selectOptions}
              />
              <SoftButton 
                variant="contained" 
                color="primary" 
                onClick={handleAddSelectOption}
                disabled={!newOption.trim()}
              >
                Add
              </SoftButton>
            </SoftBox>
            {errors.selectOptions && (
              <SoftTypography variant="caption" color="error" sx={{ mb: 1, display: 'block' }}>
                {errors.selectOptions}
              </SoftTypography>
            )}
            <SoftBox display="flex" flexWrap="wrap" gap={1}>
              {formData.validationRules.selectOptions.map((option, index) => (
                <Chip
                  key={index}
                  label={option}
                  onDelete={() => handleRemoveSelectOption(option)}
                  size="small"
                />
              ))}
            </SoftBox>
          </Grid>
        );

      case COLUMN_DATA_TYPES.PHONE:
        return (
          <Grid item xs={12}>
            <SoftTypography variant="body2" fontWeight="medium" mb={1}>
              Phone Field Configuration
            </SoftTypography>
            <SoftTypography variant="caption" color="secondary" display="block" mb={2}>
              Phone fields automatically handle phone validation and formatting for Mexico (+52), Peru (+51), and USA (+1).
            </SoftTypography>
            <SoftAlert color="info" dismissible={false}>
              <SoftTypography variant="caption">
                <strong>Note:</strong> Only phone numbers from the supported countries will be accepted. Users cannot select other countries.
              </SoftTypography>
            </SoftAlert>
          </Grid>
        );

      case COLUMN_DATA_TYPES.DATE:
        return (
          <Grid item xs={12}>
            <SoftTypography variant="body2" fontWeight="medium" mb={1}>
              Date Field Configuration
            </SoftTypography>
            <SoftTypography variant="caption" color="secondary">
              Date fields automatically handle date validation and formatting. No additional validation rules are needed.
            </SoftTypography>
          </Grid>
        );

      default:
        return null;
    }
  };

  return (
    <Modal 
      open={open} 
      onClose={onClose} 
      closeAfterTransition
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1300,
      }}
    >
      <Grow in={open}>
        <SoftBox
          sx={{
            width: { xs: '95vw', sm: '90vw', md: 800 },
            maxHeight: '90vh',
            bgcolor: 'background.paper',
            boxShadow: 24,
            borderRadius: 2,
            p: 3,
            overflow: 'auto',
            outline: 'none',
          }}
        >
          <SoftBox pb={2} lineHeight={1} display="flex" justifyContent="space-between" alignItems="center">
            <SoftBox display="flex" alignItems="center" gap={1}>
              <SoftTypography variant="h4" fontWeight="bold">
                {mode === 'create' ? 'Agregar nuevo campo' : 'Editar campo'}
              </SoftTypography>
              <FieldCreationHelper inline text="help" />
            </SoftBox>
          </SoftBox>

          <SoftBox component="form" mt={1}>
            <Grid container spacing={3}>
            {mode === 'create' && (
              <Grid item xs={12} md={6}>
                <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                  <SoftTypography component="label" variant="caption" fontWeight="bold">
                    Field Name
                  </SoftTypography>
                </SoftBox>
                <SoftInput
                  placeholder="Field Name"
                  value={formData.columnName}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('columnName', e.target.value)}
                  error={!!errors.columnName}
                  required
                />
                {errors.columnName && (
                  <SoftTypography variant="caption" color="error">
                    {errors.columnName}
                  </SoftTypography>
                )}
                <SoftTypography variant="caption" color="secondary" display="block">
                  Lowercase letters, numbers, and underscores only
                </SoftTypography>
              </Grid>
            )}

            <Grid item xs={12} md={mode === 'create' ? 6 : 12}>
              <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                <SoftTypography component="label" variant="caption" fontWeight="bold">
                  Display Name
                </SoftTypography>
              </SoftBox>
              <SoftInput
                placeholder="Display Name"
                value={formData.displayName}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('displayName', e.target.value)}
                error={!!errors.displayName}
                required
              />
              {errors.displayName && (
                <SoftTypography variant="caption" color="error">
                  {errors.displayName}
                </SoftTypography>
              )}
            </Grid>

            <Grid item xs={12} md={6}>
              <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                <SoftTypography component="label" variant="caption" fontWeight="bold">
                  Category
                </SoftTypography>
              </SoftBox>
              <SoftSelect
                placeholder="Click to select category"
                value={(() => {
                  const categories = getCategoriesForEntity('Client');
                  const selectedCategory = categories.find(cat => cat.id === formData.categoryId);
                  return selectedCategory ? { value: selectedCategory.id!, label: selectedCategory.displayName } : null;
                })()}
                options={(() => {
                  const categories = getCategoriesForEntity('Client');
                  return categories.map(cat => ({ value: cat.id!, label: cat.displayName }));
                })()}
                isClearable={false}
                onChange={(opt: Option | null) => handleInputChange('categoryId', opt?.value || '')}
              />
              {errors.categoryId && (
                <SoftTypography variant="caption" color="error" sx={{ ml: 1 }}>
                  {errors.categoryId}
                </SoftTypography>
              )}
              {(() => {
                const categories = getCategoriesForEntity('Client');
                return (
                  <SoftBox sx={{ mt: 1 }}>
                    <SoftTypography variant="caption" color="secondary" sx={{ display: 'block', mb: 1 }}>
                      {categories.length === 0
                        ? 'No categories available. Go to Manage Categories to add a new category.'
                        : 'Choose a category to organize your field.'
                      }
                    </SoftTypography>
                    <SoftBox display="flex" gap={1} alignItems="center">
                      <Link href="/Admin/categories" style={{ color: '#007bff', textDecoration: 'underline', fontSize: '0.75rem' }}>
                        Manage Categories
                      </Link>
                    </SoftBox>
                  </SoftBox>
                );
              })()}
            </Grid>
            {mode === 'create' && (
              <Grid item xs={12} md={6}>
                <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                  <SoftTypography component="label" variant="caption" fontWeight="bold">
                    Data Type
                  </SoftTypography>
                </SoftBox>
                <SoftSelect
                  placeholder="Click to select data type"
                  value={DATA_TYPES.find((o) => o.value === formData.dataType) || null}
                  options={DATA_TYPES}
                  isClearable={false}
                  onChange={(opt: Option | null) => handleInputChange('dataType', opt?.value || '')}
                />
              </Grid>
            )}



            

              {renderValidationRules()}
            </Grid>
          </SoftBox>

          <SoftBox display="flex" justifyContent="space-between" alignItems="center" mt={3}>
            <FormControlLabel
              control={
                <Switch
                  checked={formData.isRequired}
                  onChange={(e) => handleInputChange('isRequired', e.target.checked)}
                />
              }
              label="Required Field"
            />
            <SoftBox display="flex" gap={1}>
              <SoftButton variant="outlined" color="secondary" onClick={onClose}>
                Cancel
              </SoftButton>
              <SoftButton
                variant="contained"
                color="primary"
                onClick={handleSubmit}
                disabled={isCreating || isUpdating}
              >
                {isCreating || isUpdating ? 'Saving...' : mode === 'create' ? 'Create Column' : 'Update Column'}
              </SoftButton>
            </SoftBox>
          </SoftBox>
        </SoftBox>
      </Grow>
    </Modal>
  );
};

export default function ColumnMetadataPage() {
  const {
    columns,
    isLoading,
    error,
    fetchColumns,
    deleteColumn,
    clearError,
  } = useColumnStore();

  const {
    fetchCategories,
    getCategoriesForEntity,
    hasCategoriesForEntity,
    createDefaultCategory,
    isCreating: isCreatingCategory
  } = useCategoryStore();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedColumn, setSelectedColumn] = useState<ColumnMetadata | null>(null);
  const [dialogMode, setDialogMode] = useState<'create' | 'edit'>('create');
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [menuColumn, setMenuColumn] = useState<ColumnMetadata | null>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [columnToDelete, setColumnToDelete] = useState<ColumnMetadata | null>(null);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    fetchColumns('Client');
    // Fetch categories using the store method directly to avoid dependency issues
    useCategoryStore.getState().fetchCategories('Client');
  }, [fetchColumns]);

  useEffect(() => {
    const handleShowSuccess = (event: CustomEvent) => {
      setSuccessMessage(event.detail.message);
      setShowSuccessMessage(true);
      // Auto-hide success message after 5 seconds
      setTimeout(() => setShowSuccessMessage(false), 5000);
    };

    window.addEventListener('showColumnSuccess', handleShowSuccess as EventListener);
    
    return () => {
      window.removeEventListener('showColumnSuccess', handleShowSuccess as EventListener);
    };
  }, []);

  const handleCreateColumn = () => {
    setSelectedColumn(null);
    setDialogMode('create');
    setIsDialogOpen(true);
  };

  const handleEditColumn = (column: ColumnMetadata) => {
    setSelectedColumn(column);
    setDialogMode('edit');
    setIsDialogOpen(true);
  };

  const handleOpenMenu = (e: React.MouseEvent<HTMLElement>, column: ColumnMetadata) => {
    setMenuAnchor(e.currentTarget);
    setMenuColumn(column);
  };

  const handleCloseMenu = () => {
    setMenuAnchor(null);
    setMenuColumn(null);
  };

  const handleDeleteColumn = async (column: ColumnMetadata) => {
    setColumnToDelete(column);
    setDeleteConfirmOpen(true);
    handleCloseMenu();
  };

  const confirmDelete = async () => {
    if (!columnToDelete) return;
    
    try {
      const ok = await useColumnStore.getState().deleteColumn(columnToDelete.id!, { purgeValues: true });
      if (ok) {
        // refresh list
        fetchColumns('Client');
        setSuccessMessage(`Field "${columnToDelete.displayName}" has been deleted successfully.`);
        setShowSuccessMessage(true);
        // Auto-hide success message after 5 seconds
        setTimeout(() => setShowSuccessMessage(false), 5000);
      }
    } catch (error) {
      console.error('Error deleting column:', error);
    } finally {
      setDeleteConfirmOpen(false);
      setColumnToDelete(null);
    }
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setSelectedColumn(null);
  };

  return (
    <SoftBox py={3}>
      <SoftBox mb={3}>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} lg={8}>
            <SoftTypography variant="h3" fontWeight="medium">
            Gestión de campos de cliente
            </SoftTypography>
            <SoftTypography variant="body2" color="text" sx={{ mt: 1 }}>
              Configura campos personalizados para la entidad Cliente. Los cambios se reflejarán inmediatamente para todos los usuarios.
            </SoftTypography>
          </Grid>
          <Grid item xs={12} lg={4}>
            <SoftBox display="flex" justifyContent="flex-end">
              <SoftButton
                variant="contained"
                color="primary"
                onClick={handleCreateColumn}
                startIcon={<AddIcon />}
                sx={{ 
                  backgroundColor: 'primary.main', 
                  color: '#fff',
                  '&:hover': { backgroundColor: 'primary.dark' }
                }}
              >
                Add Field
              </SoftButton>
            </SoftBox>
          </Grid>
        </Grid>
      </SoftBox>

      {error && (
        <Card sx={{ mb: 3, bgcolor: 'error.light' }}>
          <SoftBox p={2}>
            <SoftTypography variant="body2" color="error">
              {error}
            </SoftTypography>
            <SoftButton size="small" color="error" onClick={clearError} sx={{ mt: 1 }}>
              Dismiss
            </SoftButton>
          </SoftBox>
        </Card>
      )}

      {showSuccessMessage && (
        <SoftAlert color="success" dismissible>
          {successMessage}
        </SoftAlert>
      )}

        <Card sx={{ p: 3, mt: 2, borderRadius: 2 }}>
        <SoftBox p={3}>
          <SoftTypography variant="h6" fontWeight="medium" mb={3}>
            Configured Fields ({columns.length})
          </SoftTypography>

          {isLoading ? (
            <SoftTypography variant="body2">Loading fields...</SoftTypography>
          ) : columns.length === 0 ? (
            <SoftBox textAlign="center" py={4}>
              <SoftTypography variant="body2" color="secondary">
                No custom fields configured yet. Click "Add Field" to create your first dynamic field.
              </SoftTypography>
            </SoftBox>
          ) : (
            <TableContainer>
              <Table sx={{ minWidth: 830 }}>
                <SoftBox component="thead">
                  <TableRow>
                    <HeadCell width={COLUMN_WIDTHS.label} align="left" sorted={false}>Field Label</HeadCell>
                    <HeadCell width={COLUMN_WIDTHS.category} align="left" sorted={false}>Category</HeadCell>
                    <HeadCell width={COLUMN_WIDTHS.type} align="center" sorted={false}>Type</HeadCell>
                    <HeadCell width={COLUMN_WIDTHS.required} align="center" sorted={false}>Required</HeadCell>
                    <HeadCell width={COLUMN_WIDTHS.actions} align="center" sorted={false}>Actions</HeadCell>
                  </TableRow>
                </SoftBox>
                <TableBody>
                  {columns.map((column) => (
                    <TableRow key={column.id}>
                      <TableCell width={COLUMN_WIDTHS.label} align="left" sx={{ py: 1.5, px: 3 }}>
                        <SoftTypography variant="body2" fontWeight="medium" sx={{ whiteSpace: "nowrap" }}>
                          {column.displayName}
                        </SoftTypography>
                      </TableCell>
                      <TableCell width={COLUMN_WIDTHS.category} align="left" sx={{ py: 1.5, px: 3 }}>
                        <Chip
                          label={column.categoryName || column.category || 'Others'}
                          size="small"
                          variant="outlined"
                          sx={{ m: 0 }}
                        />
                      </TableCell>
                      <TableCell width={COLUMN_WIDTHS.type} align="center" sx={{ py: 1.5, px: 3 }}>
                        <Chip label={column.dataType} size="small" variant="outlined" sx={{ m: 0 }} />
                      </TableCell>
                      <TableCell width={COLUMN_WIDTHS.required} align="center" sx={{ py: 1.5, px: 3 }}>
                        <Chip
                          label={column.isRequired ? "Required" : "Optional"}
                          size="small"
                          color={column.isRequired ? "error" : "default"}
                          sx={{ m: 0 }}
                        />
                      </TableCell>

                      <TableCell width={COLUMN_WIDTHS.actions} align="center" sx={{ py: 1.5, px: 3 }}>
                        <SoftBox display="flex" gap={1} justifyContent="center" sx={{ m: 0, p: 0 }}>
                          <IconButton size="small" onClick={(e) => handleOpenMenu(e, column)}>
                            <MoreVertIcon fontSize="small" />
                          </IconButton>
                        </SoftBox>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </SoftBox>
      </Card>

      {/* Actions menu for a column - mirrors ClientTable */}
      <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={handleCloseMenu}>
        <MenuItem onClick={() => { if (menuColumn) handleEditColumn(menuColumn); handleCloseMenu(); }}>
          <EditIcon sx={{ mr: 1 }} fontSize="small" />
          Edit Field
        </MenuItem>
        <MenuItem onClick={() => { if (menuColumn) handleDeleteColumn(menuColumn); handleCloseMenu(); }} sx={{ color: 'error.main' }}>
          <DeleteIcon sx={{ mr: 1 }} fontSize="small" />
          Delete Field
        </MenuItem>
      </Menu>

      <ColumnDialog
        open={isDialogOpen}
        onClose={closeDialog}
        column={selectedColumn}
        mode={dialogMode}
      />

      {/* Delete Confirmation Dialog */}
      <Modal 
        open={deleteConfirmOpen} 
        onClose={() => setDeleteConfirmOpen(false)}
        closeAfterTransition
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1300,
        }}
      >
        <Grow in={deleteConfirmOpen}>
          <SoftBox
            sx={{
              width: { xs: '95vw', sm: 400 },
              bgcolor: 'background.paper',
              boxShadow: 24,
              borderRadius: 2,
              p: 3,
              outline: 'none',
            }}
          >
            <SoftBox pb={2} lineHeight={1}>
              <SoftTypography variant="h5" fontWeight="bold" color="error">
                Delete Field
              </SoftTypography>
            </SoftBox>

            <SoftBox mb={3}>
              <SoftTypography variant="body1" mb={2}>
                Are you sure you want to delete the field <strong>"{columnToDelete?.displayName}"</strong>?
              </SoftTypography>
              <SoftAlert color="warning" dismissible={false}>
                <SoftTypography variant="body2">
                  This will also purge its values from all clients. This action cannot be undone.
                </SoftTypography>
              </SoftAlert>
            </SoftBox>

            <SoftBox display="flex" justifyContent="flex-end" gap={2}>
              <SoftButton 
                variant="outlined" 
                color="secondary" 
                onClick={() => setDeleteConfirmOpen(false)}
              >
                Cancel
              </SoftButton>
              <SoftButton
                variant="contained"
                color="error"
                onClick={confirmDelete}
                startIcon={<DeleteIcon />}
              >
                Delete Field
              </SoftButton>
            </SoftBox>
          </SoftBox>
        </Grow>
      </Modal>
    </SoftBox>
  );
}