import { create } from 'zustand';
import apiClient from '@/service/apiClient';

export interface Category {
  id?: string;
  name: string;
  displayName: string;
  description?: string;
  entityType: string;
  isActive: boolean;
  displayOrder: number;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CategoryCreateRequest {
  name: string;
  displayName: string;
  description?: string;
  entityType: string;
  displayOrder?: number;
}

export interface CategoryUpdateRequest {
  id: string;
  name: string;
  displayName: string;
  description?: string;
  entityType: string;
  isActive?: boolean;
  displayOrder?: number;
}

interface CategoryStore {
  // State
  categories: Category[];
  isLoading: boolean;
  isCreating: boolean;
  isUpdating: boolean;
  isDeleting: boolean;
  error: string | null;

  // Actions
  fetchCategories: (entityType?: string) => Promise<void>;
  fetchAllCategories: () => Promise<void>;
  createCategory: (data: CategoryCreateRequest) => Promise<Category | null>;
  createDefaultCategory: (entityType: string) => Promise<Category | null>;
  updateCategory: (data: CategoryUpdateRequest) => Promise<Category | null>;
  deleteCategory: (id: string) => Promise<boolean>;
  reorderCategories: (categoryIds: string[]) => Promise<boolean>;

  // Helper methods
  getCategoriesForEntity: (entityType: string) => Category[];
  hasCategoriesForEntity: (entityType: string) => boolean;
  getCategoryById: (id: string) => Category | undefined;
  getCategoryByName: (name: string, entityType: string) => Category | undefined;

  // Error handling
  clearError: () => void;
  setError: (error: string) => void;

