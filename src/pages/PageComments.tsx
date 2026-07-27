import {Link} from "react-router-dom";
import {Outlet} from "react-router";

export const PageComments=()=>{
    return(
        <div>
            <Link to={'CommentsJsonpLaceholder'}>Comments</Link>
            <hr/>
            <Outlet/>
        </div>
    )
}