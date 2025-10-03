export interface Prospectus {
    id: string;
    operatorName: string;
    name: string | null;
    phone: string;
    address: string | null;
    area: string | null;
    notes: string;
    noteList:Note[];
    status: string;
    statusQA: string;
    transferred: string | null;
    referred: boolean | null;
    referredName: string | null;
    referredPhone: string | null;
    updatedBy: string | null;
    updatedOn: string | null;
    creationBy: string;
    creationOn: string;
}
export interface Note {
    body: string;
    creationBy: string;
    creationOn: string;
}