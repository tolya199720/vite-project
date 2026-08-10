import  axios from "axios";
import type { IUsersResponse,RefreshTokenType, LohInUser, IAuthResponse} from "../others/IUser.tsx";
const axiosInstance =axios.create({
    baseURL:"https://dummyjson.com/auth",
    headers:{}
})


axiosInstance.interceptors.request.use((config)=>{
    if(config.method?.toUpperCase() === "GET"){
    config.headers.Authorization =
        `Bearer ${localStorage.getItem("accessToken")}`;
    }

    return config;
})

export const RefreshToken=async ()=>{
     const  {data:{accessToken,refreshToken}}=await axiosInstance.post<RefreshTokenType>("/refresh",{
         refreshToken: localStorage.getItem("refreshToken")
     });
        localStorage.setItem("refreshToken",refreshToken);
        localStorage.setItem("accessToken",accessToken);
}


export const GetUser = async ()=>{
    const {data} = await axiosInstance.get<IUsersResponse>("/users")
    return data;
}

export const LogIn =async (dataUser:LohInUser) => {
     const {data:{accessToken,refreshToken}} = await axiosInstance.post<IAuthResponse>("/login",dataUser);
     localStorage.setItem("accessToken",accessToken);
     localStorage.setItem("refreshToken",refreshToken);
};

