import {createRoot} from "react-dom/client";
import App from "./App.tsx";
import {createBrowserRouter, RouterProvider} from "react-router";
import {Cars} from "./page/PageCars.tsx"
import {AddCars} from "./page/PageCarsCreate.tsx";

const rout = createBrowserRouter([{
    path:'/', element:<App/>,children:[
        {path:"/cars", element:<Cars/> },
        {path:"/cars/create", element:<AddCars/> }
    ]

}])

createRoot(document.getElementById('root')!)
    .render(<RouterProvider router={rout}/>)


