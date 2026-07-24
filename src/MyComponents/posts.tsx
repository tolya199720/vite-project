import {useState,useEffect} from "react";
import type {IPosts} from "./IPosts.tsx";
import {servise} from "../services/service.tsx";
import {Post} from "./post.tsx";

export const Posts = ()=>{

    const [value, Setvalue] = useState<IPosts[]>([]);

    useEffect(() => {

        async function fetchPosts(){
            const allPosts:IPosts[] = await servise();
            Setvalue(allPosts);
        }
        void fetchPosts();
    }, []);


    return(
            <div>
                {
                    value.map((value)=>(<Post key={value.id} props={value} />))
                }
            </div>
    );
}