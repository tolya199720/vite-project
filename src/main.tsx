import {createRoot} from "react-dom/client";
import {createBrowserRouter, RouterProvider} from "react-router";
import App from "./App.tsx";
import {MainLayout} from "./maynLayout/maynLayout.tsx";

const routs= createBrowserRouter([{
    path:"/", element:<App/>,children:
        [{path:"/cars", element:<MainLayout/>}

        ]
}])

createRoot(document.getElementById("root")!)
    .render(<RouterProvider router={routs}/>)


