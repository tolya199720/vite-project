import {useUsersAuth} from "../../hook/useUsersAuth.tsx";
import {Outlet, useNavigate} from "react-router";


export const CompUser =() => {
    const nav = useNavigate()
    const HendleClick=(value:number)=>{
       nav("productAuth",{
         state:{
             id: value
         }
     })
    }

    const [state] = useUsersAuth()
    return (
               <div>
                   {state.map((curent,)=>
                {return <div key={curent.id}> <p >{curent.id},{curent.username}</p> <button onClick={()=>
                {HendleClick(curent.id)}}>product</button></div>})}

                   <Outlet/>

               </div>

    );
};