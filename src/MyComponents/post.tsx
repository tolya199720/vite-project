import type {FC} from "react";

export interface IPost {
    "id": number,
    "title": string,
    "body": string,
    "tags": string[],
    "reactions": {
        "likes": number,
        "dislikes": number;
    },
    "views": number,
    "userId": number
}

type post ={
    props:IPost;
}


export const Post:FC<post>=({props:{id,title,body,reactions:{likes}}})=>{
    return(
        <div>
            {id},{title},{likes},{body}
        </div>
    )
}
