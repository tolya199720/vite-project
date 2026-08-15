import "./index.css"
import {createRoot} from "react-dom/client";
import {createBrowserRouter, RouterProvider} from "react-router";
import {MaimLayout} from "./layout/mainlayout.tsx";
import {CompForm} from "./components/authUser/CompForm.tsx";
import {CompUser} from "./components/authUser/CompUser.tsx";
import {CompProductAuth} from "./components/authUser/CompProductAuth.tsx";
import {CompProductIDauth} from "./components/authUser/CompProductIDauth.tsx";
import {CompUsers} from "./components/users/CompUsers.tsx";
import {CompProductID} from "./components/users/CompProductID.tsx";
import {CompCarts} from "./components/users/CompCarts.tsx";
import {CompProducts} from "./components/users/CompProducts.tsx";


const rout = createBrowserRouter([{
    path: "/", element: <MaimLayout/>, children: [

        {
            path: "form", element: <CompForm/>, children: [
                {
                    path: "userAuth", element: <CompUser/>, children: [
                        {
                            path: "productAuth", element: <CompProductAuth/>, children: [
                                {path: "productIDAuth", element: <CompProductIDauth/>}
                            ]
                        }
                    ]
                },
            ]
        },

        {
            path: "users", element: <CompUsers/>, children: [
                {
                    path: "carts", element: <CompCarts/>, children: [
                        {
                            path: "products", element: <CompProducts/>, children: [
                                {path: "productID", element: <CompProductID/>}
                            ]
                        }
                    ]
                }
            ]
        }

    ]
}])

createRoot(document.getElementById("root")!)
    .render(<RouterProvider router={rout}/>);
