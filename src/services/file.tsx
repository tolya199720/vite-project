const url = import.meta.env.VITE_API_USER;

export const FetchUser =async ()=>{
      return ( fetch(url)
               .then(res => res.json())
          )
}
