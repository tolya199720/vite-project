import {createBrowserRouter} from "react-router";
import {MainLayout} from "../layout/MainLayout.tsx";
import {BasketPage} from "../pages/basketpage.tsx";

export const router = createBrowserRouter([
    {path:'/',element:<MainLayout/>,children:
            [{path :'/basket', element:<BasketPage/>}]
    }])