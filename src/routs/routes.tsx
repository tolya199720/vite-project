import {createBrowserRouter} from "react-router";
import {MainLoyout} from "../loyouts/mainLoyout.tsx";
import {Pagination} from "../loyouts/pagination.tsx";
import {ProductsPage} from "../pages/ProductsPage.tsx";

export const routes = createBrowserRouter([{
    path:"/", element:<MainLoyout/>,
    children:[ {path:'', element:<Pagination/>,
        children:[{index: true, element:<ProductsPage/>}]
    }]
}])