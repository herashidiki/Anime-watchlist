import { useState, useEffect } from "react";

import { FaStar } from "react-icons/fa";
import { GiPolarBear } from "react-icons/gi";
import axios from "axios";
interface Anime {
  mal_id: number;
  title: string;
  images: {
    jpg: {
      image_url: string;
    };
  };
  episodes: number;
  score: number;
}

function Land() {
  const [animes, setanimes] = useState<Anime[]>([]);
  const [loading, setloading] = useState(true);

  const endpoint = [
    "https://api.jikan.moe/v4/seasons/upcoming",
    "https://api.jikan.moe/v4/seasons/now",
    "https://api.jikan.moe/v4/top/anime",
  ];

  useEffect(() => {
    const getAnime = async () => {
      const random = endpoint[Math.floor(Math.random() * endpoint.length)];

      try {
        const res = await axios.get(random);
        setanimes(res.data.data);
        console.log(res.data.data);
      } catch (error) {
        console.log("error fetching anime:", error);
      } finally {
        setloading(false);
      }
    };
    getAnime();
  }, []);

  const genres = [
    "Action",
    "Adventure",
    "Comedy",
    "Drama",
    "Fantasy",
    "Horror",
    "Romance",
    "Sci-Fi",
    "Slice of Life",
  ];

  return (
    <div className="section grid grid-cols-1 md:grid-cols-2   bg-gray-900
    
    justify-center">

      {/* Left Section - Intro */}
      <section className="p-8 flex flex-col ">
   

        <div className="flex items-center">
          <GiPolarBear  className="text-white text-2xl  sm:text-3xl md:text-4xl lg:text-5xl "/>
          <h1 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold ">
            Yokai
          </h1>
        </div>
     
 


     <div className="mt-8">
<p className="mb-3 text-lg text-gray-500 md:text-xl dark:text-gray-400">Deliver great service experiences 
  fast - without the complexity of traditional ITSM solutions.Accelerate critical development work and deploy.</p>
<p className="text-gray-500 dark:text-gray-400">Track work across the enterprise through an open, collaborative platform.
   Link issues across Jira and ingest data from other software development tools, 
   so your IT support and operations teams have richer contextual information to rapidly respond to requests, incidents, and changes.</p>

</div>
        <div>

 <div className="flex flex-wrap justify-center gap-3 p-4 mt-6">
      {genres.map((genre) => (
        <button
          key={genre}
          className="px-4 py-2 border border-indigo-900 text-white rounded 
                     bg-transparent hover:bg-gray-500 hover:text-white 
                     transition-transform transform hover:scale-110 duration-300 ease-out shadow-sm hover:shadow-md 
                     text-sm sm:text-base md:text-lg   blink" 
        >
          {genre}
        </button>
      ))}
    </div>



        </div>
      </section>

      {/* Right Section - Anime Cards */}
      <section className="render p-6">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-2xl shadow-md overflow-hidden animate-pulse"
              >
                <div className="w-full aspect-video bg-gray-300"></div>
                <div className="p-3 space-y-2">
                  <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-300 rounded w-1/2"></div>
                  <div className="h-3 bg-gray-300 rounded w-1/3"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          // <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          //   {animes.slice(0, 6).map((anime) => (
          //     <div
          //       key={anime.mal_id}
          //       className="rounded-2xl shadow-md overflow-hidden transform transition duration-300 
          //                  hover:scale-105 hover:shadow-xl active:scale-95 cursor-pointer
          //                   bg-gray-600 grid grid-cols-1 md:grid-cols-2"
          //     >
          //       <img
          //         src={anime.images.jpg.image_url}
          //         alt={anime.title}
          //         className="w-full h-40 object-cover"
          //       />
          //       <div className="p-3">
          //         <h2 className="font-semibold text-lg mb-1">{anime.title}</h2>
          //         <p className="text-sm flex items-center gap-1">
          //           <FaStar className="text-yellow-500" />{" "}
          //           {anime.score ?? "N/A"}
          //         </p>
          //         <p className="text-sm">🎬 {anime.episodes ?? "?"} eps</p>
          //       </div>
          //     </div>
          //   ))}
          // </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2  md:grid-cols-1 gap-6 p-2">
  {animes.slice(0, 4).map((anime) => (
    <div
      key={anime.mal_id}
      className="rounded-2xl shadow-lg overflow-hidden 
                 transform transition duration-300 
                 hover:scale-105 hover:shadow-2xl active:scale-95 cursor-pointer
                 bg-white/10 backdrop-blur-md border border-white/20
                 flex flex-col sm:flex-row "
    >
      {/* Image Section */}
      <img
        src={anime.images.jpg.image_url}
        alt={anime.title}
        className="w-full sm:w-30 md:w-40 h-auto   md:h-40 sm:h-40  object-cover"
      />

      {/* Details Section */}
      <div className="p-4 flex flex-col justify-center flex-1">
        <h2 className="font-bold text-base sm:text-sm md:text-base lg:text-lg text-white mb-1 line-clamp-2">{anime.title}</h2>
        <p className="text-xs md:text-sm ld:text-base  text-gray-200 flex items-center gap-1">
          <FaStar className="text-yellow-400" /> {anime.score ?? "N/A"}
        </p>
        <p className="text-xs sm:text-xs md:text-sm lg:text-base  text-gray-300">🎬 {anime.episodes ?? "?"} eps</p>
      </div>
    </div>
  ))}
</div>
        )}
      </section>
    </div>
  );
}

export default Land;
