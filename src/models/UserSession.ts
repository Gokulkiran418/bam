import { User } from "./User";

export interface UserSession {
    connectionId: string;
    user: User;
}
