 const urlRik = import.meta.env.VITE_API_URL_RIKANDMORTI;

export const fetchRick = async ()=>{
      return await fetch(urlRik)
           .then((res) => res.json())


};

