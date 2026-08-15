import {GetUsersAuth} from "../api/axios.tsx";
import {useEffect, useState} from "react";
import type {IUser} from "../components/Interface/AuthInterface.tsx";

export const useUsersAuth  = ()=>{
    const [state,SetState] = useState<IUser[]>([]);

    useEffect(() => {
        GetUsersAuth()
            .then(data => {
                SetState(data.users);
            })

    }, []);

    return [state,SetState]as const;
}