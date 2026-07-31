import type {FC} from "react";
import type {IUser} from "./IUser.tsx";

type propsType={
    props:IUser;
}

export const UserComponent:FC<propsType> =({props})=>(
    <div>
        {props.id}: {props.firstName} {props.lastName}
    </div>
)