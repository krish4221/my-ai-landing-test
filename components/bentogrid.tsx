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
      <div className="bento-grid flex flex-col md:flex-row w-full md:h-[500px] gap-4">
        {/* Large item - Left column on desktop, full width on mobile */}
        <div className="w-full md:w-[28%] h-auto md:h-[500px] flex flex-col gap-4 rounded-2xl">
          <div className="grid-item w-full h-[250px] md:h-[334px] bg-zinc-900 rounded-2xl p-8 hover:bg-zinc-800 transition-all duration-300 hover:scale-105 cursor-pointer group">
            <div className="flex items-center h-full justify-center">
              <Image
                height={100}
                width={400}
                src="/logoipsum2.png"
                alt="Background decoration"
                className="w-[112px] h-[184px] object-fill"
              />
            </div>
          </div>
          <div className="grid-item w-full h-[160px] bg-zinc-900 rounded-2xl p-8 hover:bg-zinc-800 transition-all duration-300 hover:scale-105 cursor-pointer group">
            <div className="flex justify-center items-center h-full">
              <Image
                height={100}
                width={400}
                src="/logoipsum3.png"
                alt="Background decoration"
                className="object-fill h-[80px] w-[156px]"
              />
            </div>
          </div>
        </div>

        {/* Right column on desktop, full width on mobile */}
        <div className="w-full md:w-[70%] h-auto md:h-[500px] flex flex-col gap-4">
          <div className="grid-item w-full h-[200px] md:h-[224px] bg-zinc-900 rounded-2xl p-8 hover:bg-zinc-800 transition-all duration-300 hover:scale-105 cursor-pointer group">
            <div className="flex items-center justify-center h-full">
              <div className="w-[80%] text-center">
                <Image
                  height={100}
                  width={400}
                  src="/logoipsum.png"
                  alt="Background decoration"
                  className="w-full object-fill"
                />
                <p className="text-gray-400 mt-4 text-xs group-hover:text-white transition-colors duration-300">
                  LOGOIPSUM
                </p>
              </div>
            </div>
          </div>

          {/* Bottom row - stacks on mobile, side by side on tablet+ */}
          <div className="flex flex-col sm:flex-row w-full gap-4">
            <div className="grid-item w-full sm:w-[60%] h-[250px] md:h-[270px] bg-zinc-900 rounded-2xl p-8 hover:bg-zinc-800 transition-all duration-300 hover:scale-105 cursor-pointer group">
              <div className="h-full flex flex-col justify-center items-center w-full">
                <Image
                  height={200}
                  width={400}
                  src="/logoipsum4.png"
                  alt="Background decoration"
                  className="w-[205px] object-fill"
                />
                <p className="text-gray-400 mt-4 text-xs group-hover:text-white transition-colors duration-300">
                  LOGOIPSUM
                </p>
              </div>
            </div>
            <div className="grid-item w-full sm:w-[40%] h-[250px] md:h-[270px] rounded-2xl bg-zinc-900 p-8 hover:bg-zinc-800 transition-all duration-300 hover:scale-105 cursor-pointer group">
              <div className="h-full flex flex-col justify-center items-center w-full">
                <Image
                  height={200}
                  width={400}
                  src="/logoipsum5.png"
                  alt="Background decoration"
                  className="w-[131px] h-[131px] object-fill"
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