export interface Whatsapp {
    id: string; 
    messageSid: string;
    profileName: string | null;
    from: string;
    to: string;
    body: string | null;
    attachment: string[] | null;
    see: boolean;
    price: string | null;
    active: boolean;
    updatedBy: string | null;
    updatedOn: string | null;
    creationBy: string;
    creationOn: Date;
    ago: string;
    date: string;
    hour: string;
}