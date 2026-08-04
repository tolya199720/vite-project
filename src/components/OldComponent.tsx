import {type ChangeEvent, useState} from "react";
import type { SubmitEvent } from "react";


interface FormProps {
    user:string,
    password:string
}

export const FormComponent= ()=>{
    const [formState,SetFormState] =useState<FormProps>({
        user:"sd",
        password:'dv'
    })

    const Sub =(e:SubmitEvent<HTMLFormElement>)=>{
        e.preventDefault();
    }

    const Changer =(e:ChangeEvent<HTMLInputElement> )=>{
        const input = e.target as HTMLInputElement;
        SetFormState({...formState,[input.name]:input.value});
        console.log(formState);
    }

    return(
        <>
            <form action="" onSubmit={Sub}>
                <input type="text" name={"user"} value={formState.user} onChange={Changer}/>
                <input type="text" name={"password"} value={formState.password} onChange={Changer}/>
                <button>send</button>
            </form>
        </>
    )
}