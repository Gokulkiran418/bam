export interface MessageDelta {
    threadId: string;
    clientId: string;
    channel: 'sms' | 'whatsapp' | 'email';
    fromIdentity: string;
    lastSnippet: string;
    lastMessageAt: string;
    lastStatus: string;
    unreadCount: number;
}
