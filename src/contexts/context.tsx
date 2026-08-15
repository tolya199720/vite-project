import {createContext} from "react"

type MoodType = {
    mood:boolean,
    moodFunction:(obj:boolean)=>void;
}

export const defaultValue={
    mood:true,
    moodFunction:(obj:boolean)=> {
        console.log(obj)
    }
}
export const MoodTheme = createContext<MoodType>(defaultValue)