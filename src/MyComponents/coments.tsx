import {useState,useEffect} from "react";
import {fetchComent} from "../services/api.servise.tsx";
import type {IComent} from "./IComent.tsx";
import {Coment} from "./coment.tsx";


export const Coments = ()=>{

    const [coments,useComents] = useState<IComent[]>([]);

    useEffect(() => {

        fetchComent().then(res => useComents(res))

    }, []);

    return(
        <>
            {coments.map((coment:IComent) => (<Coment key={coment.id} props={coment} />))}
        </>
    )

}