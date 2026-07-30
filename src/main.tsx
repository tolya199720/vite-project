import {createRoot} from 'react-dom/client'
import './index.css'
import {createBrowserRouter, RouterProvider} from "react-router";
import {MainLayout} from "./layout/MainLayout.tsx";
import {UsersPage} from "./pages/UsersPage.tsx";
import {CardPage} from "./pages/cardPage.tsx";

const router = createBrowserRouter([{
    path:'/', element: <MainLayout/>,
    children:[
        {path:'users',element: <UsersPage/>, children:[
                {
                    path:':id/carts', element :<CardPage/>
                }
            ]}
    ]
}])



createRoot(document.getElementById('root')!)
    .render(<RouterProvider router={router}/> );

