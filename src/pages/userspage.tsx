import {Users} from "../components/Users/users.tsx"
import {useSearchParams} from "react-router";


export const UsersPage = () => {

    const [query, SetQuery] = useSearchParams({pg: '1'});

    return (
        <>


            <button
                className="border-2 m-2 p-1"
                onClick={() => {
                    const pg = Number(query.get('pg') ?? 1);

                    SetQuery({ pg: String(pg + 30) });
                }}
            >
                next
            </button>

            <button
                className="border-2 m-2 p-1"
                onClick={() => {
                    const pg = Number(query.get('pg') ?? 1);

                    if (pg > 1) {
                        SetQuery({ pg: String(pg - 30) });
                    }
                }}
            >
                previous
            </button>

            <Users />
        </>
    );
}