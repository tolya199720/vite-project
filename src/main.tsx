import  "./index.css";
import {createRoot} from "react-dom/client"
import { createBrowserRouter} from "react-router";
import {RouterProvider} from "react-router/dom";
import {MainLoyout} from "./layout/main-layout.tsx";
import {PageForm} from "./page/page-form.tsx";
import {PagePeople} from "./page/page-people.tsx";

const rout = createBrowserRouter([{
    path:"/", element:<MainLoyout/>,children:[
        {path:"form", element:<PageForm/>},
        {path:"people", element:<PagePeople/>}
    ]
}])


createRoot(document.getElementById("root")!)
    .render(<RouterProvider router={rout} />)

// Створити кастомний  хук,  який буде повертати відповіді з апі і заміняти useState+ useEffect.
//     ендпоінт апі –   аргумент вашого хука. Продумати логіку типізації відповіді.
//
//     Приклад сигнатури:
//
//     useFetch<T>(url)