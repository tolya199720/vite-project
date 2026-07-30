import {createBrowserRouter} from "react-router";
import {MainLayout} from "../layout/MainLayout.tsx";
import {BasketPage} from "../pages/basketpage.tsx";
import {UsersPage} from "../pages/userspage.tsx";

export const router = createBrowserRouter([
    {path:'/',element:<MainLayout/>,children:[
            {index: true, element:<UsersPage/>},
            {path :'/basket/:id', element:<BasketPage/>}]
    }])