import type {IUsersResponse} from "../components/IUsersResponse.tsx";
//https://dummyjson.com/users
const url = import.meta.env.VITE_MANI_URL_API;
export const getUsers = async (value:string): Promise<IUsersResponse> => {
    const limit = 30;
    const skip = limit*(+value)-limit;
    return await fetch(url+'?skip='+skip).then(res => res.json())
}