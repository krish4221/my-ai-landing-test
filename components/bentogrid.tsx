"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Image from "next/image";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function BentoGrid() {
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".grid-item",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".bento-grid",
            start: "top 70%",
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="py-20 px-4 max-w-6xl mx-auto bg-black text-white"
      ref={gridRef}
    >
      <div className="bento-grid grid grid-cols-1 md:grid-cols-[28%_1fr] w-full md:h-[500px] gap-4">
        {/* Left column - 2 items stacked */}
        <div className="grid grid-rows-[334px_160px] gap-4 h-auto md:h-[500px]">
          <div className="grid-item bg-zinc-900 rounded-2xl p-8 hover:bg-zinc-800 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-zinc-700/50 cursor-pointer group">
            <div className="flex items-center h-full justify-center">
              <div className="flex flex-col items-center">
                <Image
                  height={100}
                  width={400}
                  src="/logoipsum2.png"
                  alt="Background decoration"
                  className="w-[112px] h-[184px] object-fill transition-transform duration-300 group-hover:scale-110"
                />
                <p className="text-gray-400 mt-4 text-xs opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  LOGOIPSUM
                </p>
              </div>
            </div>
          </div>
          <div className="grid-item bg-zinc-900 rounded-2xl p-8 hover:bg-zinc-800 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-zinc-700/50 cursor-pointer group">
            <div className="flex justify-center items-center h-full">
              <div className="flex flex-col items-center">
                <Image
                  height={100}
                  width={400}
                  src="/logoipsum3.png"
                  alt="Background decoration"
                  className="object-fill h-[80px] w-[156px] transition-transform duration-300 group-hover:scale-110"
                />
                <p className="text-gray-400 mt-4 text-xs opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  LOGOIPSUM
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right column - 1 item on top, 2 items on bottom */}
        <div className="grid grid-rows-[224px_1fr] gap-4 h-auto md:h-[500px]">
          <div className="grid-item bg-zinc-900 rounded-2xl p-8 hover:bg-zinc-800 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-zinc-700/50 cursor-pointer group">
            <div className="flex items-center justify-center h-full">
              <div className="w-[80%] text-center">
                <Image
                  height={100}
                  width={400}
                  src="/logoipsum.png"
                  alt="Background decoration"
                  className="w-full object-fill transition-transform duration-300 group-hover:scale-110"
                />
                <p className="text-gray-400 mt-4 text-xs group-hover:text-white transition-colors duration-300">
                  LOGOIPSUM
                </p>
              </div>
            </div>
          </div>

          {/* Bottom row - 2 items side by side */}
          <div className="grid grid-cols-1 sm:grid-cols-[60%_40%] gap-4">
            <div className="grid-item h-[250px] md:h-full bg-zinc-900 rounded-2xl p-8 hover:bg-zinc-800 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-zinc-700/50 cursor-pointer group">
              <div className="h-full flex flex-col justify-center items-center w-full">
                <Image
                  height={200}
                  width={400}
                  src="/logoipsum4.png"
                  alt="Background decoration"
                  className="w-[205px] object-fill transition-transform duration-300 group-hover:scale-110"
                />
                <p className="text-gray-400 mt-4 text-xs group-hover:text-white transition-colors duration-300">
                  LOGOIPSUM
                </p>
              </div>
            </div>
            <div className="grid-item h-[250px] md:h-full rounded-2xl bg-zinc-900 p-8 hover:bg-zinc-800 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-zinc-700/50 cursor-pointer group">
              <div className="h-full flex flex-col justify-center items-center w-full">
                <Image
                  height={200}
                  width={400}
                  src="/logoipsum5.png"
                  alt="Background decoration"
                  className="w-[131px] h-[131px] object-fill transition-transform duration-300 group-hover:scale-110"
                />
                <p className="text-gray-400 mt-4 text-xs group-hover:text-white transition-colors duration-300">
                  LOGOIPSUM
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}