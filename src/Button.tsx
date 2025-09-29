import  type { ReactNode } from "react";
import { FaArrowRight } from "react-icons/fa";

// ✅ GradientButton
export function GradientButton({ children }: { children?: ReactNode }) {
  return (
    <div className="flex justify-center sm:justify-start ml-2 sm:ml-6 mt-4">
      <button
        className="  btn px-3 sm:px-4 py-2 flex items-center gap-2 
        text-xs sm:text-sm md:text-base font-bold
        hover:opacity-90 transition-all duration-300"
      >
        <FaArrowRight className="text-sm sm:text-base md:text-lg" />
        <span className="truncate sm:whitespace-normal capitalize">
          {children}
        </span>
      </button>
    </div>
  );
}

// ✅ Otherbtn
export function Otherbtn({ children }: { children?: ReactNode }) {
  return (
    <div className="flex  gap-3 ml-9">
      <button className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group
       bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800">
        <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
          {children}
        </span>
      </button>

      <button className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group
       bg-gradient-to-br from-gray-600 to-blue-600 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800">
        <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
          stream now
        </span>
      </button>
    </div>
  );
}

// ✅ Animebutton
export default function Animebutton({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <button
      className={`flex items-center gap-2 px-4 py-2 rounded-full border-1 text-white font-medium text-sm transform transition-transform hover:scale-110
      hover:shadow-lg ${className}`}
    >
      {children}
    </button>
  );
}

// ✅ AnimatedBorderButton
export function AnimatedBorderButton({ children }: { children?: ReactNode }) {
  return (
    <button className="release-btn">
      <span className="release-border"></span>
      <span className="release-inner">{children}</span>
    </button>
  );
}