import {useNavigate} from "react-router";

export const Menu =() => {
    const navigate = useNavigate();
    const handleClick  =()=>{
        navigate("/cars")
    }
    const handleClickAdd =()=>{
        navigate("/addcars")
    }

    return (
            <div>
                <button onClick={handleClick}> CarsPage</button>
                <button onClick={handleClickAdd}> AddCars</button>
            </div>
    );
};