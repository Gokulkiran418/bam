import { create } from 'zustand';
import { ClientMessageThread } from '@/models/ClientMessageThread';
import { MessageDelta } from '@/models/MessageDelta';

interface CommunicationsStore {
    // State
    activeChannel: 'sms' | 'whatsapp' | 'email' | null;
    threads: ClientMessageThread[];
    threadsPage: number;
    threadsLimit: number;
    threadsTotal: number;
    selectedThread: ClientMessageThread | null;
    messages: any[];
    messagesPage: number;
    messagesLimit: number;
    messagesTotal: number;
    loading: boolean;
    error: string | null;

    // Actions
    setActiveChannel: (channel: 'sms' | 'whatsapp' | 'email' | null) => void;
    setThreads: (threads: ClientMessageThread[], total: number, page: number) => void;
    addThreads: (threads: ClientMessageThread[]) => void;
    setSelectedThread: (thread: ClientMessageThread | null) => void;
    setMessages: (messages: any[], total: number, page: number) => void;
    addMessages: (messages: any[]) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    
    // SignalR event handlers
    handleMessageCreated: (delta: MessageDelta) => void;
    handleMessageStatusUpdated: (delta: MessageDelta) => void;
    
    // Utility actions
    markThreadAsRead: (threadId: string) => void;
    clear: () => void;
}

const useCommunicationsStore = create<CommunicationsStore>((set, get) => ({
    // Initial state
    activeChannel: null,
    threads: [],
    threadsPage: 1,
    threadsLimit: 20,
    threadsTotal: 0,
    selectedThread: null,
    messages: [],
    messagesPage: 1,
    messagesLimit: 30,
    messagesTotal: 0,
    loading: false,
    error: null,

    // Actions
    setActiveChannel: (channel) => set({ activeChannel: channel }),
    
    setThreads: (threads, total, page) => set({ 
        threads, 
        threadsTotal: total, 
        threadsPage: page 
    }),
    
    addThreads: (newThreads) => set((state) => ({ 
        threads: [...state.threads, ...newThreads] 
    })),
    
    setSelectedThread: (thread) => set({ selectedThread: thread }),
    
    setMessages: (messages, total, page) => set({ 
        messages, 
        messagesTotal: total, 
        messagesPage: page 
    }),
    
    addMessages: (newMessages) => set((state) => ({ 
        messages: [...state.messages, ...newMessages] 
    })),
    
    setLoading: (loading) => set({ loading }),
    setError: (error) => set({ error }),

    // SignalR event handlers
    handleMessageCreated: (delta: MessageDelta) => {
        const state = get();

        // Find existing thread
        const existingThreadIndex = state.threads.findIndex(
            t => t.id === delta.threadId
        );

        if (existingThreadIndex >= 0) {
            // Update existing thread
            const updatedThreads = [...state.threads];
            updatedThreads[existingThreadIndex] = {
                ...updatedThreads[existingThreadIndex],
                lastSnippet: delta.lastSnippet,
                lastMessageAt: delta.lastMessageAt,
                lastStatus: delta.lastStatus,
                unreadCount: delta.unreadCount
            };

            // Move to top and sort by lastMessageAt
            const [updatedThread] = updatedThreads.splice(existingThreadIndex, 1);
            updatedThreads.unshift(updatedThread);

            set({ threads: updatedThreads });
        } else if (state.activeChannel === delta.channel) {
            // Insert new thread if it matches the active channel filter
            const newThread: ClientMessageThread = {
                id: delta.threadId,
                clientId: delta.clientId,
                channel: delta.channel,
                fromIdentity: delta.fromIdentity,
                lastSnippet: delta.lastSnippet,
                lastMessageAt: delta.lastMessageAt,
                lastDirection: 'inbound', // New threads from deltas are typically inbound
                lastStatus: delta.lastStatus,
                unreadCount: delta.unreadCount,
                lastProviderMessageId: '',
                createdAt: '',
                updatedAt: '',
                isActive: true,
                companyId: ''
            };

            set((state) => ({
                threads: [newThread, ...state.threads]
            }));
        }

        // If this is for the selected thread, we might want to refresh messages
        if (state.selectedThread?.id === delta.threadId) {
            // Could trigger a message refresh here if needed
        }
    },

    handleMessageStatusUpdated: (delta: MessageDelta) => {
        const state = get();
        
        // Update thread status
        const updatedThreads = state.threads.map(thread => 
            thread.id === delta.threadId 
                ? { ...thread, lastStatus: delta.lastStatus }
                : thread
        );
        
        set({ threads: updatedThreads });
    },

    markThreadAsRead: (threadId: string) => {
        const state = get();
        const updatedThreads = state.threads.map(thread => 
            thread.id === threadId 
                ? { ...thread, unreadCount: 0 }
                : thread
        );
        
        set({ threads: updatedThreads });
    },

    clear: () => set({
        activeChannel: null,
        threads: [],
        threadsPage: 1,
        threadsTotal: 0,
        selectedThread: null,
        messages: [],
        messagesPage: 1,
        messagesTotal: 0,
        loading: false,
        error: null
    })
}));

export default useCommunicationsStore;
