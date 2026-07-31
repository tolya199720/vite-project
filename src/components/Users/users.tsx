import {useEffect, useState} from "react";
import type {IUser} from "./IUser.tsx";
import type {GetUserFromAPI} from "./GetUserFromAPI.tsx";
import {User} from "./user.tsx"
import {useSearchParams} from "react-router";

export const Users = () => {
    const [users, SetUsers] = useState<IUser[]>([]);
    const [query] = useSearchParams();

    useEffect(() => {
        const pg = query.get('pg');
        fetch(`https://dummyjson.com/users?skip=${pg}&limit=30`)
            .then(res => res.json())
            .then(({users}:GetUserFromAPI) => SetUsers(users));
    }, [query]);

    return(
        users.map((user: IUser) => (<User props={user} key={user.id}/>))
    )

}
