import type {IUsersResponse} from "../components/IUsersResponse.tsx";

const url = import.meta.env.VITE_MANI_URL_API;
export const getUsers = async (): Promise<IUsersResponse> => {
    return await fetch(url).then(res => res.json())
}