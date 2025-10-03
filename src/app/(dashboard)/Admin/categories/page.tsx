'use client';

import React, { useEffect, useState } from 'react';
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
import { useCategoryStore, Category } from '@/store/categoryStore';
import HeadCell from '@/components/reactTable/HeadCell';
import { useRouter } from 'next/navigation';

interface CategoryDialogProps {
  open: boolean;
  onClose: () => void;
  category?: Category | null;
  mode: 'create' | 'edit';
}

const CATEGORY_WIDTHS = {
  name: 200,
  displayName: 250,
  entityType: 150,
  displayOrder: 120,
  isActive: 120,
  actions: 120,
};

type Option = { value: string; label: string };

const ENTITY_TYPES: Option[] = [
  { value: 'Client', label: 'Client' },
  { value: 'Lead', label: 'Lead' },
  { value: 'Prospectus', label: 'Prospectus' },
];

const CategoryDialog: React.FC<CategoryDialogProps> = ({ open, onClose, category, mode }) => {
  const { createCategory, updateCategory, isCreating, isUpdating } = useCategoryStore();

  const [formData, setFormData] = useState({
    name: '',
    displayName: '',
    description: '',
    entityType: 'Client',
    displayOrder: 0,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (category && mode === 'edit') {
      setFormData({
        name: category.name,
        displayName: category.displayName,
        description: category.description || '',
        entityType: category.entityType,
        displayOrder: category.displayOrder,
      });
    } else {
      // Reset for create mode
      setFormData({
        name: '',
        displayName: '',
        description: '',
        entityType: 'Client',
        displayOrder: 0,
      });
    }
    setErrors({});
  }, [category, mode, open]);

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));

    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.displayName.trim()) {
      newErrors.displayName = 'Display name is required';
    }

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    // Validate name format (lowercase, no spaces, alphanumeric + underscore)
    const nameRegex = /^[a-z][a-z0-9_]*$/;
    if (formData.name && !nameRegex.test(formData.name)) {
      newErrors.name = 'Name must start with a letter and contain only lowercase letters, numbers, and underscores';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      if (mode === 'create') {
        const createData = {
          name: formData.name.toLowerCase().trim(),
          displayName: formData.displayName.trim(),
          description: formData.description?.trim() || undefined,
          entityType: formData.entityType,
          displayOrder: formData.displayOrder,
        };

        await createCategory(createData);
        // Show success message
        if (typeof window !== 'undefined') {
          const event = new CustomEvent('showCategorySuccess', {
            detail: { message: `Category "${formData.displayName}" created successfully.` }
          });
          window.dispatchEvent(event);
        }
      } else if (mode === 'edit' && category) {
        const updateData = {
          id: category.id!,
          name: formData.name.toLowerCase().trim(),
          displayName: formData.displayName.trim(),
          description: formData.description?.trim() || undefined,
          entityType: formData.entityType,
          displayOrder: formData.displayOrder,
        };

        await updateCategory(updateData);
        // Show success message
        if (typeof window !== 'undefined') {
          const event = new CustomEvent('showCategorySuccess', {
            detail: { message: `Category "${formData.displayName}" updated successfully.` }
          });
          window.dispatchEvent(event);
        }
      }

      onClose();
    } catch (error) {
      console.error('Error saving category:', error);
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
            width: { xs: '95vw', sm: '90vw', md: 600 },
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
            <SoftTypography variant="h4" fontWeight="bold">
              {mode === 'create' ? 'Create New Category' : 'Edit Category'}
            </SoftTypography>
          </SoftBox>

          <SoftBox component="form" mt={1}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                  <SoftTypography component="label" variant="caption" fontWeight="bold">
                    Name *
                  </SoftTypography>
                </SoftBox>
                <SoftInput
                  placeholder="category_name"
                  value={formData.name}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('name', e.target.value)}
                  error={!!errors.name}
                  required
                />
                {errors.name && (
                  <SoftTypography variant="caption" color="error">
                    {errors.name}
                  </SoftTypography>
                )}
                <SoftTypography variant="caption" color="secondary" display="block">
                  Lowercase letters, numbers, and underscores only (e.g., case_details)
                </SoftTypography>
              </Grid>

              <Grid item xs={12}>
                <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                  <SoftTypography component="label" variant="caption" fontWeight="bold">
                    Display Name *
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

              <Grid item xs={12}>
                <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                  <SoftTypography component="label" variant="caption" fontWeight="bold">
                    Description
                  </SoftTypography>
                </SoftBox>
                <SoftInput
                  placeholder="Optional description"
                  value={formData.description}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('description', e.target.value)}
                  multiline
                  rows={3}
                />
              </Grid>

              {/*
              <Grid item xs={12} md={6}>
                <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                  <SoftTypography component="label" variant="caption" fontWeight="bold">
                    Roles
                  </SoftTypography>
                </SoftBox>
                <SoftSelect
                  placeholder="Select entity type"
                  value={ENTITY_TYPES.find((o) => o.value === formData.entityType) || null}
                  options={ENTITY_TYPES}
                  onChange={(opt: Option | null) => handleInputChange('entityType', opt?.value || 'Client')}
                />
              </Grid>
              */}
            </Grid>
          </SoftBox>

          <SoftBox display="flex" justifyContent="flex-end" alignItems="center" mt={3}>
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
                {isCreating || isUpdating ? 'Saving...' : mode === 'create' ? 'Create Category' : 'Update Category'}
              </SoftButton>
            </SoftBox>
          </SoftBox>
        </SoftBox>
      </Grow>
    </Modal>
  );
};

