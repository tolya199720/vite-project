import {createRoot} from 'react-dom/client'
import './index.css'
import { BrowserRouter,Routes } from "react-router-dom";
import {Route, RouterProvider} from "react-router"
import {router} from "./router/router.tsx"
import {MainLayout} from "./Layouts/MainLayout.tsx";
import {PagePosts} from "./pages/PagePosts.tsx";
import {PageProducts} from "./pages/PageProducts.tsx";
import {PageUsers} from "./pages/PageUsers.tsx";
import {PageComments} from "./pages/PageComments.tsx";

createRoot(document.getElementById('root')!)
    // .render(<RouterProvider router={router}/>);
    .render(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<MainLayout />}>
                    <Route path="PagePosts" element={<PagePosts />} />
                    <Route path="PageProducts" element={<PageProducts />} />
                    <Route path="PageUsers" element={<PageUsers />} />
                    <Route path={'PageComments'} element= {<PageComments/>} />
                </Route>
            </Routes>
        </BrowserRouter>
    );

