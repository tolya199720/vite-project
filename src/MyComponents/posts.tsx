import type {IPost} from "./post.tsx"
import {Service} from "../services/service.tsx";
import {useState,useEffect} from "react";
import {Post} from "./post.tsx"

export const Posts=()=>{
    const [post,SetPosts]=useState<IPost[]> ([]);

    useEffect(() => {
        async function  loadPosts(){
            const PromisObj =await Service();
             SetPosts(PromisObj.posts);
        }
         loadPosts();
    }, []);

    return(
        <>
            {post.map((post:IPost)=>{return <Post props={post} key={post.id}/>   })}
        </>
    )
}