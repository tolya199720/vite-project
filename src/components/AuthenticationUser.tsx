import {useEffect, useState} from "react";
import { GetUserPagination} from "../servises/servisAPI.tsx";
import type {IUser} from "../type-interface/IUser.tsx";
import {useSearchParams} from "react-router";


export const AuthenticationUser = () => {
    const [users, setUsers] = useState<IUser[]>([]);

    const [pagination, setPagination] = useSearchParams({
        skip: "0",
        limit: "30"
    });

    useEffect(() => {
        const skip = Number(pagination.get("skip") ?? 0);


        GetUserPagination(skip)
            .then(data => setUsers(data))
            .catch(error => console.log(error));

    }, [pagination]);

    // ф-ція для кнопки вперед
    const next = () => {
        const skip = Number(pagination.get("skip") ?? 0);
        setPagination({
            skip: (skip + 30).toString(),
            limit: "30"
        });
    };
    // ф-ція для кнопки назад
    const back = () => {
        const skip = Number(pagination.get("skip") ?? 0);
        if (skip >= 30) {
            setPagination({
                skip: (skip - 30).toString(),
                limit: "30"
            });
        }
    };

    return (
        <>
            <button onClick={next} className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 m-3 ">next</button>
            <button onClick={back} className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 m-3 ">back</button>

            {users.map(user => (<div  key={user.id}>{user.id}, {user.firstName}, {user.lastName}</div>))}
        </>
    );
};