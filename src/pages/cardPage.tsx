import {useParams} from "react-router";
import {useEffect, useState} from "react";
import type {ICart} from "../components/ICard.tsx";
import type {GetCardFetchRespons} from "../components/GetCardFetchRespons.tsx";
const url = import.meta.env.VITE_API_POSTS;


export const CardPage=()=> {

   const {id} = useParams();
   const [card,SetCard]=useState<ICart[]>([]);
    useEffect(() => {
        fetch(url+"/carts/user/"+id)
            .then(res =>res.json())
            .then(({cards}:GetCardFetchRespons)=>{
                SetCard(cards);
            })

    }, [id]);
    return (
        <>
            {card &&card.map((car:ICart)=>(car.total))}
        </>
    );
};