import {createBrowserRouter, Route} from "react-router";
import {MainLayout} from "../Layouts/MainLayout.tsx";
import {PageComments} from "../pages/PageComments.tsx";
import {PagePosts} from "../pages/PagePosts.tsx";
import {PageProducts} from "../pages/PageProducts.tsx";
import {PageUsers} from "../pages/PageUsers.tsx";
import {BrowserRouter, Routes} from "react-router-dom";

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

export function Brouter(){
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<MainLayout />}>
                    <Route path="PagePosts" element={<PagePosts />} />
                    <Route path="PageProducts" element={<PageProducts />} />
                    <Route path="PageUsers" element={<PageUsers />} />
                    <Route path={'PageComments'} element= {<PageComments/>} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}