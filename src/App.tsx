// import './App.css'


import {defaultValue, MoodTheme} from "./contexts/context.tsx";
import {CompForm} from "./components/authUser/CompForm.tsx";
import {CompUsers} from "./components/users/CompUsers.tsx";
import {useState} from "react";

export function App() {

const [mood,setMood] =useState<boolean>(defaultValue.mood)

    return(
        <>
            <MoodTheme.Provider value={{
                mood:mood,
                moodFunction: (obj: boolean) => {
                    setMood(!obj);
                    console.log(obj);
                }
            }}>

                <CompForm/>
                <CompUsers/>

            </MoodTheme.Provider>

        </>
    )
}

export default App
