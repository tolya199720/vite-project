import {type FC, useEffect, useState} from "react";

const url ="https://jsonplaceholder.typicode.com/posts";

interface IPost{
    "userId": number,
    "id": number,
    "title": string,
    "body":string,
}

type PropsPost={
    props:IPost;
}
export const PostsJsonPlaceholder =()=>{
    return(
        <>
            {Posts()}
        </>
    )
}

const GetPosts =()=>{
    return fetch(url).then(response => response.json())
}


const Post:FC<PropsPost> =({props})=>(
    <div>
        {props.id}
        {props.title}
        {props.body}
        {props.userId}
    </div>
)

const Posts =()=>{
    const [posts,SetPosts]=useState<IPost[]>([]);

    useEffect(() => {
        const Data = async ()=>{
            SetPosts(await GetPosts())
        }
        void Data();
    }, []);
        return(
            posts.map(post=>(<Post props={post} key={post.id} />))
        )
}
