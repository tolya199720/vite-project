import {useForm} from "react-hook-form";
import type {ICars} from "../component/ICars.ts";
import  Joi from "joi";
import {joiResolver} from "@hookform/resolvers/joi";
import axios from "axios";
import {useEffect, useState} from "react";

const axiosDef = axios.create({
    baseURL: "http://bigbird.space/carsAPI/v1"
})


 const AddCars =async (data:ICars) => {
    await axiosDef.post("/cars",data)
};
 const AllCars  =async () => {
    const {data} =await axiosDef.get<ICars[]>("/cars")
    return data
};

const joiValid = Joi.object({
    year:Joi.number().min(1990).max(2024).messages(
        {"number.min":"min Number",
            "number.max":"max Number"},
    ),
    price:Joi.number().max(1000000).min(0).messages({
        "number.min":"min Number",
        "number.max":"max Number"
    }),
    brand:Joi.string().pattern(new RegExp("^[a-zA-Zа-яА-яёЁіІїЇєЄҐґ]{1,20}$")).min(1).max(20).messages(
        {"string.max":"max 20","string.min":"3","string.pattern.base":"error"})

})

export const MainLayout =() => {
    const [cars,SetCars] = useState<ICars[]>([]);
    const {handleSubmit,register,formState:{errors}} = useForm<ICars>({mode:"all",resolver:joiResolver(joiValid)})

    useEffect(()=>{
        AllCars().then(data=>SetCars(data))
    },[])


     const HandSub =(data:ICars) => {
        return AddCars(data)};

    return (
        <>
            <form onSubmit={handleSubmit(HandSub)}>
                <input type="number" {...register("year")} />
                <p>{errors.year?.message}</p>

                <input type="number" {...register("price")} />
                <p>{errors.price?.message}</p>

                <input type="text" {...register("brand")} />
                <p>{errors.brand?.message}</p>
                <button>send</button>
            </form>
            <div>
                {cars.map((car,key)=>(<div key={key}>{car.id}  {car.brand} {car.price} {car.year} </div>))}
            </div>
        </>
    );
};