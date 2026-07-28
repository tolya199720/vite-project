import {type FC, useEffect, useState} from "react";

interface IUser {
    "id": number,
    "firstName": string,
    "lastName": string,
    "maidenName": string,
    "age": number,
    "gender": string,
    "email": string,
    "phone": string,
    "username": string,
    "password": string,
    "birthDate": string,
    "image": string,
    "bloodGroup": string,
    "height": number,
    "weight": number,
    "eyeColor": string,
    "hair": {
        "color": string,
        "type": string
    },
    "ip": string,
    "address":
        {
            "address": string,
            "city": string,
            "state": string,
            "stateCode": string,
            "postalCode": number,
            "coordinates":
                {
                    "lat": number,
                    "lng": number
                },
            "country": string
        },
    "macAddress": string,
    "university": string,
    "bank":
        {
            "cardExpire": string,
            "cardNumber": number,
            "cardType": string,
            "currency": string,
            "iban": string
        },
    "company":
        {
            "department": string,
            "name": string,
            "title": string,
            "address":
                {
                    "address": string,
                    "city": string,
                    "state": string,
                    "stateCode": string,
                    "postalCode": number,
                    "coordinates":
                        {
                            "lat": number,
                            "lng": number
                        },
                    "country": string
                }
        },
    "ein": string,
    "ssn": string,
    "userAgent": string,
    "crypto":
        {
            "coin": string,
            "wallet": string,
            "network": string
        },
    "role": string
}
type PropsUser={
    props:IUser
}
const url ="https://dummyjson.com/users"

const User:FC<PropsUser> =({props}:PropsUser)=>(
    <>
        <div>
            {JSON.stringify(props)}
        </div>
    </>
)
    const getUsers = async ()  =>{
     return await fetch(url) .then(res=>res.json())

}
const Users = ()=> {
    const [users, SetUsers] = useState<IUser[]>([]);
    useEffect(() => {
        const userss = async () => {
            const data = await getUsers();
            console.log(data.users);
            SetUsers(data.users);
        };
        void userss();
    }, []);
    return (
        <>
            {users.map(user => (
                <User key={user.id} props={user}/>
            ))}
        </>
    );
}

export const UsersDummyJson =()=>(
<Users />
)


