import {Outlet, useNavigate} from "react-router";

export const MaimLayout =() => {
    const navigate = useNavigate()
    const form =() => {
        return navigate("/form")
    };
    const users =() => {
        return navigate("/users")
    };

    return (
            <>
                <menu>
                    <ul>
                        <button onClick={form} >form</button>
                        <button onClick={users} >users</button>
                    </ul>
                </menu>
                <Outlet/>
            </>
    );
};