export interface Company {
    id:             string;
    active:         boolean;
    logo:           string|null;
    name:           string;
    creationBy:     string;
    creationOn:     Date;
    updatedBy?:     string | null;
    updatedOn?:     Date | null;
}