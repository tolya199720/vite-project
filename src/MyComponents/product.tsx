import type {IProduct} from "./Iproduct.tsx";
import type {FC} from "react";

export type product = {
    props:IProduct;
}

export const Product:FC<product> =({props})=>{
    return(
        <div className =" grid object-center  m-2   border-1 rounded-b-xl p-2 in-hover:scale-3d">
            <h3 className="text-2xl object-center p-4 ">{props.id}:{props.title}</h3>
            <p>{props.description}</p>
        </div>
    )
}