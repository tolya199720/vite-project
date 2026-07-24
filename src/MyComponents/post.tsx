import type {IPosts} from "./IPosts.tsx"
import type {FC} from "react";


type PPost = {
    props:IPosts;
}

export const Post:FC<PPost> = ({props})=>(
    <div>
        {props.id},{props.body},{props.title},{props.userId}
    </div>
)