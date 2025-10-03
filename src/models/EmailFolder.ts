export interface EmailFolder {
    id: string;
    folderId: string;
    access: string;
    parentFolder: string;
    fullName: string;
    name: string;
    count: number;
    unread: number;
    updatedBy: string | null;
    updatedOn: string | null;
    creationBy: string;
    creationOn: string;
}