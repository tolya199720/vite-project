import {Outlet} from "react-router";
import {Header} from "../MyComponents/header/Header.tsx";

export const MainLayout = () => {
    return (
        <div>
            <Header/>
            <Outlet></Outlet>
            <footer></footer>
        </div>
    )
}