import { create } from 'zustand';
import { clientNotesService, NoteTableItem, NoteDetail, CreateNoteRequest, UpdateNoteRequest } from '../service/clientNotes';
import { ApiError, ValidationError } from '../service/errors';
import { toUserMessage } from '../service/errorMessages';

interface NotesStore {
  // State
  items: NoteTableItem[];
  total: number;
  page: number;
  limit: number;
  selectedId?: string;
  detail?: NoteDetail;
  loadingList: boolean;
  loadingDetail: boolean;
  isCreating: boolean;
  isUpdating: boolean;
  isDeleting: boolean;
  editingNoteId: string | null;
  error: string | null;
  lastErrorCode?: string;
  lastError?: ApiError | null;

  // Actions
  load: (clientId: string, page?: number, limit?: number) => Promise<void>;
  select: (id: string | undefined) => Promise<void>;
  add: (clientId: string, regarding: string, content: string) => Promise<void>;
  update: (id: string, regarding: string, content: string) => Promise<void>;
  remove: (id: string) => Promise<void>;
  startEditing: (noteId: string) => void;
  stopEditing: () => void;

  // Error handling
  clearError: () => void;
  setError: (error: string) => void;

  // Reset store
  resetStore: () => void;
}

export const useNotesStore = create<NotesStore>((set, get) => ({
  // Initial state
  items: [],
  total: 0,
  page: 1,
  limit: 10,
  selectedId: undefined,
  detail: undefined,
  loadingList: false,
  loadingDetail: false,
  isCreating: false,
  isUpdating: false,
  isDeleting: false,
  editingNoteId: null,
  error: null,
  lastErrorCode: undefined,
  lastError: null,

  // Load notes for a client with pagination
  load: async (clientId: string, page = 1, limit = 10) => {
    console.log('Loading notes for client:', clientId, 'page:', page, 'limit:', limit);
    set({ loadingList: true, error: null, lastError: null, lastErrorCode: undefined });
    try {
      const response = await clientNotesService.paginate(clientId, page, limit);
      console.log('Notes loaded:', response.Register.length, 'total:', response.Total);

      set({
        items: response.Register,
        total: response.Total,
        page: response.Page,
        limit: limit, // Use the requested limit since response doesn't include it
        loadingList: false,
      });
    } catch (error: any) {
      console.error('Error loading notes:', error);
      const apiError = error instanceof ApiError ? error : new ApiError(500, 'UNKNOWN_ERROR', error.message);
      set({
        error: toUserMessage(apiError),
        lastError: apiError,
        lastErrorCode: apiError.code,
        loadingList: false,
      });
    }
  },

  // Select a note and load its detail
  select: async (id: string | undefined) => {
    if (!id) {
      set({ selectedId: undefined, detail: undefined });
      return;
    }

    set({ selectedId: id, loadingDetail: true, error: null, lastError: null, lastErrorCode: undefined });
    try {
      const detail = await clientNotesService.get(id);
      set({ detail, loadingDetail: false });
    } catch (error: any) {
      const apiError = error instanceof ApiError ? error : new ApiError(500, 'UNKNOWN_ERROR', error.message);
      set({
        error: toUserMessage(apiError),
        lastError: apiError,
        lastErrorCode: apiError.code,
        loadingDetail: false,
      });
    }
  },

  // Add a new note
  add: async (clientId: string, regarding: string, content: string) => {
    set({ isCreating: true, error: null, lastError: null, lastErrorCode: undefined });
    try {
      console.log('Creating note for client:', clientId);
      const response = await clientNotesService.create({ clientId, regarding, content });
      console.log('Note created with ID:', response.id);

      // After create, reload first page to get newest
      console.log('Reloading notes list...');
      await get().load(clientId, 1, get().limit);

      // Select the newly created note
      console.log('Selecting new note...');
      await get().select(response.id);

      set({ isCreating: false });
      console.log('Note creation completed successfully');
    } catch (error: any) {
      console.error('Error in add function:', error);
      const apiError = error instanceof ApiError ? error : new ApiError(500, 'UNKNOWN_ERROR', error.message);
      set({
        error: toUserMessage(apiError),
        lastError: apiError,
        lastErrorCode: apiError.code,
        isCreating: false,
      });
    }
  },

  // Update an existing note
  update: async (id: string, regarding: string, content: string) => {
    set({ isUpdating: true, error: null, lastError: null, lastErrorCode: undefined });
    try {
      await clientNotesService.update(id, { regarding, content });

      // Refresh detail if this note is selected
      if (get().selectedId === id) {
        await get().select(id);
      }

      // Update the note in the list to reflect changes
      set((state) => ({
        items: state.items.map((item) =>
          item.id === id ? { ...item, regarding } : item
        ),
        isUpdating: false,
      }));
    } catch (error: any) {
      const apiError = error instanceof ApiError ? error : new ApiError(500, 'UNKNOWN_ERROR', error.message);

      // Special handling for permission errors
      let errorMessage = toUserMessage(apiError);
      if (apiError.status === 403 || apiError.code === 'FORBIDDEN') {
        errorMessage = 'You can only edit notes that you created.';
      }

      set({
        error: errorMessage,
        lastError: apiError,
        lastErrorCode: apiError.code,
        isUpdating: false,
      });
    }
  },

  // Remove a note
  remove: async (id: string) => {
    set({ isDeleting: true, error: null, lastError: null, lastErrorCode: undefined });
    try {
      await clientNotesService.remove(id);

      // Remove from list and clear selection if needed
      set((state) => ({
        items: state.items.filter((item) => item.id !== id),
        selectedId: state.selectedId === id ? undefined : state.selectedId,
        detail: state.selectedId === id ? undefined : state.detail,
        isDeleting: false,
      }));
    } catch (error: any) {
      const apiError = error instanceof ApiError ? error : new ApiError(500, 'UNKNOWN_ERROR', error.message);

      // Special handling for permission errors
      let errorMessage = toUserMessage(apiError);
      if (apiError.status === 403 || apiError.code === 'FORBIDDEN') {
        errorMessage = 'You can only delete notes that you created.';
      }

      set({
        error: errorMessage,
        lastError: apiError,
        lastErrorCode: apiError.code,
        isDeleting: false,
      });
    }
  },

  // Edit note actions
  startEditing: (noteId: string) => {
    set({ editingNoteId: noteId });
  },

  stopEditing: () => {
    set({ editingNoteId: null });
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
      items: [],
      total: 0,
      page: 1,
      limit: 10,
      selectedId: undefined,
      detail: undefined,
      loadingList: false,
      loadingDetail: false,
      isCreating: false,
      isUpdating: false,
      isDeleting: false,
      editingNoteId: null,
      error: null,
      lastError: null,
      lastErrorCode: undefined,
    });
  },
}));
