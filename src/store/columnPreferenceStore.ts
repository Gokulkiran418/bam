import { create } from 'zustand';
import {
  columnPreferenceService,
  ColumnConfig,
  UserColumnPreferenceView,
  AvailableFieldsView,
} from '../service/columnPreferenceService';
import { toast } from 'sonner';

interface ColumnPreferenceStore {
  // State
  preferences: ColumnConfig[];
  availableFields: AvailableFieldsView | null;
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  isCustomized: boolean;

  // Actions
  fetchPreferences: (entityType: string) => Promise<void>;
  fetchAvailableFields: (entityType: string) => Promise<void>;
  savePreferences: (entityType: string, config: ColumnConfig[]) => Promise<boolean>;
  resetToDefaults: (entityType: string) => Promise<void>;
  updateLocalConfiguration: (config: ColumnConfig[]) => void;
  toggleColumnVisibility: (columnId: string) => void;
  reorderColumns: (fromIndex: number, toIndex: number) => void;
  clearError: () => void;
}

export const useColumnPreferenceStore = create<ColumnPreferenceStore>((set, get) => ({
  // Initial state
  preferences: [],
  availableFields: null,
  isLoading: false,
  isSaving: false,
  error: null,
  isCustomized: false,

  // Fetch user's column preferences
  fetchPreferences: async (entityType: string) => {
    set({ isLoading: true, error: null });
    try {
      const result = await columnPreferenceService.getUserPreferences(entityType);
      set({
        preferences: result.columnConfiguration,
        isCustomized: !result.isDefault,
        isLoading: false,
      });
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to load column preferences';
      set({ error: errorMessage, isLoading: false });
      console.error('Error fetching column preferences:', error);
    }
  },

  // Fetch available fields for column picker
  fetchAvailableFields: async (entityType: string) => {
    set({ isLoading: true, error: null });
    try {
      const result = await columnPreferenceService.getAvailableFields(entityType);
      set({
        availableFields: result,
        isLoading: false,
      });
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to load available fields';
      set({ error: errorMessage, isLoading: false });
      console.error('Error fetching available fields:', error);
    }
  },

  // Save preferences to backend
  savePreferences: async (entityType: string, config: ColumnConfig[]) => {
    set({ isSaving: true, error: null });
    try {
      const result = await columnPreferenceService.savePreferences(entityType, config);
      set({
        preferences: result.columnConfiguration,
        isCustomized: !result.isDefault,
        isSaving: false,
      });
      toast.success('Column preferences saved successfully');
      return true;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to save column preferences';
      set({ error: errorMessage, isSaving: false });
      toast.error(errorMessage);
      console.error('Error saving column preferences:', error);
      return false;
    }
  },

  // Reset to default configuration
  resetToDefaults: async (entityType: string) => {
    set({ isSaving: true, error: null });
    try {
      await columnPreferenceService.resetToDefaults(entityType);
      // Re-fetch preferences to get the defaults
      await get().fetchPreferences(entityType);
      set({ isSaving: false });
      toast.success('Column preferences reset to defaults');
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to reset column preferences';
      set({ error: errorMessage, isSaving: false });
      toast.error(errorMessage);
      console.error('Error resetting column preferences:', error);
    }
  },

  // Update local configuration (optimistic update)
  updateLocalConfiguration: (config: ColumnConfig[]) => {
    set({ preferences: config });
  },

  // Toggle visibility of a column
  toggleColumnVisibility: (columnId: string) => {
    const { preferences } = get();
    const updatedPreferences = preferences.map((col) =>
      col.id === columnId ? { ...col, isVisible: !col.isVisible } : col
    );
    set({ preferences: updatedPreferences });
  },

  // Reorder columns
  reorderColumns: (fromIndex: number, toIndex: number) => {
    const { preferences } = get();
    const updatedPreferences = [...preferences];
    const [movedColumn] = updatedPreferences.splice(fromIndex, 1);
    updatedPreferences.splice(toIndex, 0, movedColumn);

    // Update order values
    const reorderedWithNewOrder = updatedPreferences.map((col, index) => ({
      ...col,
      order: index,
    }));

    set({ preferences: reorderedWithNewOrder });
  },

  // Clear error
  clearError: () => {
    set({ error: null });
  },
}));
