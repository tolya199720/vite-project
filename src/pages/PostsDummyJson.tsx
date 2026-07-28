import {type FC, useEffect, useState} from "react";

export const PostsDummyJson = () => {
    return (
        <div>{Posts()}</div>
    )
}

const url = "https://dummyjson.com/posts";

interface IPost {
    id: number;
    title: string;
    body: string;
    tags: string[];
    reactions: {
        likes: number;
        dislikes: number;
    };
    views: number;
    userId: number;
}

type PropsPost = {
    props: IPost;
}

const Post:FC<PropsPost> =({props})=>(
    <div>
        {JSON.stringify(props)}
    </div>
)


const Posts = () => {
    const [posts, SetPosts] = useState <IPost[]> ([]);
    const GetPost = async () => {
       return    fetch(url).then(res => res.json())
    }

    useEffect(() => {

        const data = async () => {
            const {posts} = await GetPost();
            SetPosts(posts);
        }
        void data();

    }, []);
    return (
        posts.map(post => (<Post key={post.id} props={post} />))
    )
}