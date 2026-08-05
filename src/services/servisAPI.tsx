import  axios from "axios";
import type {Icars} from "../component/Icars.ts";

const APICars = axios.create({
    baseURL:"http://bigbird.space/carsAPI/v1",
})

export const GetCars  =async () =>{
    const getCars =await APICars.get<Icars[]>("/cars");
    console.log(getCars.data);
    return getCars;
}

export const AddCar =async (car:Icars) => {
      await APICars.post("/cars",car);
};