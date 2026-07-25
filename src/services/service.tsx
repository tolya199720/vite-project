const url = import.meta.env.VITE_API_POSTS;

export const Service = async ()=>{
   return await fetch(url).then(res => res.json())
}