export default function CategoriesPage() {
  const router = useRouter();
  const {
    categories,
    isLoading,
    error,
    fetchAllCategories,
    deleteCategory,
    clearError,
  } = useCategoryStore();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [dialogMode, setDialogMode] = useState<'create' | 'edit'>('create');
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [menuCategory, setMenuCategory] = useState<Category | null>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(null);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    fetchAllCategories();
  }, [fetchAllCategories]);

  useEffect(() => {
    const handleShowSuccess = (event: CustomEvent) => {
      setSuccessMessage(event.detail.message);
      setShowSuccessMessage(true);
      // Auto-hide success message after 5 seconds
      setTimeout(() => setShowSuccessMessage(false), 5000);
    };

    window.addEventListener('showCategorySuccess', handleShowSuccess as EventListener);

    return () => {
      window.removeEventListener('showCategorySuccess', handleShowSuccess as EventListener);
    };
  }, []);

  const handleCreateCategory = () => {
    setSelectedCategory(null);
    setDialogMode('create');
    setIsDialogOpen(true);
  };

  const handleEditCategory = (category: Category) => {
    setSelectedCategory(category);
    setDialogMode('edit');
    setIsDialogOpen(true);
  };

  const handleOpenMenu = (e: React.MouseEvent<HTMLElement>, category: Category) => {
    setMenuAnchor(e.currentTarget);
    setMenuCategory(category);
  };

  const handleCloseMenu = () => {
    setMenuAnchor(null);
    setMenuCategory(null);
  };

  const handleDeleteCategory = async (category: Category) => {
    setCategoryToDelete(category);
    setDeleteConfirmOpen(true);
    handleCloseMenu();
  };

  const confirmDelete = async () => {
    if (!categoryToDelete) return;

    try {
      const ok = await deleteCategory(categoryToDelete.id!);
      if (ok) {
        // refresh list
        fetchAllCategories();
        setSuccessMessage(`Category "${categoryToDelete.displayName}" has been deleted successfully.`);
        setShowSuccessMessage(true);
        // Auto-hide success message after 5 seconds
        setTimeout(() => setShowSuccessMessage(false), 5000);
      } else {
        // Show error message if deletion failed - error is already set in the store
        // The error will be displayed through the existing error state
      }
    } catch (error) {
      console.error('Error deleting category:', error);
    } finally {
      setDeleteConfirmOpen(false);
      setCategoryToDelete(null);
    }
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setSelectedCategory(null);
  };

  const groupedCategories = categories.reduce((acc, category) => {
    if (!acc[category.entityType]) {
      acc[category.entityType] = [];
    }
    acc[category.entityType].push(category);
    return acc;
  }, {} as Record<string, Category[]>);

  return (
    <SoftBox py={3}>
      {/* Back to Configuring Columns Button */}
      <SoftBox mb={2}>
        <SoftButton
          variant="outlined"
          color="primary"
          onClick={() => router.push('/Admin/column-metadata')}
          sx={{ mb: 2 }}
        >
          ← Volver a Configurar Columnas
        </SoftButton>
      </SoftBox>

      <SoftBox mb={3}>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} lg={8}>
            <SoftTypography variant="h3" fontWeight="medium">
              Category Management
            </SoftTypography>
            <SoftTypography variant="body2" color="text" sx={{ mt: 1 }}>
            Cree y gestione categorías personalizadas para organizar campos. Las categorías ayudan a agrupar campos relacionados en formularios y visualizaciones.
            </SoftTypography>
          </Grid>
          <Grid item xs={12} lg={4}>
            <SoftBox display="flex" justifyContent="flex-end">
              <SoftButton
                variant="contained"
                color="primary"
                onClick={handleCreateCategory}
                startIcon={<AddIcon />}
                sx={{
                  backgroundColor: 'primary.main',
                  color: '#fff',
                  '&:hover': { backgroundColor: 'primary.dark' }
                }}
              >
                Create Category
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

      {Object.entries(groupedCategories).map(([entityType, entityCategories]) => (
        <Card sx={{ p: 3, mt: 2, borderRadius: 2 }} key={entityType}>
          <SoftBox p={3}>
            <SoftTypography variant="h6" fontWeight="medium" mb={3}>
              {entityType} Categories ({entityCategories.length})
            </SoftTypography>

            {isLoading ? (
              <SoftTypography variant="body2">Loading categories...</SoftTypography>
            ) : entityCategories.length === 0 ? (
              <SoftBox textAlign="center" py={4}>
                <SoftTypography variant="body2" color="secondary">
                  No categories configured for {entityType}. Click "Create Category" to add your first category.
                </SoftTypography>
              </SoftBox>
            ) : (
              <TableContainer>
                <Table sx={{ minWidth: 650 }}>
                  <SoftBox component="thead">
                    <TableRow>
                      <HeadCell width={CATEGORY_WIDTHS.name} align="left" sorted={false}>Name</HeadCell>
                      <HeadCell width={CATEGORY_WIDTHS.displayName} align="left" sorted={false}>Display Name</HeadCell>
                      <HeadCell width={CATEGORY_WIDTHS.entityType} align="center" sorted={false}>Entity Type</HeadCell>
                      
                      
                      <HeadCell width={CATEGORY_WIDTHS.actions} align="center" sorted={false}>Actions</HeadCell>
                    </TableRow>
                  </SoftBox>
                  <TableBody>
                    {entityCategories
                      .sort((a, b) => a.displayName.localeCompare(b.displayName))
                      .map((category) => (
                        <TableRow key={category.id}>
                          <TableCell width={CATEGORY_WIDTHS.name} align="left" sx={{ py: 1.5, px: 3 }}>
                            <SoftTypography variant="body2" fontFamily="monospace" sx={{ whiteSpace: "nowrap" }}>
                              {category.name}
                            </SoftTypography>
                          </TableCell>
                          <TableCell width={CATEGORY_WIDTHS.displayName} align="left" sx={{ py: 1.5, px: 3 }}>
                            <SoftTypography variant="body2" fontWeight="medium" sx={{ whiteSpace: "nowrap" }}>
                              {category.displayName}
                            </SoftTypography>
                            {category.description && (
                              <SoftTypography variant="caption" color="secondary">
                                {category.description}
                              </SoftTypography>
                            )}
                          </TableCell>
                          <TableCell width={CATEGORY_WIDTHS.entityType} align="center" sx={{ py: 1.5, px: 3 }}>
                            <Chip label={category.entityType} size="small" variant="outlined" sx={{ m: 0 }} />
                          </TableCell>
                          
                          <TableCell width={CATEGORY_WIDTHS.actions} align="center" sx={{ py: 1.5, px: 3 }}>
                            <SoftBox display="flex" gap={1} justifyContent="center" sx={{ m: 0, p: 0 }}>
                              <IconButton size="small" onClick={(e) => handleOpenMenu(e, category)}>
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
      ))}

      {/* Actions menu for a category */}
      <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={handleCloseMenu}>
        <MenuItem onClick={() => { if (menuCategory) handleEditCategory(menuCategory); handleCloseMenu(); }}>
          <EditIcon sx={{ mr: 1 }} fontSize="small" />
          Edit Category
        </MenuItem>
        <MenuItem onClick={() => { if (menuCategory) handleDeleteCategory(menuCategory); handleCloseMenu(); }} sx={{ color: 'error.main' }}>
          <DeleteIcon sx={{ mr: 1 }} fontSize="small" />
          Delete Category
        </MenuItem>
      </Menu>

      <CategoryDialog
        open={isDialogOpen}
        onClose={closeDialog}
        category={selectedCategory}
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
                Delete Category
              </SoftTypography>
            </SoftBox>

            <SoftBox mb={3}>
              <SoftTypography variant="body1" mb={2}>
              Está seguro de que desea eliminar la categoría <strong>"{categoryToDelete?.displayName}"</strong>?
              </SoftTypography>
              <SoftAlert color="warning" dismissible={false}>
                <SoftTypography variant="body2">
                Esta acción no eliminará los campos que utilizan esta categoría. Primero elimine los campos.﻿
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
                Delete Category
              </SoftButton>
            </SoftBox>
          </SoftBox>
        </Grow>
      </Modal>
    </SoftBox>
  );
}
