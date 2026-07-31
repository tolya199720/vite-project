import type {FC} from "react";
import type {PropsUser} from "./PropsUser.tsx";
import {useNavigate} from "react-router";



export const  User:FC<PropsUser> =({props})=>{
   const navigate = useNavigate();
    return(
        <div onClick={()=>{navigate(`/basket/${props.id}`)}} >
            {props.firstName} {props.lastName}
        </div>
    )
}