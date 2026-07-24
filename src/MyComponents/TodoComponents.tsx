import {FetchUser} from "../services/file.tsx";
import {useEffect, useState} from "react";
import type {IUser} from "./TodoComponent.tsx";
import TodoComponent from "./TodoComponent.tsx"

export const User = ()=>{

       const [users,setUsers] = useState<IUser [] | null>(null);

       useEffect(() => {
              const FetchAll = async ()=>{
                     const value  = await FetchUser();
                     setUsers(value);
              }

           void   FetchAll();
       }, []);

       return(
           <div>
                  {users && users.map((user)=> <TodoComponent key = {user.id} props={user}/>)}
           </div>
       )


}
