import type {IComent} from "../MyComponents/IComent.tsx";

const url = import.meta.env.VITE_API_POSTS;

export const fetchComent = async (): Promise<IComent[]> =>{
    return await fetch(url).then(res => res.json())
}