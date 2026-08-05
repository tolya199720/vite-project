import './App.css'
import {Outlet} from "react-router";
import {MenuComponent} from "./component/menuComponent.tsx";


function App() {



    return(
        <>
            <MenuComponent/>
            <Outlet/>
        </>
    )
}

export default App
