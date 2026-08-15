import {useEffect, useState} from "react";

export const useRickAndMorti = <T,>(url:string) =>{
    const [characters,SetCharacters]=useState<T>();

    useEffect(() => {
        fetch(url).then(res=>res.json()).then((res)=>{SetCharacters(res)})
    }, [url]);

    return characters
}