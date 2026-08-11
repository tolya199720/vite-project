import {createRoot} from "react-dom/client";
import {createBrowserRouter, RouterProvider} from "react-router";
import {MainLoyout} from "./loyouts/MainLoyout.tsx";
import {CarsPage} from "./page/carsPage.tsx";
import {AddCarsPage} from "./page/AddCarsPage.tsx";
import "./index.css";

const routs= createBrowserRouter([{
    path:'/', element:<MainLoyout/>,children:[
        {path:"/cars",element:<CarsPage/>},
        {path:"/addcars",element:<AddCarsPage/>}
    ]
}])

createRoot(document.getElementById("root")!)
.render(<RouterProvider router={routs}/>)