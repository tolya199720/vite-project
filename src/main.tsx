import {createRoot} from 'react-dom/client'
import './index.css'
import { BrowserRouter,Routes } from "react-router-dom";
import {Route, RouterProvider} from "react-router"
import {Brouter, router} from "./router/router.tsx"


createRoot(document.getElementById('root')!)
    // .render(<RouterProvider router={router}/>);
    .render(Brouter());

