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
    children:
}

export const UsersJsonpLaceholder = () => {
    const url = "https://jsonplaceholder.typicode.com/users";
    const UsersJsonpLaceholder = async () => {
        const users = await fetch(url).then(res => res.json())

    }

    return (
        UsersJsonpLaceholder()
    )
}