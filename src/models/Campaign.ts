export interface Campaign {
    id: string;
    groupId: string;
    name: string;
    message: string | null;
    status: string | null;
    detail: CampaignDetails[];
    updatedOn?: string | null;
    updatedBy?: string | null;
    creationOn: string;
    creationBy: string;
    group: CampaignGroup[] | null;
}

export interface CampaignDetails {
    phoneNumber: string;
    status: string;
    sid: string | null;
    details: string | null;
    creationOn: string;
    creationBy: string;
}

export interface CampaignGroup {
    id: string;
    name: string;
    fileName: string;
}