
import type { ReactNode } from "react";
import  { useState, useEffect } from "react";





// ✅ AutoTypeBanner
export function AutoTypeBanner({
  children,
  text = "https://yokai.com",
  typingSpeed = 120,
  pauseBeforeErase = 1400,
  loop = true,
  className = "w-full flex justify-center sm:justify-end items-center",
}: {
  children?: ReactNode;
  text?: string;
  typingSpeed?: number;
  pauseBeforeErase?: number;
  loop?: boolean;
  className?: string;
}) {
  const finalText = (children ? String(children) : text);

  const [displayed, setDisplayed] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    // ✅ Declare timer type for TypeScript
    let timer: ReturnType<typeof setTimeout>;

    const handleTyping = () => {
      if (!isDeleting) {
        if (index < finalText.length) {
          setDisplayed(finalText.slice(0, index + 1));
          setIndex((i) => i + 1);
          timer = setTimeout(handleTyping, typingSpeed);
        } else {
          if (loop) {
            timer = setTimeout(() => {
              setIsDeleting(true);
              setIndex((i) => i - 1);
              handleTyping();
            }, pauseBeforeErase);
          }
        }
      } else {
        if (index > 0) {
          setDisplayed(finalText.slice(0, index - 1));
          setIndex((i) => i - 1);
          timer = setTimeout(handleTyping, Math.max(40, typingSpeed / 2));
        } else {
          setIsDeleting(false);
          if (loop) timer = setTimeout(handleTyping, 250);
        }
      }
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [index, isDeleting, finalText, typingSpeed, pauseBeforeErase, loop]);

  return (
    <div className={className}>
      <span className="border border-green-700 text-green-600 rounded px-2 py-0.5 text-xs sm:text-sm md:text-base xl:text-lg">
        Get
      </span>
      <div className="inline-flex items-center gap-2 px-2 sm:px-4">
        <div className="text-xs sm:text-sm md:text-base xl:text-lg font-normal tracking-wider">
          <span className="inline-block">{displayed}</span>
          <span className="ml-1 animate-pulse">|</span>
        </div>
      </div>
    </div>
  );
}

// ✅ ScrollingBanner
export function ScrollingBanner({ children }: { children?: ReactNode }) {
  return (
    <div className="scroll-container w-full bg-transparent py-2 overflow-hidden">
      <div className="scroll-content text-xs sm:text-sm md:text-lg xl:text-xl font-medium text-white">
        {Array(20)
          .fill(children || "yokai.com")
          .map((text, i) => (
            <span key={i} className="mx-6">
              {text}
            </span>
          ))}
      </div>
    </div>
  );
}