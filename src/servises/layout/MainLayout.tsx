import {Outlet} from "react-router";
import {useEffect} from "react";
import {GetUser, LogIn, RefreshToken} from "../servisAPI.tsx"
import type {LohInUser} from "../../others/IUser.tsx";

const dataUser:LohInUser ={
    username: 'emilys',
    password: 'emilyspass',
}

export const MainLayout = () => {



    useEffect(() => {
         void LogIn(dataUser);
         GetUser().then(({users}) => console.log(users)).catch( async (reason)=>{
             console.log(reason);
             void await  RefreshToken();
            await  GetUser().then(({users}) => console.log(users));
        })

    }, []);


    return (
        <>
            <div></div>
            <Outlet/>
        </>
    );
};