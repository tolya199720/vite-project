import type {IUser} from "./IUser.tsx";

export interface GetUserFromAPI {
    "total":number,
    "skip":number,
    "limit":number,
    users: IUser[],
}