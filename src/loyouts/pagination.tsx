import {Outlet, useSearchParams} from "react-router";

export const Pagination = () => {
    const [query, SetQuery] = useSearchParams();
    const pg = Number(query.get("pg") ?? 1);

    return (
        <>
            <div>
                <button className="px-5 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 hover:shadow-lg active:scale-95 transition-all duration-200" onClick={() => {
                    SetQuery({
                        pg: (pg + 1).toString()
                    });
                }}>Next
                </button>

                <button className="px-5 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 hover:shadow-lg active:scale-95 transition-all duration-200" onClick={() => {
                    if (pg > 1) {
                        SetQuery({
                            pg: (pg - 1).toString()
                        });
                    }
                }}>back
                </button>
            </div>
            <Outlet/>
        </>
    )
}