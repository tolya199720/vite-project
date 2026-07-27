import {Link} from "react-router-dom";
import {Outlet} from "react-router";

export const PageUsers=()=>{
    return(
        <div>
        <Link to={"jsonplaceholder"}>jsonplaceholder </Link>
        <Link to={"dummyjson"}> dummyjson </Link>
            <hr/>
        <Outlet/>
        </div>
    )
};