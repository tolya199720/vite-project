import {useParams} from "react-router";
import {useEffect, useState} from "react";
import type {ICartsResponse, IProduct} from "./GetCartsFromAPI.tsx";
import {Product} from "./Product.tsx";

export const Basket =()=>{
    const {id} = useParams();
    const [cart,SetCart] =useState<IProduct[]>()
    useEffect(()=>{
            fetch(`https://dummyjson.com/carts/user/${id}`)
                .then(res => res.json())
                .then(({carts}: ICartsResponse) => {
                    const products = carts[0].products;
                    SetCart(products);
                })
        },[id]);
    return(
        <div  className={"grid grid-cols-3 gap-3 p-3 bg-amber-100"}>
            {cart && cart.map(cart =><Product props={cart} key={cart.id}/>)}
        </div>
    )
}

