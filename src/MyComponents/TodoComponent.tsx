import type {FC} from "react";

export interface IUser {
    userId: number,
    id: number,
    title: string,
    completed: boolean
}

export interface UserProps{
    props:IUser;
}




 const TodoComponent:FC<UserProps> = ({props})=>{
    return(
        <div>
            {props.userId},{props.id},{props.title},{props.completed}
        </div>
    )


}

export default TodoComponent;