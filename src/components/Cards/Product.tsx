import type {FC} from "react";
import type {IProduct} from "./GetCartsFromAPI.tsx";

type PropsProduct={
    props:IProduct;
}

export const Product:FC<PropsProduct>=({props})=>{
    return(
        <div className={"border-2"} >
            <h3>{props.title}</h3>
            <h3>price: {props.price}</h3>
            <h3>quantity: {props.quantity}</h3>
            <h3>total: {props.total}</h3>
            <p> discount Percentage:{props.discountPercentage}, discounted Total: {props.discountedTotal}</p>
            <img src={props.thumbnail} alt="" className={"w-full h-auto"}/>
        </div>
    )
}