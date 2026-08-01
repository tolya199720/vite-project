import type {FC} from "react";
import type {IProduct} from "./IProducts.tsx";

type PropsProduct ={
    props:IProduct;
}

export const Product:FC<PropsProduct> =({props})=>{
    return(
        <div className="flex items-center justify-between rounded-lg bg-white border border-gray-200 p-4 shadow hover:shadow-lg transition">
            <h3 className="text-lg font-medium"> {props.id}:  {props.title}</h3>
        </div>
    )
}