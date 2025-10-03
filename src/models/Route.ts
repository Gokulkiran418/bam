export interface Route {
    id: string;
    name?: string | null;
    href?: string | null;
    icon?: string | null;
    type?: string | null;
    collapse?: Route[] | null;
    noCollapse?: boolean;
    title?: string | null;
    key: string;
    active?: boolean;
    updatedOn?: Date | null;
    updatedBy?: string | null;
    creationBy: string;
    creationOn: Date;
    permissions: string[];
}