import Image from "next/image";
import { ReactNode } from "react";

type CardProps = {
  image: string;
  text: string;
  nav: string;
  children: ReactNode;
};

const Banner = ({ image, text, nav, children }: CardProps) => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-black p-4">
      <div className="flex flex-col md:flex-row bg-[#0B122E] border border-[#1B79F5] rounded-xl p-8 md:p-12 max-w-5xl w-full gap-8 md:gap-16 shadow-2xl">
        <div className="flex flex-col justify-between flex-1 py-2">
          <div>
            <div className="text-5xl md:text-6xl text-white font-serif leading-tight">
              {children}
            </div>
            <p className="text-lg md:text-xl text-gray-300 font-serif italic mt-10 mb-10 max-w-sm leading-snug">
              {text}
            </p>
          </div>
          <a 
            href={nav} 
            className="bg-[#2B7FFF] hover:bg-[#1B65D5] text-white text-center font-bold py-3 px-8 rounded-lg w-fit transition-colors"
          >
            Kunjungi situs
          </a>
        </div>
        <div className="flex-1 relative w-full aspect-4/5 md:aspect-auto md:min-h-125">
          <Image
            src={image}
            alt="Banner graphic"
            fill
            className="rounded-lg object-cover"
          />
        </div>

      </div>
    </div>
  );
};

export default Banner;