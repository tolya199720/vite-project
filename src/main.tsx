import {createRoot} from "react-dom/client";
import {createBrowserRouter, RouterProvider} from "react-router";
import {Users} from "./components/Users"
import {AuthenticationUser} from "./components/AuthenticationUser.tsx";
import {MainLayout} from "./layout/MainLayout.tsx";
import "./index.css";

const routs = createBrowserRouter([{
    path: '/', element: <MainLayout/>
    , children: [
        {path: "/usetoform", element: <Users/>},
        {path: "/Authentication", element: <AuthenticationUser/>}
    ]

}])
createRoot(document.getElementById("root")!)
    .render(<RouterProvider router={routs}/>)