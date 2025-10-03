'use client';
import useAxios from "@/hooks/useAxios";
import { ClientMessageThread } from "@/models/ClientMessageThread";
import { Paginate } from "@/models/Paginate";

const useCommunicationsService = () => {
    const getThreads = useAxios<Paginate<ClientMessageThread>>({
        method: 'GET',
        url: '/api/Communications/Threads',
    });

    const getMessages = useAxios<Paginate<any>>({
        method: 'GET',
        url: '/api/Communications/Thread/messages',
    });

    const markRead = useAxios<void>({
        method: 'POST',
        url: '/api/Communications/Thread/markread',
    });

    return {
        getThreads: (clientId: string, channel?: string, page = 1, limit = 20) =>
            getThreads.execute({
                method: 'GET',
                url: '/api/Communications/Threads',
                params: { clientId, channel, page, limit }
            }),
        
        getMessages: (threadId: string, page = 1, limit = 30) =>
            getMessages.execute({
                method: 'GET',
                url: `/api/Communications/Thread/${threadId}/Messages`,
                params: { page, limit }
            }),
        
        markRead: (threadId: string) =>
            markRead.execute({
                method: 'POST',
                url: `/api/Communications/Thread/${threadId}/MarkRead`
            }),

        // Expose loading states
        threadsLoading: getThreads.loading,
        messagesLoading: getMessages.loading,
        markReadLoading: markRead.loading
    };
};

export default useCommunicationsService;
