import { Country } from "./Country";

export interface PhoneNumber {
    id:                 string;
    companyId:          string;
    phone:              string;
    dial:               string;
    name:               string;
    tags?:              string[] | null;
    massive:            boolean;
    whatsapp:           boolean;
    phoneId:            null | string;
    active:             boolean;
    updatedOn?:         Date | null;
    updatedBy?:         string | null;
    creationOn:         Date;
    creationBy:         string;
    country?:           Country[];
    receivedMessages?:  Received[];
    messagesSee?:       number;
    origen:            "Telnyx" | "Twilio";
}
interface Received {
    see: boolean;
}

