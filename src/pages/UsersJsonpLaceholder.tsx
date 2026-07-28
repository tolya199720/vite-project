import {type FC, type ReactNode, useEffect, useState} from "react";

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
const Purcel:FC<PropsUser>=({props}:PropsUser)=>{
    return(
        <>
            <h3>{props.id}:{props.name}</h3>
            <p>{JSON.stringify(props)}</p>
        </>
    )
}


const UsersJson=  ()  =>{
    const [users,SetUsers] = useState <IUsers[]> ([]);
    useEffect(() => {
       const replyFetch =async ()=>{
        const name =  await fetch("https://jsonplaceholder.typicode.com/users")
                            .then(res =>res.json())
           SetUsers(name);
       }
        replyFetch()
    }, []);

    return (<>
        {users.map(user => (
            <Purcel key={user.id} props={user}>
                {user.name}
            </Purcel>
        ))}
    </>)
}


export const UsersJsonpLaceholder =  () => (
            <div>{UsersJson()}</div>)



