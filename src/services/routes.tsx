import {createBrowserRouter} from "react-router";
import {MainLayout} from "../layouts/mainLayout.tsx";
import {UsersPage} from "../page/UsersPage.tsx"

export const routes = createBrowserRouter([{
    path:'/', element:<MainLayout/>,
        children:[
            {path:"users", element:<UsersPage/>}
        ]
}]);