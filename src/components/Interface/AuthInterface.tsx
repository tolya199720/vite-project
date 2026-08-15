export interface IUsersAuth {
    username:string,
    password:string
}

 export interface IAuthResponse {
    id: number;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    gender: string;
    image: string;
    accessToken: string;
    refreshToken: string;
}

export interface IUser {
    id: number;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    gender: string;
    image: string;
}
export interface IUsersResponse {
    users: IUser[];
    total: number;
    skip: number;
    limit: number;
}