import { create } from 'zustand';
import { clientService, Client, ClientCreateRequest, ClientUpdateRequest, PaginationParams, PaginatedResponse } from '../service/clientService';
import { ApiError, DuplicateResourceError, ValidationError, UploadError } from '../service/errors';
import { toUserMessage } from '../service/errorMessages';

// Add proper typing for upload results
export interface UploadResult {
  originalFilename: string;
  documentId?: string;
  status: string;
  error?: string;
  errorCode?: string;
}

interface ClientStore {
  // State
  clients: Client[];
  selectedClient: Client | null;
  isLoading: boolean;
  isCreating: boolean;
  isUpdating: boolean;
  isDeleting: boolean;
  error: string | null;
  lastErrorCode?: string;
  lastError?: ApiError | null;
  
  // Pagination state
  pagination: {
    page: number;
    limit: number;
    totalCount: number;
    totalPages: number;
  };
  
  // Search and filter state
  searchFilters: {
    searchTerm: string;
    clientStatus: string;
    isActive: boolean | undefined;
    createdFrom: Date | undefined;
    createdTo: Date | undefined;
    tags: string[];
    companyFilter: 'my-company' | 'all';
  };

  // Actions
  fetchClients: (params?: PaginationParams) => Promise<void>;
  createClient: (data: ClientCreateRequest) => Promise<Client | null>;
  updateClient: (data: ClientUpdateRequest) => Promise<Client | null>;
  deleteClient: (id: string) => Promise<boolean>;
  setActiveStatus: (id: string, isActive: boolean) => Promise<boolean>;
  
  // Client selection
  setSelectedClient: (client: Client | null) => void;
  fetchClientById: (id: string) => Promise<void>;
  
  // Search and filtering
  updateSearchFilters: (filters: Partial<ClientStore['searchFilters']>) => void;
  resetSearchFilters: () => void;
  searchClients: () => Promise<void>;
  
  // Pagination
  setPage: (page: number) => void;
  setLimit: (limit: number) => void;
  
  // Document management
  uploadDocuments: (clientId: string, files: File[], onProgress?: (percent: number) => void) => Promise<{ success: boolean; results?: UploadResult[] }>;
  deleteDocument: (clientId: string, documentId: string) => Promise<boolean>;
  downloadDocument: (clientId: string, documentId: string) => Promise<void>;
  
  // Error handling
  clearError: () => void;
  setError: (error: string) => void;
  
  // Reset store
  resetStore: () => void;
}

const initialSearchFilters = {
  searchTerm: '',
  clientStatus: '',
  isActive: undefined,
  createdFrom: undefined,
  createdTo: undefined,
  tags: [],
  companyFilter: 'my-company' as const,
};

const initialPagination = {
  page: 1,
  limit: 10,
  totalCount: 0,
  totalPages: 0,
};

