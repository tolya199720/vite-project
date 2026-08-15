import {useRickAndMorti} from "../../hook/useRickAndMorti.tsx";
import type { ICharactersResponse} from "../Interface/IRick.tsx";
import {Outlet, useNavigate} from "react-router";
import {useContext} from "react";
import {MoodTheme} from "../../contexts/context.tsx";

export const CompUsers =() => {
    const {mood,moodFunction} = useContext(MoodTheme);



    
    const characters = useRickAndMorti<ICharactersResponse>("https://rickandmortyapi.com/api/character")
    const nav=useNavigate()
    return (
            <div>
                <Outlet/>
                <button onClick={()=>{
                    moodFunction(mood)

                }}>mood  Function </button>
                <p>{mood.toString()}</p>
                {characters && characters.results.map((person) => (
                    <div key={person.id}>
                        <p>{person.id}</p>
                        <p>{person.name}</p>
                        <p>{person.type}</p>
                        <img src={person.image} alt={person.name} />
                        <button onClick={()=>{ nav("carts",{
                                state:{
                                    id: person.id,
                                }
                        })  }}>next!</button>
                    </div>
                ))}
            </div>
    );
};