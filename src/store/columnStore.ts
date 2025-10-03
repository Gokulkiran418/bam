import { create } from 'zustand';
import { isValidPhoneNumber } from 'react-phone-number-input';
import { columnService, ColumnMetadata, ColumnMetadataCreateRequest, ColumnMetadataUpdateRequest, COLUMN_DATA_TYPES } from '../service/columnService';
import { useCategoryStore } from './categoryStore';

interface DefaultField {
  id: string;
  header: string;
  field: string;
}

interface ColumnStore {
  // State
  columns: ColumnMetadata[];
  isLoading: boolean;
  isCreating: boolean;
  isUpdating: boolean;
  isDeleting: boolean;
  error: string | null;

  // Actions
  fetchColumns: (entityType: string, includeInactive?: boolean) => Promise<void>;
  createColumn: (data: ColumnMetadataCreateRequest) => Promise<ColumnMetadata | null>;
  updateColumn: (data: ColumnMetadataUpdateRequest) => Promise<ColumnMetadata | null>;
  deleteColumn: (id: string, options?: { purgeValues?: boolean }) => Promise<boolean>;
  reorderColumns: (columnIds: string[]) => Promise<boolean>;

  // Validation helpers
  validateDynamicFields: (dynamicFields: Record<string, any>) => { isValid: boolean; errors: Record<string, string> };
  getColumnsForEntity: (entityType: string) => ColumnMetadata[];
  getCustomFieldsForClient: () => ColumnMetadata[];
  getCustomFieldsByCategoryForClient: () => { category: string; fields: ColumnMetadata[] }[];
  getDefaultFieldsForClient: () => DefaultField[];

  // Error handling
  clearError: () => void;
  setError: (error: string) => void;

  // Reset store
  resetStore: () => void;
  resetEntityColumns: (entityType: string) => void;
}

