import {Link} from "react-router-dom";

export const Header = ()=>
{
    return(
        <nav>
            <Link to="/PageUsers">  Users </Link>
            <Link to="/PageComments">  Comments </Link>
            <Link to="/PagePosts">  Posts </Link>
            <Link to="/PageProducts"> Products </Link>
            <hr/>
        </nav>
    )
}