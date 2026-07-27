import {Link} from "react-router-dom";
import {Outlet} from "react-router";

export const PagePosts=()=>{

    return(
        <div>
            <Link to={'jsonplaceholder' }>Jsonplaceholder </Link>
            <Link to={'dummyjson' }> Dummyjson</Link>
            <hr/>
            <Outlet/>
        </div>
    )
}