export const useColumnStore = create<ColumnStore>((set, get) => ({
  // Initial state
  columns: [],
  isLoading: false,
  isCreating: false,
  isUpdating: false,
  isDeleting: false,
  error: null,

  // Fetch columns for entity type
  fetchColumns: async (entityType: string, includeInactive: boolean = false) => {
    set({ isLoading: true, error: null });
    try {
      const newColumns = await columnService.getColumnMetadata(entityType, includeInactive);
      
      // Merge new columns with existing ones from other entity types
      set((state) => ({
        columns: [
          // Keep columns from other entity types
          ...state.columns.filter(col => col.entityType !== entityType),
          // Add new columns for this entity type
          ...newColumns
        ].sort((a, b) => a.displayOrder - b.displayOrder),
        isLoading: false
      }));
    } catch (error: any) {
      const status = error?.response?.status;
      const backendMessage = error?.response?.data?.message || error?.response?.data;
      const message =
        status === 401
          ? 'Unauthorized. Please sign in again.'
          : status
          ? `Failed to fetch column metadata (HTTP ${status}). ${backendMessage ?? ''}`.trim()
          : 'Failed to fetch column metadata';
      set({ error: message, isLoading: false });
    }
  },

  // Create new column
  createColumn: async (data: ColumnMetadataCreateRequest) => {
    set({ isCreating: true, error: null });
    try {
      // Validate categoryId if provided
      if (data.categoryId) {
        const categoryExists = useCategoryStore.getState().getCategoryById(data.categoryId);
        if (!categoryExists) {
          throw new Error('Selected category does not exist');
        }
      }

      const column = await columnService.createColumn(data);
      
      // Immediate UI update - add new column to state
      set((state) => ({
        columns: [
          ...state.columns.filter(c => c.entityType !== data.entityType),
          column
        ].sort((a, b) => a.displayOrder - b.displayOrder),
        isCreating: false,
      }));
      
      // Background refresh to ensure data consistency
      try {
        const refreshedColumns = await columnService.getColumnMetadata(data.entityType, false);
        set((state) => ({
          columns: [
            // Keep columns from other entity types
            ...state.columns.filter(c => c.entityType !== data.entityType),
            // Replace with fresh data for this entity type
            ...refreshedColumns
          ].sort((a, b) => a.displayOrder - b.displayOrder)
        }));
      } catch (refreshError) {
        console.warn('Failed to refresh columns after creation:', refreshError);
      }
      
      // Notify other components that columns have been updated
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('columnsUpdated', { 
          detail: { entityType: data.entityType, newColumn: column }
        }));
      }
      
      return column;
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Failed to create column',
        isCreating: false,
      });
      return null;
    }
  },

  // Update column
  updateColumn: async (data: ColumnMetadataUpdateRequest) => {
    set({ isUpdating: true, error: null });
    try {
      // Validate categoryId if provided
      if (data.categoryId) {
        const categoryExists = useCategoryStore.getState().getCategoryById(data.categoryId);
        if (!categoryExists) {
          throw new Error('Selected category does not exist');
        }
      }

      const column = await columnService.updateColumn(data);
      
      set((state) => ({
        columns: state.columns.map((c) => (c.id === column.id ? column : c))
          .sort((a, b) => a.displayOrder - b.displayOrder),
        isUpdating: false,
      }));
      
      return column;
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Failed to update column',
        isUpdating: false,
      });
      return null;
    }
  },

  // Delete column
  deleteColumn: async (id: string, options?: { purgeValues?: boolean }) => {
    set({ isDeleting: true, error: null });
    try {
      const result = await columnService.deleteColumn(id, { purgeValues: options?.purgeValues });
      
      set((state) => ({
        columns: state.columns.filter((c) => c.id !== id),
        isDeleting: false,
      }));
      
      return true;
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Failed to delete column',
        isDeleting: false,
      });
      return false;
    }
  },

  // Reorder columns
  reorderColumns: async (columnIds: string[]) => {
    set({ isLoading: true, error: null });
    try {
      await columnService.reorderColumns(columnIds);
      
      // Update display order locally
      set((state) => ({
        columns: state.columns.map((column, index) => ({
          ...column,
          displayOrder: columnIds.indexOf(column.id!) !== -1 
            ? columnIds.indexOf(column.id!) 
            : column.displayOrder,
        })).sort((a, b) => a.displayOrder - b.displayOrder),
        isLoading: false,
      }));
      
      return true;
    } catch (error: any) {
      set({
        error: error.response?.data?.message || 'Failed to reorder columns',
        isLoading: false,
      });
      return false;
    }
  },

  // Validate dynamic fields against column metadata
  validateDynamicFields: (dynamicFields: Record<string, any>) => {
    const { columns } = get();
    const errors: Record<string, string> = {};
    let isValid = true;

    columns.forEach((column) => {
      // Validate all columns regardless of isActive for consistency with UI
      const value = dynamicFields[column.columnName];
      
      // Enhanced phone validation using react-phone-number-input
      if (column.dataType === COLUMN_DATA_TYPES.PHONE) {
        if (column.isRequired && (!value || value.trim() === '')) {
          errors[column.columnName] = `${column.displayName} is required`;
          isValid = false;
        } else if (value && value.trim() !== '' && !isValidPhoneNumber(value)) {
          errors[column.columnName] = `${column.displayName} must be a valid phone number`;
          isValid = false;
        }
      } else {
        const validation = columnService.validateFieldValue(value, column);
        if (!validation.isValid) {
          errors[column.columnName] = validation.errorMessage!;
          isValid = false;
        }
      }
    });

    return { isValid, errors };
  },

  // Get columns for specific entity type
  getColumnsForEntity: (entityType: string) => {
    const { columns } = get();
    // Return all columns regardless of isActive for consistency with UI
    return columns.filter((column) => column.entityType === entityType)
      .sort((a, b) => a.displayOrder - b.displayOrder);
  },

  // Get custom fields (excluding default fields) for Client entity
  getCustomFieldsForClient: () => {
    const { columns } = get();
    const defaultFieldNames = ['firstName', 'lastName', 'primaryEmail', 'primaryPhone', 'clientStatus', 'createdAt', 'isActive'];
    
    // Return all custom fields regardless of isActive for consistency with UI
    return columns.filter((column) => 
      column.entityType === 'Client' && 
      !defaultFieldNames.includes(column.columnName)
    ).sort((a, b) => a.displayOrder - b.displayOrder);
  },

  // Group custom fields by category for Client entity
  getCustomFieldsByCategoryForClient: () => {
    const customFields = get().getCustomFieldsForClient();
    const grouped: Record<string, ColumnMetadata[]> = {};

    // Group fields by category (using categoryId or fallback to category string)
    for (const field of customFields) {
      let categoryKey = 'Others'; // Default fallback
      let categoryFound = false;

      // Try to get category name from categoryId first
      if ((field as any).categoryId) {
        try {
          const category = useCategoryStore.getState().getCategoryById((field as any).categoryId);
          if (category) {
            categoryKey = category.displayName;
            categoryFound = true;
          } else {
            console.warn(`Category with ID ${(field as any).categoryId} not found for field ${field.columnName}. Using fallback.`);
          }
        } catch (error) {
          console.warn('Failed to lookup category by ID:', (field as any).categoryId, error);
        }
      }

      // Fallback to category string if categoryId lookup fails or is not present
      if (!categoryFound && (field as any).category) {
        categoryKey = (field as any).category;
      }

      // If category is still 'Others' and field has no category info, log for admin review
      if (categoryKey === 'Others' && !(field as any).categoryId && !(field as any).category) {
        console.warn(`Field "${field.columnName}" has no category information. Consider assigning it to a category.`);
      }

      if (!grouped[categoryKey]) grouped[categoryKey] = [];
      grouped[categoryKey].push(field);
    }

    // Sort fields in each category by displayOrder
    Object.values(grouped).forEach(arr => arr.sort((a, b) => a.displayOrder - b.displayOrder));

    // Get ordered categories from category store
    const categories = useCategoryStore.getState().getCategoriesForEntity('Client');

    // Build ordered groups based on category display order
    const groups: { category: string; fields: ColumnMetadata[] }[] = [];

    // First, add groups in the order defined by categories (only if they have fields)
    categories.forEach(cat => {
      if (grouped[cat.displayName] && grouped[cat.displayName].length > 0) {
        groups.push({ category: cat.displayName, fields: grouped[cat.displayName] });
      } else {
        // Log categories that exist but have no fields (for admin awareness)
        console.info(`Category "${cat.displayName}" exists but has no active fields.`);
      }
    });

    // Then add any remaining categories not in the category store (for backward compatibility)
    Object.keys(grouped)
      .filter(cat => !groups.some(g => g.category === cat))
      .sort()
      .forEach(cat => {
        if (grouped[cat].length > 0) {
          groups.push({ category: cat, fields: grouped[cat] });
        }
      });

    return groups;
  },

  // Get default fields for Client entity (immutable)
  getDefaultFieldsForClient: () => {
    return [
      { id: 'client', header: 'Client', field: 'fullName' },
      { id: 'email', header: 'Email', field: 'primaryEmail' },
      { id: 'phone', header: 'Phone', field: 'primaryPhone' },
  
      { id: 'caseStatus', header: 'Case Status', field: 'clientStatus' },
      { id: 'created', header: 'Created', field: 'createdAt' },
      { id: 'actions', header: 'Actions', field: 'actions' }
    ];
  },

  // Error handling
  clearError: () => {
    set({ error: null });
  },

  setError: (error: string) => {
    set({ error });
  },

  // Reset store
  resetStore: () => {
    set({
      columns: [],
      isLoading: false,
      isCreating: false,
      isUpdating: false,
      isDeleting: false,
      error: null,
    });
  },

  // Reset columns for specific entity type only
  resetEntityColumns: (entityType: string) => {
    set((state) => ({
      columns: state.columns.filter(col => col.entityType !== entityType),
      error: null,
    }));
  },
}));