  // Reset store
  resetStore: () => void;
}

// API service functions
const categoryApi = {
  getAll: async (): Promise<Category[]> => {
    const response = await apiClient.get('/api/Category/All');
    return response.data;
  },

  getByEntity: async (entityType: string): Promise<Category[]> => {
    const response = await apiClient.get(`/api/Category/GetByEntity/${entityType}`);
    return response.data;
  },

  create: async (data: CategoryCreateRequest): Promise<Category> => {
    const response = await apiClient.post('/api/Category/Create', data);
    return response.data;
  },

  update: async (data: CategoryUpdateRequest): Promise<Category> => {
    const response = await apiClient.post('/api/Category/Update', data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.post(`/api/Category/Delete/${id}`);
  },

  reorder: async (categoryIds: string[]): Promise<void> => {
    await apiClient.post('/api/Category/Reorder', { categoryIds });
  },
};

export const useCategoryStore = create<CategoryStore>((set, get) => ({
  // Initial state
  categories: [],
  isLoading: false,
  isCreating: false,
  isUpdating: false,
  isDeleting: false,
  error: null,

  // Fetch all categories
  fetchAllCategories: async () => {
    set({ isLoading: true, error: null });
    try {
      const categories = await categoryApi.getAll();
      set({ categories, isLoading: false });
    } catch (error: any) {
      const message = error.message || 'Failed to fetch categories';
      set({ error: message, isLoading: false });
    }
  },

  // Fetch categories for specific entity type
  fetchCategories: async (entityType: string = 'Client') => {
    set({ isLoading: true, error: null });
    try {
      const newCategories = await categoryApi.getByEntity(entityType);

      // Merge with existing categories from other entity types
      set((state) => ({
        categories: [
          ...state.categories.filter(cat => cat.entityType !== entityType),
          ...newCategories
        ].sort((a, b) => a.displayOrder - b.displayOrder),
        isLoading: false
      }));
    } catch (error: any) {
      const message = error.message || 'Failed to fetch categories';
      set({ error: message, isLoading: false });
    }
  },

  // Create new category
  createCategory: async (data: CategoryCreateRequest) => {
    set({ isCreating: true, error: null });
    try {
      const category = await categoryApi.create(data);

      // Add to state
      set((state) => ({
        categories: [...state.categories, category].sort((a, b) => a.displayOrder - b.displayOrder),
        isCreating: false,
      }));

      return category;
    } catch (error: any) {
      let errorMessage = 'Failed to create category';

      // Handle specific error cases with user-friendly messages
      if (error.message?.includes('already exists')) {
        errorMessage = 'A category with this name already exists. Please choose a different name.';
      } else if (error.message?.includes('required')) {
        errorMessage = 'Please fill in all required fields.';
      } else if (error.message) {
        errorMessage = error.message;
      }

      set({
        error: errorMessage,
        isCreating: false,
      });
      return null;
    }
  },

  // Create default category for entity when none exist
  createDefaultCategory: async (entityType: string) => {
    set({ isCreating: true, error: null });
    try {
      const defaultCategoryData: CategoryCreateRequest = {
        name: 'general',
        displayName: 'General',
        description: 'Default category created automatically',
        entityType: entityType,
        displayOrder: 1,
      };

      const category = await categoryApi.create(defaultCategoryData);

      // Add to state
      set((state) => ({
        categories: [...state.categories, category].sort((a, b) => a.displayOrder - b.displayOrder),
        isCreating: false,
      }));

      return category;
    } catch (error: any) {
      set({
        error: error.message || 'Failed to create default category',
        isCreating: false,
      });
      return null;
    }
  },

  // Update category
  updateCategory: async (data: CategoryUpdateRequest) => {
    set({ isUpdating: true, error: null });
    try {
      const category = await categoryApi.update(data);

      // Update in state
      set((state) => ({
        categories: state.categories.map((c) => (c.id === category.id ? category : c))
          .sort((a, b) => a.displayOrder - b.displayOrder),
        isUpdating: false,
      }));

      return category;
    } catch (error: any) {
      let errorMessage = 'Failed to update category';

      // Handle specific error cases with user-friendly messages
      if (error.message?.includes('not found')) {
        errorMessage = 'Category not found. It may have been deleted by another user.';
        // Refresh the categories list to reflect current state
        get().fetchAllCategories();
      } else if (error.message?.includes('already exists') || error.message?.includes('duplicate')) {
        errorMessage = 'A category with this name already exists. Please choose a different name.';
      } else if (error.message?.includes('conflict') || error.message?.includes('modified')) {
        errorMessage = 'The category was modified by another user. Please refresh and try again.';
        // Refresh the categories list to reflect current state
        get().fetchAllCategories();
      } else if (error.message) {
        errorMessage = error.message;
      }

      set({
        error: errorMessage,
        isUpdating: false,
      });
      return null;
    }
  },

  // Delete category
  deleteCategory: async (id: string) => {
    set({ isDeleting: true, error: null });
    try {
      await categoryApi.delete(id);

      // Remove from state
      set((state) => ({
        categories: state.categories.filter((c) => c.id !== id),
        isDeleting: false,
      }));

      return true;
    } catch (error: any) {
      const status = error?.response?.status;
      const backendCode = error?.response?.data?.code;
      const backendMessage = error?.response?.data?.message || error?.response?.data;

      let errorMessage = 'Failed to delete category';

      // Backend guard: category has fields
      if (backendCode === 'CATEGORY_HAS_FIELDS' || /contains\s+fields/i.test(String(backendMessage || ''))) {
        errorMessage = 'Cannot delete category because it contains fields.';
      } else if (status === 404 || /not\s+found|does\s+not\s+exist/i.test(String(backendMessage || error?.message || ''))) {
        errorMessage = 'Category not found. It may have already been deleted.';
      } else if (backendMessage) {
        errorMessage = String(backendMessage);
      } else if (error?.message) {
        errorMessage = error.message;
      }

      set({ error: errorMessage, isDeleting: false });
      return false;
    }
  },

  // Reorder categories
  reorderCategories: async (categoryIds: string[]) => {
    set({ isLoading: true, error: null });
    try {
      await categoryApi.reorder(categoryIds);

      // Update display order locally
      set((state) => ({
        categories: state.categories.map((category) => ({
          ...category,
          displayOrder: categoryIds.indexOf(category.id!) !== -1
            ? categoryIds.indexOf(category.id!)
            : category.displayOrder,
        })).sort((a, b) => a.displayOrder - b.displayOrder),
        isLoading: false,
      }));

      return true;
    } catch (error: any) {
      set({
        error: error.message || 'Failed to reorder categories',
        isLoading: false,
      });
      return false;
    }
  },

  // Helper methods
  getCategoriesForEntity: (entityType: string) => {
    const { categories } = get();
    // Sort by displayName; do not filter by isActive anymore
    return categories
      .filter((category) => category.entityType === entityType)
      .sort((a, b) => a.displayName.localeCompare(b.displayName));
  },

  hasCategoriesForEntity: (entityType: string) => {
    const { categories } = get();
    return categories.some((category) => category.entityType === entityType);
  },

  getCategoryById: (id: string) => {
    const { categories } = get();
    return categories.find((category) => category.id === id);
  },

  getCategoryByName: (name: string, entityType: string) => {
    const { categories } = get();
    return categories.find((category) => category.name === name && category.entityType === entityType);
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
      categories: [],
      isLoading: false,
      isCreating: false,
      isUpdating: false,
      isDeleting: false,
      error: null,
    });
  },
}));
