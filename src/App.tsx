import './App.css'
import {getAll} from "./axios/user.service.ts";
import {useEffect} from "react";
//import {NewComponent} from "./components/CurentComponent/NewComponent.tsx";

function App() {

    useEffect(()=>{
        getAll().then(value => console.log(value));
    })

    return(
        <>

        </>
    )
}

export default App
