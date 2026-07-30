import {useEffect, useState} from "react";
import type {IUser} from "./IUser.tsx";
import type {GetUserFromAPI} from "./GetUserFromAPI.tsx";
import {User} from "./user.tsx"
const url = import.meta.env.VITE_MAIN_URL_DUMMY;


export const Users = () => {
    const [users, SetUsers] = useState<IUser[]>([]);
    useEffect(() => {
        fetch(url)
            .then(res => res.json())
            .then(({users}:GetUserFromAPI) => SetUsers(users));
    }, []);

    return(
        users.map((user: IUser) => (<User props={user} key={user.id}/>))
    )

}
