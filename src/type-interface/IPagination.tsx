import type {IUser} from "./IUser.tsx";

export interface UsersResponse {
    users: IUser[];
    total: number;
    skip: number;
    limit: number;
}