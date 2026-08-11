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
            <div className="flex  items-center justify-center">
                <button onClick={handleClick} className="rounded border px-4 py-2 hover:bg-gray-100"> CarsPage</button>
                <button onClick={handleClickAdd} className="rounded border px-4 py-2 hover:bg-gray-100" > AddCars</button>
            </div>
    );
};