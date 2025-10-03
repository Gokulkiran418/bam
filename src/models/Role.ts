export interface Role {
    readonly id: string;
    name: string;
    description: string;
    permissions: string[];
    active: boolean;
    creationOn: Date;
    creationBy: string;
    updatedOn?:  Date | null;
    updatedBy?:  string | null;
    //Only for frontend
    access?: {value: string}[];
}