"use client";
import { useEffect, useRef, useState } from "react";

export default function AILandingPage() {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const scrollTextRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  const [isScrollTextVisible, setIsScrollTextVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 80;
      const y = (clientY / innerHeight - 0.5) * 80;
      setMousePosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsScrollTextVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (scrollTextRef.current) {
      observer.observe(scrollTextRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="min-h-screen bg-black text-white overflow-x-hidden"
      ref={heroRef}
    >
      {/* Hero Section */}
       <section className="relative min-h-screen md:min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated SVG Circles */}
        <div className="absolute inset-0 flex items-end justify-center pointer-events-none overflow-hidden">
          <div className="relative w-full h-full md:h-full min-h-screen md:min-h-screen flex items-end justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="1440"
              height="643"
              fill="none"
              viewBox="0 0 1440 643"
              className="w-full h-auto max-w-[1440px]"
              style={{
                minHeight: "70%",
              }}
              preserveAspectRatio="xMidYMax slice"
            >
              <g clipPath="url(#a)">
                {/* Largest circle - slowest animation */}
                <circle
                  cx="740.5"
                  cy="874.5"
                  r="874"
                  fill="#55009F"
                  stroke="#B056FF"
                  className={`transition-all duration-[2000ms] ease-out ${
                    isLoaded ? "opacity-10 scale-100" : "opacity-0 scale-0"
                  }`}
                  style={{
                    transformOrigin: "740.5px 874.5px",
                    transitionDelay: "1000ms",
                    transform: `translate(${mousePosition.x * 0.1}px, ${
                      mousePosition.y * 0.1
                    }px)`,
                  }}
                />

                {/* Second largest circle */}
                <circle
                  cx="740.5"
                  cy="874.5"
                  r="654.5"
                  fill="#55009F"
                  className={`transition-all duration-[1800ms] ease-out ${
                    isLoaded ? "opacity-30 scale-100" : "opacity-0 scale-0"
                  }`}
                  style={{
                    transformOrigin: "740.5px 874.5px",
                    transitionDelay: "800ms",
                    transform: `translate(${mousePosition.x * 0.2}px, ${
                      mousePosition.y * 0.2
                    }px)`,
                  }}
                />

                {/* Third circle */}
                <circle
                  cx="740.5"
                  cy="874.5"
                  r="575.5"
                  fill="#55009F"
                  className={`transition-all duration-[1600ms] ease-out ${
                    isLoaded ? "opacity-50 scale-100" : "opacity-0 scale-0"
                  }`}
                  style={{
                    transformOrigin: "740.5px 874.5px",
                    transitionDelay: "600ms",
                    transform: `translate(${mousePosition.x * 0.3}px, ${
                      mousePosition.y * 0.3
                    }px)`,
                  }}
                />

                {/* Fourth circle */}
                <circle
                  cx="740.5"
                  cy="840.5"
                  r="463.5"
                  fill="#55009F"
                  className={`transition-all duration-[1400ms] ease-out ${
                    isLoaded ? "opacity-60 scale-100" : "opacity-0 scale-0"
                  }`}
                  style={{
                    transformOrigin: "740.5px 840.5px",
                    transitionDelay: "400ms",
                    transform: `translate(${mousePosition.x * 0.4}px, ${
                      mousePosition.y * 0.4
                    }px)`,
                  }}
                />

                {/* Fifth circle */}
                <circle
                  cx="740.5"
                  cy="781.5"
                  r="333.5"
                  fill="#55009F"
                  className={`transition-all duration-[1200ms] ease-out ${
                    isLoaded ? "opacity-80 scale-100" : "opacity-0 scale-0"
                  }`}
                  style={{
                    transformOrigin: "740.5px 781.5px",
                    transitionDelay: "200ms",
                    transform: `translate(${mousePosition.x * 0.5}px, ${
                      mousePosition.y * 0.5
                    }px)`,
                  }}
                />

                {/* Sixth circle */}
                <circle
                  cx="740.5"
                  cy="715.5"
                  r="197.5"
                  fill="#5B00AA"
                  className={`transition-all duration-[1000ms] ease-out ${
                    isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-0"
                  }`}
                  style={{
                    transformOrigin: "740.5px 715.5px",
                    transitionDelay: "100ms",
                    transform: `translate(${mousePosition.x * 0.6}px, ${
                      mousePosition.y * 0.6
                    }px)`,
                  }}
                />

                {/* White glow circle - fastest movement */}
                <g filter="url(#b)">
                  <circle
                    cx="752"
                    cy="677"
                    r="183"
                    fill="#fff"
                    className={`transition-all duration-[800ms] ease-out ${
                      isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-0"
                    }`}
                    style={{
                      transformOrigin: "752px 677px",
                      transitionDelay: "0ms",
                      transform: `translate(${mousePosition.x * 0.8}px, ${
                        mousePosition.y * 0.8
                      }px)`,
                    }}
                  />
                </g>

                {/* Purple accent circle */}
                <g filter="url(#c)">
                  <circle
                    cx="1032.5"
                    cy="689.5"
                    r="212.5"
                    fill="#C583FF"
                    className={`transition-all duration-[1000ms] ease-out ${
                      isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-0"
                    }`}
                    style={{
                      transformOrigin: "1032.5px 689.5px",
                      transitionDelay: "200ms",
                      transform: `translate(${mousePosition.x * 0.7}px, ${
                        mousePosition.y * 0.7
                      }px)`,
                    }}
                  />
                </g>
              </g>
              <defs>
                <filter
                  id="b"
                  width="966"
                  height="966"
                  x="269"
                  y="194"
                  colorInterpolationFilters="sRGB"
                  filterUnits="userSpaceOnUse"
                >
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feBlend
                    in="SourceGraphic"
                    in2="BackgroundImageFix"
                    result="shape"
                  />
                  <feGaussianBlur
                    result="effect1_foregroundBlur_1_3"
                    stdDeviation="150"
                  />
                </filter>
                <filter
                  id="c"
                  width="1139.6"
                  height="1139.6"
                  x="462.7"
                  y="119.7"
                  colorInterpolationFilters="sRGB"
                  filterUnits="userSpaceOnUse"
                >
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feBlend
                    in="SourceGraphic"
                    in2="BackgroundImageFix"
                    result="shape"
                  />
                  <feGaussianBlur
                    result="effect1_foregroundBlur_1_3"
                    stdDeviation="178.65"
                  />
                </filter>
                <clipPath id="a">
                  <path fill="#fff" d="M-134 0h1749v643H-134z" />
                </clipPath>
              </defs>
            </svg>
          </div>
        </div>

        {/* Hero Content */}
        <div
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
          ref={titleRef}
        >
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-semibold mb-4">
            <div
              className={`transition-all duration-1000 ease-out ${
                isLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: "300ms" }}
            >
              Smarter Solutions
            </div>
            <div
              className={`transition-all duration-1000 ease-out ${
                isLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: "500ms" }}
            >
              Powered by AI
            </div>
          </h1>
          <p
            className={`text-[#9D9D9D] text-sm md:text-base mb-8 max-w-xl mx-auto transition-all duration-800 ease-out ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "700ms" }}
          >
            Streamline operations, personalize customer experiences, and achieve
            measurable results with our AI-driven tools.
          </p>
          <button
            className={`group relative bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-black shadow-lg hover:shadow-2xl hover:shadow-purple-500/50 overflow-hidden ${
              isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-75"
            }`}
            style={{ transitionDelay: "900ms" }}
          >
            {/* Shine effect on hover */}
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></span>

            {/* Button text */}
            <span className="relative flex items-center gap-2">
              Start A Project
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </span>
          </button>
        </div>
      </section>

      {/* Scroll Text Section */}
      <section className="py-20 px-4 max-w-6xl mx-auto" ref={scrollTextRef}>
        <div className="scroll-text text-2xl sm:text-3xl md:text-4xl leading-relaxed font-medium">
          <p
            className={`transition-all duration-1000 text-[#474747] ease-out inline-block ${
              isScrollTextVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            <span className="text-white">
              We build cutting-edge AI solutions that help businesses automate{" "}
            </span>
            processes, gain insights, and deliver smarter experiences. Whether
            you&apos;re looking to streamline operations, personalize customer
            journeys, or leverage predictive analytics, our AI-powered tools are
            designed to drive growth and innovation.
          </p>
        </div>
      </section>
    </div>
  );
}
