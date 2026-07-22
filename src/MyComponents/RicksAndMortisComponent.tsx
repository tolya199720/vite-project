import {useEffect, useState} from "react";
import {RickAndMortiComponent} from "./RickAndMortiComponent.tsx";
import type {Icharacters} from "./ICourses.ts";
import {fetchRick} from "../services/file.tsx";

export const RicksAndMortisComponent =()=>{
     const [characters, setCharacters] = useState<Icharacters[]>([])
    useEffect(() => {
        const fatchAll = async ()=>{
            const res = await fetchRick();
            setCharacters(res.results);
        }
        fatchAll();
    }, []);
     return  (
         characters.map((character) => <RickAndMortiComponent props={character} key={character.id} >
             children
         </RickAndMortiComponent>)
    )
}

