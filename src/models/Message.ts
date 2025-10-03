export interface Message { 
    id: string;
    smsUid: string;
    sid: string;
    cost: Cost;
    direction: string;
    from: string;
    to: string[];
    attachment?: string[];
    body?: string;
    tags?: string[];
    massive: boolean;
    receivedAt?: Date;
    see: boolean;
    active: boolean;
    updatedBy?: string;
    updatedOn?: Date;
    creationBy: string;
    creationOn: Date;
    ago: string;
    date: string;
    hour: string;
}
interface Cost{
    amount: string;
    currency: string;
}