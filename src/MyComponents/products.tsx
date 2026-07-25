import {useEffect, useState} from "react";
import type {IProduct} from "./Iproduct.tsx";
import {servisURL} from "../services/servisURL.tsx";
import {Product} from "./product.tsx";

export const Products =()=>{
     const [product,Setproduct]  = useState<IProduct[]> ([]);
    useEffect(() => {
         async function  loadProducts(){
           const  products  = await servisURL().then(value => value.products);
            Setproduct(products);
        }
        loadProducts();

    }, []);
         return(
             <>
                 {product.map(value => (<Product key={value.id} props={value}/>))}
             </>
         )

}