export const useClientStore = create<ClientStore>((set, get) => ({
  // Initial state
  clients: [],
  selectedClient: null,
  isLoading: false,
  isCreating: false,
  isUpdating: false,
  isDeleting: false,
  error: null,
  lastErrorCode: undefined,
  lastError: null,
  pagination: initialPagination,
  searchFilters: initialSearchFilters,

  // Fetch clients with pagination and filters
  fetchClients: async (params?: PaginationParams) => {
    set({ isLoading: true, error: null, lastError: null, lastErrorCode: undefined });
    try {
      const { searchFilters, pagination } = get();

      const requestParams: PaginationParams = {
        page: params?.page ?? pagination.page,
        limit: params?.limit ?? pagination.limit,
        search: params?.search ?? (searchFilters.searchTerm || undefined),
        clientStatus: params?.clientStatus ?? (searchFilters.clientStatus || undefined),
        isActive: params?.isActive ?? searchFilters.isActive,
        createdFrom: params?.createdFrom ?? searchFilters.createdFrom,
        createdTo: params?.createdTo ?? searchFilters.createdTo,
        companyFilter: params?.companyFilter ?? searchFilters.companyFilter,
      };

      const response = await clientService.paginate(requestParams);
      
      set({
        clients: response.data,
        pagination: {
          page: response.page,
          limit: response.limit,
          totalCount: response.totalCount,
          totalPages: response.totalPages,
        },
        isLoading: false,
      });
    } catch (error: any) {
      const apiError = error instanceof ApiError ? error : new ApiError(500, 'UNKNOWN_ERROR', error.message);
      set({
        error: toUserMessage(apiError),
        lastError: apiError,
        lastErrorCode: apiError.code,
        isLoading: false,
      });
    }
  },

  // Create new client
  createClient: async (data: ClientCreateRequest) => {
    set({ isCreating: true, error: null, lastError: null, lastErrorCode: undefined });
    try {
      const client = await clientService.create(data);
      
      // Refresh the client list
      await get().fetchClients();
      
      set({ isCreating: false });
      return client;
    } catch (error: any) {
      const apiError = error instanceof ApiError ? error : new ApiError(500, 'UNKNOWN_ERROR', error.message);
      set({
        error: toUserMessage(apiError),
        lastError: apiError,
        lastErrorCode: apiError.code,
        isCreating: false,
      });
      return null;
    }
  },

  // Update client
  updateClient: async (data: ClientUpdateRequest) => {
    set({ isUpdating: true, error: null, lastError: null, lastErrorCode: undefined });
    try {
      const client = await clientService.update(data);
      
      // Update the client in the list
      set((state) => ({
        clients: state.clients.map((c) => (c.id === client.id ? client : c)),
        selectedClient: state.selectedClient?.id === client.id ? client : state.selectedClient,
        isUpdating: false,
      }));
      
      return client;
    } catch (error: any) {
      const apiError = error instanceof ApiError ? error : new ApiError(500, 'UNKNOWN_ERROR', error.message);
      set({
        error: toUserMessage(apiError),
        lastError: apiError,
        lastErrorCode: apiError.code,
        isUpdating: false,
      });
      return null;
    }
  },

  // Delete client
  deleteClient: async (id: string) => {
    set({ isDeleting: true, error: null, lastError: null, lastErrorCode: undefined });
    try {
      await clientService.delete(id);
      
      // Remove from list and clear selection if needed
      set((state) => ({
        clients: state.clients.filter((c) => c.id !== id),
        selectedClient: state.selectedClient?.id === id ? null : state.selectedClient,
        isDeleting: false,
      }));
      
      return true;
    } catch (error: any) {
      const apiError = error instanceof ApiError ? error : new ApiError(500, 'UNKNOWN_ERROR', error.message);
      set({
        error: toUserMessage(apiError),
        lastError: apiError,
        lastErrorCode: apiError.code,
        isDeleting: false,
      });
      return false;
    }
  },

  // Set active status
  setActiveStatus: async (id: string, isActive: boolean) => {
    set({ isLoading: true, error: null, lastError: null, lastErrorCode: undefined });
    try {
      if (isActive) {
        await clientService.activate(id);
      } else {
        await clientService.disable(id);
      }
      
      // Update the client in the list
      set((state) => ({
        clients: state.clients.map((c) => (c.id === id ? { ...c, isActive } : c)),
        selectedClient: state.selectedClient?.id === id 
          ? { ...state.selectedClient, isActive } 
          : state.selectedClient,
        isLoading: false,
      }));
      
      return true;
    } catch (error: any) {
      const apiError = error instanceof ApiError ? error : new ApiError(500, 'UNKNOWN_ERROR', error.message);
      set({
        error: toUserMessage(apiError),
        lastError: apiError,
        lastErrorCode: apiError.code,
        isLoading: false,
      });
      return false;
    }
  },

  // Client selection
  setSelectedClient: (client: Client | null) => {
    set({ selectedClient: client });
  },

  fetchClientById: async (id: string) => {
    set({ isLoading: true, error: null, lastError: null, lastErrorCode: undefined });
    try {
      const { searchFilters } = get();
      const allCompanies = searchFilters.companyFilter === 'all';
      const client = await clientService.getById(id, allCompanies);
      set({ selectedClient: client, isLoading: false });
    } catch (error: any) {
      const apiError = error instanceof ApiError ? error : new ApiError(500, 'UNKNOWN_ERROR', error.message);
      set({
        error: toUserMessage(apiError),
        lastError: apiError,
        lastErrorCode: apiError.code,
        isLoading: false,
      });
    }
  },

  // Search and filtering
  updateSearchFilters: (filters: Partial<ClientStore['searchFilters']>) => {
    set((state) => ({
      searchFilters: { ...state.searchFilters, ...filters },
    }));
  },

  resetSearchFilters: () => {
    set({ searchFilters: initialSearchFilters });
  },

  searchClients: async () => {
    const { searchFilters } = get();
    await get().fetchClients({
      page: 1, // Reset to first page when searching
      search: searchFilters.searchTerm,
      clientStatus: searchFilters.clientStatus,
      isActive: searchFilters.isActive,
      createdFrom: searchFilters.createdFrom,
      createdTo: searchFilters.createdTo,
      companyFilter: searchFilters.companyFilter,
    });
  },

  // Pagination
  setPage: (page: number) => {
    set((state) => ({
      pagination: { ...state.pagination, page },
    }));
    get().fetchClients({ page });
  },

  setLimit: (limit: number) => {
    set((state) => ({
      pagination: { ...state.pagination, limit, page: 1 },
    }));
    get().fetchClients({ limit, page: 1 });
  },

  // Document management
  uploadDocuments: async (clientId: string, files: File[], onProgress?: (percent: number) => void) => {
    set({ isLoading: true, error: null, lastError: null, lastErrorCode: undefined });
    try {
      const resp = await clientService.uploadDocuments(clientId, files, onProgress);

        // Refresh the selected client to show the new documents
        if (get().selectedClient?.id === clientId) {
            await get().fetchClientById(clientId);
        } else {
            // Or refresh the whole list if needed
            await get().fetchClients();
        }

      set({ isLoading: false });
      return { success: true, results: resp.results };
    } catch (error: any) {
        const apiError = error instanceof ApiError ? error : new ApiError(500, 'UNKNOWN_ERROR', error.message);
        set({
            error: toUserMessage(apiError),
            lastError: apiError,
            lastErrorCode: apiError.code,
            isLoading: false,
        });
      return { success: false };
    }
  },

  deleteDocument: async (clientId: string, documentId: string) => {
    set({ isLoading: true, error: null, lastError: null, lastErrorCode: undefined });
    try {
      await clientService.deleteDocument(clientId, documentId);
      
      // Refresh the selected client to get updated documents
      if (get().selectedClient?.id === clientId) {
        await get().fetchClientById(clientId);
      }
      
      set({ isLoading: false });
      return true;
    } catch (error: any) {
      const apiError = error instanceof ApiError ? error : new ApiError(500, 'UNKNOWN_ERROR', error.message);
      set({
        error: toUserMessage(apiError),
        lastError: apiError,
        lastErrorCode: apiError.code,
        isLoading: false,
      });
      return false;
    }
  },

  downloadDocument: async (clientId: string, documentId: string) => {
    try {
      const blob = await clientService.downloadDocument(clientId, documentId);
      
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      
      // Get filename from client documents
      const client = get().selectedClient;
      const doc = client?.documents.find(d => d.id === documentId);
      link.download = doc?.filename || 'download';
      
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error: any) {
      const apiError = error instanceof ApiError ? error : new ApiError(500, 'UNKNOWN_ERROR', error.message);
      set({
        error: toUserMessage(apiError),
        lastError: apiError,
        lastErrorCode: apiError.code,
      });
    }
  },

  // Error handling
  clearError: () => {
    set({ error: null, lastError: null, lastErrorCode: undefined });
  },

  setError: (error: string) => {
    set({ error });
  },

  // Reset store
  resetStore: () => {
    set({
      clients: [],
      selectedClient: null,
      isLoading: false,
      isCreating: false,
      isUpdating: false,
      isDeleting: false,
      error: null,
      lastError: null,
      lastErrorCode: undefined,
      pagination: initialPagination,
      searchFilters: initialSearchFilters,
    });
  },
}));
