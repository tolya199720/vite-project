import {Outlet} from "react-router";
import {Menu} from "../component/Menu.tsx";

export const MainLoyout =() => {
    return (
            <>
                <Menu/>
                <Outlet/>
            </>
    );
};