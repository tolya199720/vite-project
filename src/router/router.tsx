import {createBrowserRouter} from "react-router";
// import{Route} from "react-router";
import {MainLayout} from "../Layouts/MainLayout.tsx";
import {PageComments} from "../pages/PageComments.tsx";
import {PagePosts} from "../pages/PagePosts.tsx";
import {PageProducts} from "../pages/PageProducts.tsx";
import {PageUsers} from "../pages/PageUsers.tsx";
// import {BrowserRouter, Routes} from "react-router-dom";
import {UsersJsonpLaceholder} from "../pages/UsersJsonpLaceholder.tsx"
import {UsersDummyJson} from "../pages/UsersDummyJson.tsx";
import {CommentsJsonPlaceholder} from "../pages/CommentsJsonPlaceholder.tsx";
import {PostsJsonPlaceholder} from "../pages/PostsJsonPlaceholder.tsx";
import {PostsDummyJson} from "../pages/PostsDummyJson.tsx";



export const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout/>,
        children:
            [
                {path: '/PageComments', element: <PageComments/>,
                    children:[
                        {path:"CommentsJsonpLaceholder", element: <CommentsJsonPlaceholder/>},
                    ]
                },
                {path: "/PagePosts", element: <PagePosts/>,
                    children:[
                        {path:"jsonplaceholder", element: <PostsJsonPlaceholder/>},
                        {path:"dummyjson", element: <PostsDummyJson/>}
                    ]
                },
                {path: "/PageProducts", element: <PageProducts/>},
                {path: "/PageUsers", element: <PageUsers/>,
                    children:[
                        {path:"jsonplaceholder", element: <UsersJsonpLaceholder/>},
                        {path:"dummyjson", element: <UsersDummyJson/>}
                    ]},
            ]
    }]
)

// export function Brouter(){
//     return(
//         <BrowserRouter>
//             <Routes>
//                 <Route path="/" element={<MainLayout />}>
//                     <Route path="PagePosts" element={<PagePosts />} />
//                     <Route path="PageProducts" element={<PageProducts />} />
//                     <Route path="PageUsers" element={<PageUsers />} />
//                     <Route path={'PageComments'} element= {<PageComments/>} />
//                 </Route>
//             </Routes>
//         </BrowserRouter>
//     )
// }