import   axios from "axios";
import type {IAuthResponse, IUsersAuth, IUsersResponse} from "../components/Interface/AuthInterface.tsx";
import type {IProduct} from "../components/Interface/IProduct.tsx";

const instansAxios = axios.create({
    baseURL: "https://dummyjson.com",
})

export const PostUsersAuth =async (value:IUsersAuth) => {
    const {data} = await instansAxios.post<IAuthResponse>("/auth/login",value);
    localStorage.setItem("accessToken", data.accessToken);
    localStorage.setItem("refreshToken", data.refreshToken);
    return data;
};



export const GetUsersAuth = async ()=>{
     const {data} = await instansAxios.get<IUsersResponse>("/auth/users",{headers:{
         Authorization: `Bearer ${localStorage.getItem("accessToken")}`
         }});
     return data;
}

export const GetProductAuth = async (id:string)=>{
    const {data}  =await instansAxios.get<IProduct>('/auth/products/'+id,{
        headers:{
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`
        }

    })
    return data;
}

