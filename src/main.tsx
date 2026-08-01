import {createRoot} from "react-dom/client";
import {RouterProvider} from "react-router";
import {routes} from "./routs/routes.tsx";


createRoot(document.getElementById('root')!)
    .render(<RouterProvider router={routes}/>)


