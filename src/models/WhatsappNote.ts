export interface WhatsappNote {
    id: string; 
    phone: string;
    note: string;
    active: boolean;
    updatedBy: string | null;
    updatedOn: string | null;
    creationBy: string;
    creationOn: Date;
}