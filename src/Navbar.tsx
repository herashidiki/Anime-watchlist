




import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { RiGameFill } from "react-icons/ri";
import { IoGameControllerSharp } from "react-icons/io5";
import { FaGithubAlt } from "react-icons/fa";
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white px-6 py-3 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo / Brand */}
        <h1 className="text-xl font-bold">YOKAI</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-14 group ">
          <li className="transition-transform duration-500   ease-in-out      group-hover:translate-y-2 hover:-translate-y-1">
     
            <a href="#" className="hover:text-gray-300 px-3">    

                Docummentation</a>  
          <span className="border px-2 py-1 rounded">v4</span></li>
          <li className="transition-transform duration-500   ease-in-out group-hover:translate-y-2 hover:-translate-y-1"><a href="#" className="hover:text-gray-300">Features</a></li>
          <li className="transition-transform duration-500   ease-in-out              group-hover:translate-y-2 hover:-translate-y-1"><a href="#" className="hover:text-gray-300">How it works</a></li>
          <li className="transition-transform duration-500   ease-in-out              group-hover:translate-y-2 hover:-translate-y-1"><a href="#" className="hover:text-gray-300">Showcase</a></li>

                <IoGameControllerSharp className="w-8 h-8 transition-transform duration-500 ease-in-out hover:scale-110 active:scale-95" />

          <FaGithubAlt className="w-7 h-7 transition-transform duration-500 ease-in-out hover:scale-110 active:scale-95" />
          
          <RiGameFill  className="w-6 h-6 transition-transform duration-500 ease-in-out hover:scale-110 active:scale-95"  />

        </ul>

        {/* Mobile Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden focus:outline-none"
        >
          {isOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6 " />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <ul className="md:hidden mt-3 space-y-2 group bg-gray-800 rounded-lg p-4">
          <li className="transition-transform duration-500 group-hover:-translate-y-1 hover:translate-y-0"><a href="#" className="block hover:text-gray-300 ">Home</a></li>
          <li className="transition-transform duration-300 group-hover:-translate-y-1 hover:translate-y-0"><a href="#" className="block hover:text-gray-300">About</a></li>
          <li className="transition-transform duration-300 group-hover:-translate-y-1 hover:translate-y-0"><a href="#" className="block hover:text-gray-300">Services</a></li>
          <li className="transition-transform duration-500 group-hover:-translate-y-1 hover:translate-y-0"><a href="#" className="block hover:text-gray-300">Contact</a></li>
          <li className="transition-transform duration-500 group-hover:-translate-y-1 hover:translate-y-0"><a href="#" className="block hover:text-gray-300">info</a></li>
          <li className="transition-transform duration-500 group-hover:-translate-y-1 hover:translate-y-0"><a href="#" className="block hover:text-gray-300">latest realse</a></li>

        </ul>
      )}
    </nav>
  );
}