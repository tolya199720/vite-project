import axios from "axios";
import type {FormData} from "../type-interface/IUser.tsx"
import type {IUser} from "../type-interface/IUser.tsx";
import type {IToken} from "../type-interface/token.tsx";

const DefoultAxios = axios.create({
    baseURL: 'https://dummyjson.com/auth'
})

DefoultAxios.interceptors.request.use((config)=>{
    if(config.method?.toUpperCase() === "GET"){
        config.headers.Authorization = "Bearer " + localStorage.getItem("accessToken")
    }
    return config;
})
// отримати і записати токени
export const PostUser = async (user:FormData)=>{
   const {data:{accessToken,refreshToken}} = await DefoultAxios.post<IUser>("/login",user);
    console.log(accessToken,refreshToken);
   localStorage.setItem("accessToken",accessToken);
   localStorage.setItem("refreshToken",refreshToken);
}
// отримати юзерів
export const GetUser = async ()=>{
    const {data:{users}} =await DefoultAxios.get("/user");
    return users;
}
// пагінація
export const GetUserPagination = async (pg:number)=>{
    const {data:{users}} =await DefoultAxios.get(`/user?&skip=${pg}`);
    return users;
}
// обновити токен
export const PosrtRefresh = async ()=>{
   const {data:{accessToken,refreshToken}} = await DefoultAxios.post<IToken>("/refresh",localStorage.getItem("refreshToken"));
    localStorage.setItem("accessToken",accessToken);
    localStorage.setItem("refreshToken",refreshToken);
}