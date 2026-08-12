import {useMyHook} from "../hooks/use-for-fetch-state-effect.tsx";
import type {IProduct} from "./IProduct.tsx";



export const PeopleComponent =() => {

    const products = useMyHook<{products:IProduct}[]>("https://dummyjson.com/products",[])
    console.log(products)
    return (
            <></>
    );
};

