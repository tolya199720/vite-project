
import {useForm} from "react-hook-form";
import type {ICar} from "./ICar.ts";
import * as Joi from "joi";
import {joiResolver} from "@hookform/resolvers/joi";

const JoiRes = Joi.object({
    year:Joi.number().required().min(1990).max(2024).messages({
        "min":"min", "max":"max"
    }),
    brand:Joi.string().required().pattern(new RegExp("")).messages({
        "":"error",
        "":"error"
    }),
})

export const PushCar =()=>{
    const {handleSubmit,register,formState:{errors}} = useForm<ICar>({mode: "all",resolver:joiResolver(JoiRes)});


    const hendleSubmit=()=>{

    }
    return(
        <form onSubmit={hendleSubmit}>
            <input type={"text"} {...register("brand")}/>
        </form>
    )
}