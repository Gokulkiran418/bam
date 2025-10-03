export interface WhatsappTemplate {
    id: string;
    contentSid: string;
    name: string;
    body: string;
    params: string[] | null;
    active: boolean;
    updatedBy: string | null;
    updatedOn: Date | null;
    creationBy: string;
    creationOn: Date;
}