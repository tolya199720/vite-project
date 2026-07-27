import {createBrowserRouter} from "react-router";
import {MainLayout} from "../Layouts/MainLayout.tsx";
import {PageComments} from "../pages/PageComments.tsx";
import {PagePosts} from "../pages/PagePosts.tsx";
import {PageProducts} from "../pages/PageProducts.tsx";
import {PageUsers} from "../pages/PageUsers.tsx";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout/>,
        children:
            [
                {path: '/PageComments', element: <PageComments/>},
                {path: "/PagePosts", element: <PagePosts/>},
                {path: "/PageProducts", element: <PageProducts/>},
                {path: "/PageUsers", element: <PageUsers/>},
            ]
    }]
)
