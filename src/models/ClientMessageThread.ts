export interface ClientMessageThread {
    id: string;
    clientId: string;
    channel: 'sms' | 'whatsapp' | 'email';
    fromIdentity: string;
    lastMessageAt: string;
    lastSnippet: string;
    lastDirection: 'inbound' | 'outbound';
    lastStatus: string;
    unreadCount: number;
    lastProviderMessageId: string;
    createdAt: string;
    updatedAt: string;
    isActive: boolean;
    companyId: string;
}
