import {useForm} from "react-hook-form";
import type {Icars} from "./Icars.ts";
import {AddCar} from "../services/servisAPI.tsx";
import {joiResolver} from "@hookform/resolvers/joi";
import {CarValid} from "../validator/carValid.tsx";


export const AddCarsComponent =() => {
    const {handleSubmit,register,formState:{errors} } = useForm<Icars>({mode:"all",
        resolver:joiResolver(CarValid)})

    const syubmit =(data:Icars)=>{
        return AddCar(data)
    }

    return (
        <form onSubmit={handleSubmit(syubmit)}>
            <div><input type="text" {...register("brand")}></input>
                {errors.brand?.message as string}</div>
            <div><input type="number" {...register("price")}></input>
                {errors.price?.message as string}</div>
            <div><input type="number" {...register("year")}></input>
                {errors.year?.message as string}</div>
            <button> send</button>
        </form>
    )
};