import {type FC, useEffect, useState} from "react";

interface IHair {
    color: string;
    type: string;
}
interface ICoordinates {
    lat: number;
    lng: number;
}
interface IAddress {
    address: string;
    city: string;
    state: string;
    stateCode: string;
    postalCode: string;
    coordinates: ICoordinates;
    country: string;
}
interface IBank {
    cardExpire: string;
    cardNumber: string;
    cardType: string;
    currency: string;
    iban: string;
}
interface ICompany {
    department: string;
    name: string;
    title: string;
    address: IAddress;
}
interface ICrypto {
    coin: string;
    wallet: string;
    network: string;
}
interface IUser {
    id: number;
    firstName: string;
    lastName: string;
    maidenName: string;
    age: number;
    gender: string;
    email: string;
    phone: string;
    username: string;
    password: string;
    birthDate: string;
    image: string;
    bloodGroup: string;
    height: number;
    weight: number;
    eyeColor: string;
    hair: IHair;
    ip: string;
    address: IAddress;
    macAddress: string;
    university: string;
    bank: IBank;
    company: ICompany;
    ein: string;
    ssn: string;
    userAgent: string;
    crypto: ICrypto;
    role: string;
}
const url = import.meta.env.VITE_API_POSTS;


type PropsUser ={
    props:IUser
}

const getUsers = async ()=>(await fetch(`${url}/users`).then(res=>res.json()))
const User:FC<PropsUser> = ({props})=>(
    <>
        {JSON.stringify(props)}
    </>
)
export const UsersPage =()=>{
    const [users,Setusers] = useState<IUser[]> ([]);

    useEffect(() => {
        const Date =async()=>{
            const {users} = await getUsers();
            Setusers(users);
        }
        void Date();
    }, []);

    return (
        users.map((user)=>(<User props={user} key={user.id}/>))
    )
}