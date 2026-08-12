import {useState,useEffect} from "react";

export const useMyHook =<T,>(url:string,def:T)=> {
    const [values,setvalues] = useState<T>(def)

    useEffect(()=>{
        fetch(url).then(res => res.json()).then(res=>setvalues(res))
},[])

    return( values )

};