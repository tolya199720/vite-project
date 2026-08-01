import {useEffect, useState} from "react";
import {useSearchParams} from "react-router";
import {getUsers} from "../services/api.service.tsx";
import type {IUser} from "./IUser.tsx";
import type {IUsersResponse} from "./IUsersResponse.tsx";
import {UserComponent} from "./userComponent.tsx"

export const UsersComponent = () => {
    const [usersPage, SetUsersPage] = useState<IUser[]> ([]);
    const[query] = useSearchParams();

    useEffect(() => {

           const page = (query.get("page")?? "1");
        getUsers(page).then(({users}:IUsersResponse)=>SetUsersPage(users))
    }, [query]);

    return(
        usersPage.map((user)=>{return <UserComponent props={user} key={user.id}/>})
    )
}