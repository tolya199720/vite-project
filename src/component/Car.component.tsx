import type {FC} from "react";
import type {ICar} from "./ICar.ts";

type propsCar={
    props:ICar
}


export const Car:FC<propsCar>=({props})=>{
    return(
        <p className="flex flex-row">
            {props.brand} {props.price}
        </p>
    )
}