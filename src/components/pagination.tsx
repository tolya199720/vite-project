import {useSearchParams} from "react-router";

export const Pagination = () => {
    const [query, SetQuery] = useSearchParams({page: "1"});

    return (<div>
            <button onClick={() => {
                const pg = Number(query.get("page") ?? 1);
                SetQuery({page: (pg + 1).toString()})
            }}>Next</button>

            <button onClick={() => {
                const pg = Number(query.get("page") ?? 1);
                SetQuery({page: (pg - 1).toString()})
            }}> Turn Back and Next</button>
        </div>
    )
}