import {useEffect, useState} from "react";
import {useSearchParams} from "react-router";
import {GetProduct} from "../servises/apiServise.tsx";
import type {IProduct} from "./IProducts.tsx";
import {Product} from "./product.tsx";

export const Products=()=> {

    const [productsCurrent, SetProductsCurrent] = useState<IProduct[]> ([]);
    const [query] = useSearchParams();

    useEffect(() => {
        const pg = Number(query.get("pg")?? "1") ;
        const limit =30;

        const value = limit*pg-limit;
        GetProduct(value.toString())
            .then(({products})=>SetProductsCurrent(products))
    }, [query]);

    return (productsCurrent.map((product:IProduct) => {return <Product props={product} key={product.id}/>}))
}