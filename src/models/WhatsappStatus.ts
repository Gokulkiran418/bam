export interface WhatsappStatus {
    id: string;
    phoneNumber: string;
    status: string;
    active: boolean;
    updatedBy?: string | null;
    updatedOn?: string | null;
    creationBy: string;
    creationOn: Date;
}