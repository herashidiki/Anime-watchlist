import { FaLinkedin, FaGithub } from "react-icons/fa";
import { HiMail } from "react-icons/hi";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-950 via-gray-900 to-slate-600 text-white py-12 px-6 mt-16 font-poppins">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Left Section - About */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-3">
          <img
            src="https://i.pinimg.com/736x/7d/97/77/7d9777f0100f843f18c198a8cfab796e.jpg"
            alt="piomom"
            className="w-24 h-24 object-contain mb-3 rounded-full border-2 border-white shadow-lg"
          />
          <h2 className="text-2xl font-bold">✨ Nilufer ✨</h2>
          <p className="text-gray-300 text-sm">
            Frontend developer & content creator. Crafting beautiful web
            experiences 🚀
          </p>
        </div>

        {/* Middle Section - Quick Links */}
        <div className="flex flex-col items-center gap-3">
          <h3 className="text-lg font-semibold">Quick Links</h3>
          <nav className="flex flex-col gap-2 text-gray-300">
            <a href="#home" className="hover:text-blue-400 transition">
              Home
            </a>
            <a href="#about" className="hover:text-blue-400 transition">
              About
            </a>
            <a href="#services" className="hover:text-blue-400 transition">
              Services
            </a>
            <a href="#projects" className="hover:text-blue-400 transition">
              Projects
            </a>
            <a href="#contact" className="hover:text-blue-400 transition">
              Contact
            </a>
          </nav>
        </div>

        {/* Right Section - Social */}
        <div className="flex flex-col items-center md:items-end gap-4">
          <h3 className="text-lg font-semibold">Connect with me</h3>
          <div className="flex gap-6 text-3xl">
            <a
              href="https://linkedin.com/in/nilufer-khatoon-3156a0373"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/herashidiki"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-400 transition"
            >
              <FaGithub />
            </a>
            <a
              href="mailto:niluferkatoon44@gmail.com"
              className="hover:text-red-400 transition"
              target="_blank"
              rel="noopener noreferrer"
            >
              <HiMail />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="text-center text-sm text-gray-400 mt-10">
        © {new Date().getFullYear()} Nilufer. All rights reserved.
      </div>
    </footer>
  );
}