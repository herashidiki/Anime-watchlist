import Animebutton, { GradientButton , AnimatedBorderButton} from "./Button";
import { GiBee } from "react-icons/gi";
import { SiProtonvpn } from "react-icons/si";
import { ImNotification } from "react-icons/im";
import { FaArrowRight } from "react-icons/fa";
import { GiAlienBug } from "react-icons/gi";
import { FaPlay, FaVideo, FaRocket, FaTicketAlt } from "react-icons/fa";

function Section() {
  const animeWebsites = [
    "Crunchroll",
    "Funimation",
    "AnimeLab",
    "9Anime",
    "AnimeHeaven",
    "KissAnime",
    "Animedao",
    "RandomAnime",
    "NekoStream",
    "OtakuWorld",
    "MangaFlick",
    "AnimeGalaxy",
    "JikanStream",
    "SenpaiTV",
    "ChibiCorner",
    "BakaAnime",
    "YokaiTV",
  ];

  // const update = ["Ghacta", "pokimenia", "bubbleUp", "HighSource"];

  return (
    <>
      <div className="w-full px-4 md:px-8 py-6 flex flex-col md:flex-row">
        <section className="one">
          <div className="w-full px-4 md:px-8 py-6 flex flex-col md:flex-row gap-6">
            {/* Section 1: Special Launches */}
            <div className="md:w-2/3  rounded-xl p-4 shadow-md flex flex-col">
              <h2 className="text-xl md:text-4xl font-bold mb-4">
                Special Launches
              </h2>
              <h2 className="text-xl md:text-4xl font-bold mb-4">
                free & open source
              </h2>
              <h5 className="inline-flex">
                {" "}
                <span>
                  {" "}
                  <GiBee size={25} />{" "}
                </span>{" "}
                -------
                <GiBee size={20} />
                ----{" "}
                <span className="italic">
                  {" "}
                  <SiProtonvpn /> vpn fireflies
                </span>
              </h5>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae
                quos blanditiis animi velit voluptas officia quia sint, odit in,
                doloremque pariatur eveniet porro quidem? Vitae dolore
                consectetur laboriosam quidem eos? Odio, ipsam earum eum
                pariatur alias ducimus eligendi aut quod natus aperiam quia quas
                quisquam, sapiente qui aspernatur corporis suscipit? Inventore
               
         
              </p>

              <GradientButton>visit the free version</GradientButton>

              <div className="grid  sm:grid-cols-1  md:grid-cols-1          lg:grid-cols-1 gap-4">
                {/* Example Card */}
                <div className="bg-gray-900 rounded-lg shadow p-3">
                  <img
                    src="https://i.pinimg.com/1200x/1d/67/ad/1d67ad0254a29bc33cbf26d8ca876507.jpg"
                    alt="Anime"
                    className="min-w-full object-cover rounded transition-transform duration-500 ease-in-out hover:scale-110"
                  />
                  <h3 className="mt-2 font-semibold">Anime Title</h3>
                  <p className="text-sm text-gray-600">
                    Release info / short description
                  </p>
                </div>
                {/* Repeat cards */}
              </div>
            </div>

            {/* Section 2: Anime Filters / Types */}
            <div className="md:w-3/3 bg-gray-900 rounded-xl p-4 shadow-md flex flex-col">
              <h2 className="text-xl md:text-2xl font-bold mb-4 capitalize">
                all streaming platform in one
              </h2>

              <p className="text-xs  font-bold mb-4 capitalize border-1 border-blue-950 text-white  py-5 px-7 rounded inline-flex gap-1.5 items-center">
                {" "}
                <span className=" text-2xl text-green-800">
                  {" "}
                  <ImNotification />{" "}
                </span>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Eligendi officia qui nam sit nostrum, porro vel ipsa odit cum
                laboriosam, voluptatibus quisquam blanditiis esse, velit debitis
                illum iure nobis sint?
              </p>
              <h2 className="text-xl md:text-2xl font-bold mb-4">Filter by</h2>
              <div className="flex flex-wrap gap-2">
                <div className="flex flex-wrap gap-3 justify-center md:justify-start p-4">
                  {animeWebsites.map((site, index) => (
                    <Animebutton key={index}>
                      {/* You can replace icon for each button individually */}
                      <FaArrowRight /> <span>{site}</span>
                    </Animebutton>
                  ))}
                     
                </div>
                <div className="upcome">
                  <h2 className="text-xl md:text-2xl font-bold mb-4 text-center">
                    upcoming release
                  </h2>
                  <div className="flex flex-wrap gap-4 justify-center p-6">
                    <AnimatedBorderButton>
                      <FaPlay size={16} />
                      <span>Crunchroll</span>
                    </AnimatedBorderButton>
                    <AnimatedBorderButton>
                      <FaVideo size={16} />
                      <span>Funimation</span>
                    </AnimatedBorderButton>
                    <AnimatedBorderButton>
                      <FaTicketAlt size={16} />
                      <span>SenpaiTV</span>
                    </AnimatedBorderButton>
                    <AnimatedBorderButton>
                      <FaRocket size={16} />
                      <span>NekoStream</span>
                    </AnimatedBorderButton>
                       
                  </div>
               

<div className="max-w-sm mx-auto p-6 bg-gray-900 rounded-lg shadow-md text-left">
      {/* Key Points with Icons */}
      <ul className="space-y-4 mb-6">
        <li className="flex items-center">
          <GiAlienBug className="text-blue-600 mr-3 flex-shrink-0" />
          Explore latest anime releases
        </li>
        <li className="flex items-center">
          <GiAlienBug className="text-blue-600 mr-3 flex-shrink-0" />
          Track your favorite series
        </li>
        <li className="flex items-center">
          <GiAlienBug className="text-blue-600 mr-3 flex-shrink-0" />
          Get personalized recommendations
        </li>
      </ul>

      {/* Button */}
      <button className="bg-transparent text-white px-6 py-2 rounded-xs border-1 border-indigo-200 hover:bg-blue-700 transition">
        Get Started
      </button>
    </div>


                </div> 
                {/* Add more buttons as needed */}
              </div>
            </div>
          </div>
        </section>

        <section className="two">
          
        </section>
      </div>
    </>
  );
}

export default Section;
