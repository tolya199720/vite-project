import axios from "axios";
import type {IUser} from "./IUser.tsx";

const  axiosCreate = axios.create({//створення аксіос
    baseURL: "bigbird.space/carsAPI/v1", //базова url
    headers:{'Content-type':'application/json'} // налаштування   хедера
})


//базовий запит на отримання юзерів.
export const getAll = async ()=>{
const {data} = await axiosCreate.get<IUser>('/cars');
    console.log(data);
}

//базовий  на додавання юзерів.
export const saveUser = async (user: IUser) => {
    const {data} = await axiosCreate.post<IUser>('/cars', user);
    return data;
}


//interceptors.response.use() - перехоплюють реквест і респонс повна інформація про request
axiosCreate.interceptors.request.use((request)=>{
   console.log(request);
    return request;
})

// axiosCreate - змінна на яку буде спрацьовувати
axiosCreate.interceptors.response.use((response)=>{
    response.headers.set("xx","xxx"); // додає\заміняє інфу хедера. тут "xx" будуть замінені "xxх"
    return response;

})
