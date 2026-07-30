import {type FC, useEffect, useState} from "react";
import type {IUser} from "./IUser.tsx";
import type {GetFetchRespons} from "./GetFetchRespons.tsx";
import {useNavigate} from "react-router";

const url = import.meta.env.VITE_API_POSTS+'/users';

type Props = {
    props: IUser;
}


const User: FC<Props> = ({props}) => {
    const navig = useNavigate();
    const onButtonClickNavigate = () => (
        navig('/users/' + props.id + '/carts')
    )
    return (
        <>
            <div>
                {props.firstName},{props.id}
            </div>
            {<button onClick={onButtonClickNavigate}> click</button>}
        </>
    )
}


export const UsersComponent = () => {
    const [users, SetUsers] = useState<IUser[]>([])
    useEffect(() => {
        fetch(url)
            .then(res => res.json())
            .then(({users}: GetFetchRespons) => {
                SetUsers(users)
            })
    }, []);
    return (
        <>
            {users.map(user =>(<User props={user} key={user.id}/>))}
        </>
    )
}