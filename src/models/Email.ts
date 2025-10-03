export interface Email {
    readonly id: string;
    folders: string[];
    from: Address[];
    to: Address[];
    subject: string;
    messageId: string;
    date: string;
    body: string;
    textBody: string;
    htmlBody: string;    
    priority: string;
    isRead: boolean;
    updatedBy?: Date | null;
    updatedOn?: Date | null;
    creationBy: string;
    creationOn: Date;
}
interface Address {
    address: string;
    domain: string;
    name: string;
}