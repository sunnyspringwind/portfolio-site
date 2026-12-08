import { useEffect, useState } from "react";
import { BsFacebook, BsGithub, BsEnvelope } from "react-icons/bs";
import { ReactTyped } from "react-typed";

import hero1 from "../assets/images/portfolio/hero1.webp";

const HeroSection: React.FC = () => {
  const [animateText, setAnimateText] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setAnimateText(!query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const reachMeClass = "rounded-full bg-black p-2";

  return (
    <section
      id="hero"
      tabIndex={-1}
      className="relative max-h-full overflow-hidden bg-gray-900 text-white"
    >
      <img
        src={hero1}
        alt="Ashish Limbu outdoors"
        width={1400}
        height={1038}
        fetchPriority="high"
        className="w-full object-cover opacity-60"
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center md:pl-10">
        <h1 className="bg-gradient-to-r from-green-400 via-emerald-300 to-green-500 bg-clip-text text-4xl font-bold text-transparent sm:mb-4 md:text-6xl">
          Ashish Limbu
        </h1>
        <p className="mb-6 text-lg md:text-2xl">
          I&apos;m{" "}
          <span className="font-semibold text-green-400 underline underline-offset-8">
            <span className="sr-only">
              Developer, AI enthusiast, and artist
            </span>
            <span aria-hidden="true">
              {animateText ? (
                <ReactTyped
                  strings={["Good Looking", "Developer", "AI Enthusiast", "Artist"]}
                  typeSpeed={50}
                  backSpeed={40}
                  loop
                />
              ) : (
                "Developer"
              )}
            </span>
          </span>
        </p>
        <ul className="flex space-x-4">
          <li className={reachMeClass}>
            <a
              href="https://github.com/sunnyspringwind/"
              aria-label="GitHub profile"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl hover:text-green-400"
            >
              <BsGithub aria-hidden="true" />
            </a>
          </li>
          <li className={reachMeClass}>
            <a
              href="https://www.facebook.com/wAnnabe.wiZzarD"
              aria-label="Facebook profile"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl hover:text-green-400"
            >
              <BsFacebook aria-hidden="true" />
            </a>
          </li>
          <li className={reachMeClass}>
            <a
              href="mailto:aaseslimbu2@gmail.com"
              aria-label="Email Ashish"
              className="text-xl hover:text-green-400"
            >
              <BsEnvelope aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default HeroSection;
