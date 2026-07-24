import type {FC} from "react";

export type User ={
    "userId": number,
    "id": number,
    "title": string,
    "completed": boolean
}




export const User:FC<User> = ({userId,id,title,completed}:User)=>{
    return(
        <div>
            {userId},{id},{title},{completed}
        </div>
    )


}