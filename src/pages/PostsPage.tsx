export const PostsPage=()=>(
    <>
        </>
)
interface IPost{
    id: number;
    title: string;
    body: string;
    tags: string[];
    reactions:  {
    likes: number;
    dislikes: number; }
    views: number;
    userId: number;

}
type propsPost={
    props:IPost
}