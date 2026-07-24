import {FetchUser} from "../services/file.tsx";



export const Users = ()=>{
       FetchUser()
         .then(res => res.json())


}