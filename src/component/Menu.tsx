import {useNavigate} from "react-router";

export const Menu =() => {
    const navigate = useNavigate();
    const handleClick  =()=>{
        navigate("/CarsPage")
    }
    const handleClickAdd =()=>{
        navigate("/addcars")
    }

    return (
            <div>
                <button onClick={handleClick}> </button>
                <button onClick={handleClickAdd}> </button>
            </div>
    );
};