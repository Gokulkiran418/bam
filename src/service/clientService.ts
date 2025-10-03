import apiClient from './apiClient';
import { mapAxiosError } from './errors';
import { withRetry, withCreateRetry } from './retry';

// Types based on your backend DTOs
export interface Client {
  id?: string;
  companyId: string;
  firstName: string;
  lastName: string;
  primaryEmail: string;
  primaryPhone: string;
  createdBy: string;
  updatedBy?: string;
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
  dynamicFields: Record<string, any>;
  documents: ClientDocument[];
  tags: string[];
  lastContactDate?: Date;
  clientStatus: string;
  fullName: string;
}

export interface ClientDocument {
  id: string;
  filename: string;
  fileSize: number;
  contentType: string;
  uploadedAt: Date;
  uploadedBy: string;
}

export interface ClientCreateRequest {
  firstName: string;
  lastName: string;
  primaryEmail: string;
  primaryPhone: string;
  dynamicFields?: Record<string, any>;
  tags?: string[];
  clientStatus?: string;
}

export interface ClientUpdateRequest {
  id: string;
  firstName: string;
  lastName: string;
  primaryEmail: string;
  primaryPhone: string;
  dynamicFields?: Record<string, any>;
  tags?: string[];
  lastContactDate?: Date;
  clientStatus?: string;
}

export interface ClientSearchRequest {
  searchTerm?: string;
  clientStatus?: string;
  isActive?: boolean;
  createdFrom?: Date;
  createdTo?: Date;
  tags?: string[];
  dynamicFieldFilters?: Record<string, any>;
}

export interface PaginatedResponse<T> {
  data: T[];
  totalCount: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  search?: string;
  clientStatus?: string;
  isActive?: boolean;
  createdFrom?: Date;
  createdTo?: Date;
  companyFilter?: 'my-company' | 'all';
  companyId?: string;
}

// API Service following your existing patterns
class ClientService {
  private readonly baseURL = '/api/Clients';

  async paginate(params: PaginationParams = {}): Promise<PaginatedResponse<Client>> {
    const queryParams = new URLSearchParams();
    
    if (params.page) queryParams.append('page', params.page.toString());
    if (params.limit) queryParams.append('limit', params.limit.toString());
    if (params.search) queryParams.append('search', params.search);
    if (params.clientStatus) queryParams.append('clientStatus', params.clientStatus);
    if (params.isActive !== undefined) queryParams.append('isActive', params.isActive.toString());
    if (params.createdFrom) queryParams.append('createdFrom', params.createdFrom.toISOString());
    if (params.createdTo) queryParams.append('createdTo', params.createdTo.toISOString());
    
    // Add company filter parameter
    if (params.companyFilter === 'all') {
      queryParams.append('allCompanies', 'true');
    }

    try {
      const response = await withRetry(
        () => apiClient.get(`${this.baseURL}/Paginate?${queryParams.toString()}`),
        { retryOn: (e) => !e?.response || e.code === 'ECONNABORTED' || [408,503,504].includes(e?.response?.status) }
      );
      return response.data;
    } catch (error: any) {
      throw mapAxiosError(error);
    }
  }

  async getById(id: string, allCompanies?: boolean): Promise<Client> {
    try {
      const queryParams = new URLSearchParams();
      if (allCompanies) {
        queryParams.append('allCompanies', 'true');
      }
      
      const response = await withRetry(
        () => apiClient.get(`${this.baseURL}/${id}?${queryParams.toString()}`),
        { retryOn: (e) => !e?.response || e.code === 'ECONNABORTED' || [408,503,504].includes(e?.response?.status) }
      );
      return response.data;
    } catch (error: any) {
      throw mapAxiosError(error);
    }
  }

  async create(data: ClientCreateRequest): Promise<Client> {
    try {
      const response = await withCreateRetry(() => 
        apiClient.post(`${this.baseURL}/Create`, data)
      );
      return response.data;
    } catch (error: any) {
      throw mapAxiosError(error);
    }
  }

  async update(data: ClientUpdateRequest): Promise<Client> {
    try {
      const response = await apiClient.post(`${this.baseURL}/Update`, data);
      return response.data;
    } catch (error: any) {
      throw mapAxiosError(error);
    }
  }

  async delete(id: string): Promise<{ message: string }> {
    try {
      const response = await apiClient.post(`${this.baseURL}/Delete/${id}`);
      return response.data;
    } catch (error: any) {
      throw mapAxiosError(error);
    }
  }

  async disable(id: string): Promise<{ message: string }> {
    try {
      const response = await apiClient.post(`${this.baseURL}/SetActiveStatus/${id}`, false);
      return response.data;
    } catch (error: any) {
      throw mapAxiosError(error);
    }
  }

  async activate(id: string): Promise<{ message: string }> {
    try {
      const response = await apiClient.post(`${this.baseURL}/SetActiveStatus/${id}`, true);
      return response.data;
    } catch (error: any) {
      throw mapAxiosError(error);
    }
  }

  async uploadDocument(id: string, file: File): Promise<{ message: string; documentId: string }> {
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await apiClient.post(`${this.baseURL}/Upload/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error: any) {
      throw mapAxiosError(error);
    }
  }

  async uploadDocuments(
    clientId: string,
    files: File[],
    onProgress?: (percent: number) => void
  ): Promise<{ message: string; results: Array<{ originalFilename: string; documentId?: string; status: string; error?: string; errorCode?: string }> }> {
    const formData = new FormData();
    files.forEach(file => {
        formData.append('files', file);
    });

    try {
      const response = await withRetry(
        () => apiClient.post(`${this.baseURL}/Upload/${clientId}`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
            onUploadProgress: (evt) => {
              if (!onProgress || !evt.total) return;
              const percent = Math.round((evt.loaded * 100) / evt.total);
              onProgress(percent);
            }
        }),
        { retryOn: (e) => !e?.response || e.code === 'ECONNABORTED' || [408,503,504].includes(e?.response?.status) }
      );
      return response.data;
    } catch (error: any) {
      throw mapAxiosError(error);
    }
  }

  async deleteDocument(clientId: string, documentId: string): Promise<{ message: string }> {
    try {
      const response = await apiClient.post(`${this.baseURL}/Upload/Delete/${clientId}`, {
        documentId,
      });
      return response.data;
    } catch (error: any) {
      throw mapAxiosError(error);
    }
  }

  async downloadDocument(clientId: string, documentId: string): Promise<Blob> {
    try {
      const response = await apiClient.get(`${this.baseURL}/Download/${clientId}?documentId=${documentId}`, {
        responseType: 'blob',
      });
      return response.data;
    } catch (error: any) {
      throw mapAxiosError(error);
    }
  }

  // Advanced search with filters
  async search(filters: ClientSearchRequest, paginationParams: PaginationParams = {}): Promise<PaginatedResponse<Client>> {
    const params = {
      ...paginationParams,
      search: filters.searchTerm,
      clientStatus: filters.clientStatus,
      isActive: filters.isActive,
      createdFrom: filters.createdFrom,
      createdTo: filters.createdTo,
    };

    return this.paginate(params);
  }
}

// Export singleton instance
export const clientService = new ClientService();
