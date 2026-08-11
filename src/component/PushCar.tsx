
import {useForm} from "react-hook-form";
import type {ICar} from "./ICar.ts";

import {joiResolver} from "@hookform/resolvers/joi";
import {pushCar} from "../services/CarServise.tsx";
import {JoiRes} from "../joi/joi-car-resolver.tsx";



export const PushCar =()=>{
    const {handleSubmit,register,formState:{errors}} = useForm<ICar>({mode: "all",resolver:joiResolver(JoiRes)});


    const onSubmit= (data:ICar)=>{
       return pushCar(data);
    }
    return(
        <div className="flex min-h-screen w-full items-center justify-center">
        <form onSubmit={handleSubmit(onSubmit) } className="flex w-full max-w-md flex-col gap-4 rounded-lg border p-6">
            <label className="flex flex-col gap-1">
            <input type={"text"} className="rounded border px-3 py-2 outline-none focus:border-blue-500" placeholder={"brand"} {...register("brand")}/>{errors.brand?.message}
            </label>
            <label className="flex flex-col gap-1">
            <input type={"number"} className="rounded border px-3 py-2 outline-none focus:border-blue-500" placeholder={"year"} {...register("year")}/>{errors.year?.message}
            </label>
            <label className="flex flex-col gap-1">
            <input type={"number"} className="rounded border px-3 py-2 outline-none focus:border-blue-500" placeholder={"price"} {...register("price")}/>{errors.price?.message}
            </label>

        </form>
        </div>
    )
}