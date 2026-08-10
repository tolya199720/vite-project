import {RouterProvider,createBrowserRouter} from "react-router";
import{createRoot} from "react-dom/client"
import {MainLayout} from "./servises/layout/MainLayout.tsx";

const routs =createBrowserRouter([{
    path:'/', element:<MainLayout/>
}])

createRoot(document.getElementById("root")!)
 .render(<RouterProvider router={routs} />)
