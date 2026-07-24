import type {IComent} from "./IComent.tsx";
import type {FC} from "react";

type propType ={
    props:IComent;
}

export const Coment:FC<propType>=({props}) =>(
    <div>
        {props.id},{props.postId},{props.name},{props.email},{props.body}
    </div>
)