import type {FC, ReactNode} from "react";

interface IUsers {

    "id": number,
    "name": string,
    "username": string,
    "email": string,
    "address": {
        "street": string,
        "suite": string,
        "city": string,
        "zipcode": string,
        "geo": {
            "lat": number,
            "lng": number
        }
    },
    "phone": string,
    "website": string,
    "company": {
        "name": string,
        "catchPhrase": string,
        "bs": string
    }
}

type PropsUser ={
    props:IUsers;
    children:ReactNode;
}
const UsersJson= async () :Promise<PropsUser[]> =>{
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    return await response.json();
}

const User = ()=>{
    const user = UsersJson();

}

export const UsersJsonpLaceholder = async () => {


    return(
        <>
            {}
        </>
    )
}

