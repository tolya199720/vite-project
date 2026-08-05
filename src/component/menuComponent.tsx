import {Link} from "react-router";

export const MenuComponent =() => {
    return (
            <>
                <Link to={"cars"}>cars </Link>
                <Link to={"/cars/create"}>cars Add</Link>
            </>
    );
};