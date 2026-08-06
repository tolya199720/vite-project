
import {useForm} from "react-hook-form";
import type {ICar} from "./ICar.ts";
import * as Joi from "joi";
import {joiResolver} from "@hookform/resolvers/joi";
import {pushCar} from "../services/CarServise.tsx";

const JoiRes = Joi.object({
    year:Joi.number().required().min(1990).max(2024).messages({
        "number.min":"min", "number.max":"max"
    }),
    price:Joi.number().required().min(0).max(1000000).messages({
        "number.min":"min", "number.max":"max"
    }),
    brand:Joi.string().required().max(20).min(1).pattern(new RegExp('^[a-zA-Zа-яА-яёЁіІїЇєЄҐґ]{1,20}$')).messages({
        "string.pattern.base":"error",
        "string.min":"min", "string.max":"max"
    }),
})

export const PushCar =()=>{
    const {handleSubmit,register,formState:{errors}} = useForm<ICar>({mode: "all",resolver:joiResolver(JoiRes)});


    const onSubmit= (data:ICar)=>{
       return pushCar(data);
    }
    return(
        <form onSubmit={handleSubmit(onSubmit)}>
            <label>
            <input type={"text"} placeholder={"brand"} {...register("brand")}/>{errors.brand?.message}
            </label>
            <label>
            <input type={"number"} placeholder={"year"} {...register("year")}/>{errors.year?.message}
            </label>
            <label>
            <input type={"number"} placeholder={"price"} {...register("price")}/>{errors.price?.message}
            </label>

        </form>
    )
}