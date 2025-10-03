export interface ContactWhatsapp {
    phoneNumber:        string;
    message:            string;
    profileName:        string|null;
    lastMessageDate:    Date;
    notSee:             number;
    status:             string;
    ago:                string;
    date:               string;
    hour:               string;
    // Client integration
    isClient?:          boolean;
    clientId?:          string;
}