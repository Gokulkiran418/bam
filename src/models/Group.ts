export interface Group {
    readonly id: string;
    name: string;
    fileName: string;
    phones: Phone[];
    creationBy: string;
    creationOn: Date;
    active: boolean;
    //Only for pagination
    phonesCount: number;
 }
 interface Phone{
    number: string;
    name: string;
 }