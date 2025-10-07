import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Checkbox,
  FormControlLabel,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
  Tooltip,
  Alert,
} from '@mui/material';
import {
  Close as CloseIcon,
  Add as AddIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material';
import SoftButton from '@/components/SoftButton';
import SoftBox from '@/components/SoftBox';
import SoftTypography from '@/components/SoftTypography';
import SoftSelect from '@/components/SoftSelect';
import { useColumnPreferenceStore } from '@/store/columnPreferenceStore';
import { ColumnConfig, StaticFieldOption, DynamicFieldOption } from '@/service/columnPreferenceService';

interface ColumnCustomizerDialogProps {
  open: boolean;
  onClose: () => void;
  entityType: string;
}

export const ColumnCustomizerDialog: React.FC<ColumnCustomizerDialogProps> = ({
  open,
  onClose,
  entityType,
}) => {
  const {
    preferences,
    availableFields,
    isLoading,
    isSaving,
    error,
    savePreferences,
    resetToDefaults,
    updateLocalConfiguration,
    clearError,
  } = useColumnPreferenceStore();

  const [localConfig, setLocalConfig] = useState<ColumnConfig[]>([]);

  // Initialize local config when dialog opens
  useEffect(() => {
    if (open && preferences.length > 0) {
      setLocalConfig([...preferences]);
      clearError(); // Clear any previous errors
    }
  }, [open, preferences, clearError]);

  const handleSave = async () => {
    // Validate that all columns have a field selected
    const invalidColumns = localConfig.filter(col => !col.fieldKey);
    if (invalidColumns.length > 0) {
      alert(`Please select a field for all columns before saving. ${invalidColumns.length} column(s) need field selection.`);
      return;
    }

    const success = await savePreferences(entityType, localConfig);
    if (success) {
      onClose();
    }
  };

  const handleReset = async () => {
    if (window.confirm('Are you sure you want to reset to default columns? This cannot be undone.')) {
      await resetToDefaults(entityType);
      onClose();
    }
  };

  const handleCancel = () => {
    setLocalConfig([...preferences]); // Reset to original
    onClose();
  };

  const handleToggleVisibility = (columnId: string) => {
    const updatedConfig = localConfig.map((col) =>
      col.id === columnId ? { ...col, isVisible: !col.isVisible } : col
    );
    setLocalConfig(updatedConfig);
  };

  const handleFieldChange = (columnId: string, newFieldKey: string, newFieldType: 'static' | 'dynamic') => {
    const field = getAllAvailableFields().find((f) => f.fieldKey === newFieldKey);
    if (!field) return;

    const updatedConfig = localConfig.map((col) =>
      col.id === columnId
        ? {
            ...col,
            fieldKey: newFieldKey,
            fieldType: newFieldType,
            displayName: field.displayName,
          }
        : col
    );
    setLocalConfig(updatedConfig);
  };

  const handleAddColumn = () => {
    const newColumn: ColumnConfig = {
      id: `col-${Date.now()}`,
      fieldType: 'static',
      fieldKey: '',
      displayName: 'Select a field',
      isVisible: true,
      order: localConfig.length,
    };
    setLocalConfig([...localConfig, newColumn]);
  };

  const handleRemoveColumn = (columnId: string) => {
    const updatedConfig = localConfig.filter((col) => col.id !== columnId);
    // Reorder
    const reordered = updatedConfig.map((col, index) => ({ ...col, order: index }));
    setLocalConfig(reordered);
  };


  const getAllAvailableFields = (): Array<StaticFieldOption | DynamicFieldOption> => {
    if (!availableFields) return [];
    return [...availableFields.staticFields, ...availableFields.dynamicFields];
  };

  const isFixedColumn = (fieldKey: string): boolean => {
    return fieldKey === 'client'; // Only Client is fixed, Actions is now customizable
  };


  // Convert available fields to SoftSelect options format
  const getFieldOptions = () => {
    const options = [];

    // Add placeholder option
    options.push({
      value: '',
      label: 'Select a field...',
      isDisabled: true
    });

    // Collect all fields (static + dynamic) and sort alphabetically
    const allFields: Array<{ value: string; label: string }> = [];

    // Add static fields
    if (availableFields?.staticFields) {
      availableFields.staticFields
        .filter(f => !f.isFixed)
        .forEach(field => {
          allFields.push({
            value: `static:${field.fieldKey}`,
            label: field.displayName
          });
        });
    }

    // Add dynamic fields
    availableFields?.dynamicFields?.forEach(field => {
      allFields.push({
        value: `dynamic:${field.fieldKey}`,
        label: field.displayName
      });
    });

    // Sort alphabetically by display name and add to options
    allFields
      .sort((a, b) => a.label.localeCompare(b.label))
      .forEach(field => options.push(field));

    return options;
  };

  // Get selected option for SoftSelect
  const getSelectedOption = (column: ColumnConfig) => {
    const options = getFieldOptions();
    const value = column.fieldKey ? `${column.fieldType}:${column.fieldKey}` : '';
    return options.find(option => option.value === value) || null;
  };

  return (
    <Dialog
      open={open}
      onClose={handleCancel}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          height: '90vh'
        }
      }}
    >
      <DialogTitle>
        <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={1}>
          <SoftTypography variant="h5" sx={{ flex: 1, minWidth: 0 }}>
            Customize Table Columns
          </SoftTypography>
          <Box display="flex" alignItems="center" gap={1} flexWrap="wrap">
            <SoftButton
              variant="outlined"
              color="secondary"
              size="small"
              onClick={handleReset}
              disabled={isSaving}
              sx={{ fontSize: '0.75rem', px: 1.5, py: 0.5 }}
            >
              Reset
            </SoftButton>
            <SoftButton
              variant="outlined"
              color="dark"
              size="small"
              onClick={handleCancel}
              disabled={isSaving}
              sx={{ fontSize: '0.75rem', px: 1.5, py: 0.5 }}
            >
              Cancel
            </SoftButton>
            <SoftButton
              variant="gradient"
              color="info"
              size="small"
              onClick={handleSave}
              disabled={isSaving}
              sx={{ fontSize: '0.75rem', px: 1.5, py: 0.5 }}
            >
              {isSaving ? 'Saving...' : 'Save'}
            </SoftButton>
            <IconButton onClick={handleCancel} size="small" sx={{ ml: 0.5 }}>
              <CloseIcon />
            </IconButton>
          </Box>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <SoftBox mb={2}>
          <SoftTypography variant="body2" color="text">
            Customize which columns should appear in the table. Toggle visibility, change columns and reorder the columns.
          </SoftTypography>
        </SoftBox>

        {/* Loading state */}
        {isLoading && (
          <SoftBox mb={2}>
            <SoftTypography variant="body2" color="info">
              Loading available fields...
            </SoftTypography>
          </SoftBox>
        )}

        {/* Error display */}
        {error && (
          <SoftBox mb={2}>
            <Alert severity="error" onClose={clearError}>
              {error}
            </Alert>
          </SoftBox>
        )}

        <List>
          {localConfig
            .filter(column => !isFixedColumn(column.fieldKey))
            .map((column) => (
              <ListItem
                  key={column.id}
                  sx={{
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 1,
                    mb: 1,
                    bgcolor: 'background.paper',
                  }}
                >

                <Box display="flex" alignItems="center" gap={2} flex={1}>
                  {/* Visibility Toggle */}
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={column.isVisible}
                        onChange={() => handleToggleVisibility(column.id)}
                      />
                    }
                    label=""
                    sx={{ m: 0 }}
                  />

                  {/* Field Selector */}
                  <SoftSelect
                    placeholder="Select a field..."
                    value={getSelectedOption(column)}
                    options={getFieldOptions()}
                    onChange={(option: any) => {
                      if (option && option.value && option.value.includes(':')) {
                        const [fieldType, fieldKey] = option.value.split(':');
                        handleFieldChange(column.id, fieldKey, fieldType as 'static' | 'dynamic');
                      } else if (option && option.value === '') {
                        // Handle placeholder selection
                        handleFieldChange(column.id, '', 'static');
                      }
                    }}
                    menuPosition="absolute"
                    menuPlacement="auto"
                    menuShouldBlockScroll={false}
                    styles={{
                      control: (provided: any) => ({
                        ...provided,
                        minWidth: '250px',
                        fontSize: '0.875rem',
                      }),
                      menu: (provided: any) => ({
                        ...provided,
                        zIndex: 9999,
                      }),
                    }}
                  />

                  {/* Remove Button */}
                  <Tooltip title="Remove column">
                    <IconButton
                      size="small"
                      onClick={() => handleRemoveColumn(column.id)}
                      color="error"
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Box>
              </ListItem>
            ))}
        </List>

        {/* Add Column Button */}
        <SoftBox mt={2}>
          <SoftButton
            variant="outlined"
            color="info"
            startIcon={<AddIcon />}
            onClick={handleAddColumn}
            disabled={isLoading}
          >
            Add Column
          </SoftButton>
        </SoftBox>
      </DialogContent>
    </Dialog>
  );
};
