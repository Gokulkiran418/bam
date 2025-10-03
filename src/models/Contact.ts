import { Country } from "./Country";

export interface Contact {
    id:             string;
    phone:          string;
    lastMessage:    string;
    message:        string;
    name?:          string;
    country?:       Country | string;
    see?:           number;
    blackList?:     boolean;
    dial:           string;
    ago:            string;
    date:           string;
    hour:           string;
    lastMessageDate: Date;
    // Client integration
    isClient?:      boolean;
    clientId?:      string;
}