import apiClient from './apiClient';
import { mapAxiosError } from './errors';
import { withRetry, withCreateRetry } from './retry';

// Types matching backend DTOs
export type NoteTableItem = {
  id: string;
  date: string;
  time: string;
  regarding: string;
  recordManagerName: string;
  shareWithCompany: string;
  userId: string;
};

export type NoteDetail = NoteTableItem & {
  content: string;
  recordManagerEmail: string;
};

export type CreateNoteRequest = {
  clientId: string;
  regarding: string;
  content: string;
};

export type UpdateNoteRequest = {
  regarding: string;
  content: string;
};

export type NotePaginateView = {
  Register: NoteTableItem[];
  Total: number;
  Start: number;
  End: number;
  Pages: number;
  Page: number;
};

export type CreateNoteResponse = {
  id: string;
};

// API Service following existing patterns
class ClientNotesService {
  private readonly baseURL = '/api/ClientNotes';

  async paginate(clientId: string, page = 1, limit = 10): Promise<NotePaginateView> {
    const queryParams = new URLSearchParams({
      clientId,
      page: page.toString(),
      limit: limit.toString()
    });

    try {
      const response = await withRetry(
        () => apiClient.get(`${this.baseURL}/Paginate?${queryParams.toString()}`),
        { retryOn: (e) => !e?.response || e.code === 'ECONNABORTED' || [408,503,504].includes(e?.response?.status) }
      );
      const raw = response.data || {};
      // Normalize casing from backend (camelCase vs PascalCase)
      const normalized: NotePaginateView = {
        Register: raw.Register ?? raw.register ?? [],
        Total: raw.Total ?? raw.total ?? 0,
        Start: raw.Start ?? raw.start ?? 0,
        End: raw.End ?? raw.end ?? 0,
        Pages: raw.Pages ?? raw.pages ?? 0,
        Page: raw.Page ?? raw.page ?? page,
      };
      return normalized;
    } catch (error: any) {
      throw mapAxiosError(error);
    }
  }

  async get(id: string): Promise<NoteDetail> {
    try {
      const response = await withRetry(
        () => apiClient.get(`${this.baseURL}/${id}`),
        { retryOn: (e) => !e?.response || e.code === 'ECONNABORTED' || [408,503,504].includes(e?.response?.status) }
      );
      return response.data;
    } catch (error: any) {
      throw mapAxiosError(error);
    }
  }

  async create(payload: CreateNoteRequest): Promise<CreateNoteResponse> {
    try {
      const response = await withCreateRetry(() =>
        apiClient.post(`${this.baseURL}/Create`, payload)
      );
      return response.data;
    } catch (error: any) {
      throw mapAxiosError(error);
    }
  }

  async update(id: string, payload: UpdateNoteRequest): Promise<void> {
    try {
      const response = await apiClient.post(`${this.baseURL}/Update/${id}`, payload);
      return response.data;
    } catch (error: any) {
      throw mapAxiosError(error);
    }
  }

  async remove(id: string): Promise<void> {
    try {
      const response = await apiClient.post(`${this.baseURL}/Delete/${id}`);
      return response.data;
    } catch (error: any) {
      throw mapAxiosError(error);
    }
  }
}

// Export singleton instance
export const clientNotesService = new ClientNotesService();
