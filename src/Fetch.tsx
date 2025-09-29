import { useState } from "react";


interface Anime {
  mal_id: number;
  title: string;
  episodes:number|null;
  popularity:number | null;
  rating:string |null;

images:{
  jpg:{
    image_url:string;
  }
}
genres:{
  name:string;
}[];
studios:{
  name: string;
}[];
}
function Anime(){
  const[query, setqueery]= useState <string>("")
  const[animelist, setanimelist]= useState<Anime[]>([])


  const serchanime = async () =>{
    const res = await fetch(`https://api.jikan.moe/v4/anime?q=${query}`);
    const Data = await res.json()
    console.log(Data)
    setanimelist(Data.data)
  };


  return(
    <>
    <div className="container">
      <h1>anime finder</h1>
      <div className="search-bar">
        <input type="text"
        placeholder="search your anime"
        value={query}
        onChange={(e) => setqueery(e.target.value)}
        className="search-container"
         />

<button onClick={serchanime}> search</button>





      </div>

<div className="result">
  {animelist.map((item, index) =>(
    <div  key={index}   
    className="anime-card" >
<img src={item.images.jpg.image_url} alt={item.title} />
<h2>{item.title}</h2>
<p> Episodes: {item.episodes ?? "?"}</p>
<p>{item.popularity ?? "?"}</p>
<p>{item.rating}</p>
<p>{item.genres.map((g) =>
  g.name).join(",") || "N/A"}</p>
 <p>{item.studios.map((s) =>
  s.name).join(",") || "N/A"}</p>
    </div>
  ))}
</div>













    </div>
    </>
  )
}

export default Anime;