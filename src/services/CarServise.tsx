import  axios from "axios"
import type {ICar} from "../component/ICar.ts";

const axiosClient = axios.create({
    baseURL: "http://bigbird.space/carsAPI/v1",
})

export const getCars = async () => {
    const {data} = await axiosClient.get<ICar[]>("/cars")
    return data
}

export const pushCar = (data:ICar)=>{
    return axiosClient.put("/cars",data)
}