import type {IUser} from "./IUser.tsx";

export interface GetFetchRespons {
    users:IUser[],
    total:number,
    limit:number,
    skip:number,
}