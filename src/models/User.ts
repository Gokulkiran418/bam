import { Company } from "./Company";
import { PhoneNumber } from "./PhoneNumber";
import { Role } from "./Role";

export interface User {
    readonly id: string;
    company?: Company | null;    
    bgColor: "transparent" | "primary" | "secondary" | "info" | "success" | "warning" | "error" | "light" | "dark";
    username: string;
    password: string;
    name: string;
    lastName: string;
    workstation: string;
    role: Role | null;
    number: string | null;
    dial: string | null;
    assignedPhoneNumbers: AssignedPhoneNumbers[] | null;
    active?: boolean;
    updatedBy?: Date | null;
    updatedOn?: Date | null;
    creationBy: string;
    creationOn: Date;
}
export interface AssignedPhoneNumbers {
    id: string;
    phoneNumber: PhoneNumber;
}