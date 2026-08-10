import {Outlet, useNavigate} from "react-router";

export const MainLayout = () => {

    const navigate = useNavigate();

return (
    <div className="grid grid-cols-2">

        <button className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 m-3 "
                onClick={() => navigate("/usetoform")}>Use Form</button>

        <button className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 m-3 "
                onClick={() =>{navigate("/authentication")}}>Authentication</button>
    <Outlet/>
    </div>
)
};
