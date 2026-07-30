import {useNavigate} from "react-router";
import {useEffect, useState} from "react";
import type {IUser} from "./IUser.tsx";
const url = import.meta.env.MAIN_URL_DUMMY;
const Users =()=>{
    const navigate = useNavigate();
    const [users,SetUsers] = useState<IUser[]> ([]);
    useEffect(() => {
        fetch(url)
            .then(res => res.json())
            .then({users}=> SetUsers(users));
    }, []);


}
