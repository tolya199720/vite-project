import {useRickAndMorti} from "../../hook/useRickAndMorti.tsx";
import {useLocation} from "react-router";
import type {ICharacter} from "../Interface/IRick.tsx";

export const CompCarts =() => {
            const id:string = useLocation().state.id

            const singleChar = useRickAndMorti<ICharacter>(`https://rickandmortyapi.com/api/character/${id}`)
    console.log(singleChar && singleChar)
    return (
            <>
                 {singleChar && singleChar.id}
            </>
    );
};