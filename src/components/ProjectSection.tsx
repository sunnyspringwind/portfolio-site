/* eslint-disable react-refresh/only-export-components */
import { useState } from "react";
import { Eye, ExternalLink, Info } from "lucide-react";
import { ROUTES } from "../services/Routes";

import nephub1 from "../assets/images/portfolio/nephub1.webp";
import nephub2 from "../assets/images/portfolio/nephub2.webp";
import hero1 from "../assets/images/portfolio/hero1.webp";
import joni_mitchel from "../assets/images/portfolio/joni_mitchel.webp";
import smartgov_bot from "../assets/images/portfolio/smartgov_bot.webp";
import docapp from "../assets/images/portfolio/docapp.webp";

export type Project = {
  id: number;
  title: string;
  url?: string;
  desc: string;
  demo?: string;
  image: string[];
  category: "App" | "Product" | "API" | "Art";
};

type Filter = "All" | Project["category"];

export const projectList: Project[] = [
  {
    id: 1,
    title: "Nepal Knowledge Hub",
    url: "https://nephub.netlify.app/",
    demo: "https://youtu.be/zqHUMF9syFA?si=sWT9g7zHQQE74Z0N",
    desc: "An engaging web encyclopedia and quiz platform for curious Nepali youth, combining history, top figures, horoscope, and interactive content.",
    image: [nephub1, nephub2],
    category: "App",
  },
  {
    id: 2,
    title: "SmartGov Bot",
    url: "https://www.gov.il/en",
    demo: "https://youtu.be/xycd6Kgk27c?si=ECq9LVrmywYCXmSi",
    desc: "Conversational AI assistant that helps Nepali citizens navigate and fill out government forms with speech and text input support.",
    image: [smartgov_bot],
    category: "App",
  },
  {
    id: 3,
    title: "MyDoctor App",
    url: "https://mydoctor.health",
    demo: "https://mydoctor.health/demo",
    desc: "A virtual clinic app offering health record tracking, online consultations, and medication reminders, especially for rural Nepali communities.",
    image: [docapp],
    category: "App",
  },
  {
    id: 4,
    title: "Joni Mitchell Portrait",
    url: "https://ashislimbu.art/joni",
    desc: "A digital art tribute to Joni Mitchell, reflecting themes of nostalgia, resilience, and creativity in a surreal color palette.",
    image: [joni_mitchel],
    category: "Art",
  },
  {
    id: 5,
    title: "Through the Mist",
    url: "https://ashislimbu.art/mist",
    desc: "An experimental generative artwork exploring themes of memory and obscurity using procedural fog patterns and poetry overlays.",
    image: [hero1],
    category: "Art",
  },
];

export const imageSizes: Record<string, { width: number; height: number }> = {
  [nephub1]: { width: 1813, height: 1015 },
  [nephub2]: { width: 1801, height: 1013 },
  [hero1]: { width: 1400, height: 1038 },
  [joni_mitchel]: { width: 1080, height: 1440 },
  [smartgov_bot]: { width: 800, height: 600 },
  [docapp]: { width: 1024, height: 500 },
};

const filters: Filter[] = ["All", "App", "Product", "API", "Art"];

const ProjectsSection = () => {
  const [filter, setFilter] = useState<Filter>("All");

  const filteredProjects =
    filter === "All"
      ? projectList
      : projectList.filter((project) => project.category === filter);

  return (
    <section
      id="portfolio"
      tabIndex={-1}
      className="bg-black py-16 pt-18 text-white"
    >
      <div className="container mx-auto px-4">
        <h2 className="my-10 bg-gradient-to-r from-green-400 via-emerald-300 to-green-500 bg-clip-text text-center text-4xl font-bold text-transparent md:mb-4 md:text-6xl">
          Portfolio
        </h2>
        <ul className="mb-8 flex flex-wrap justify-center gap-4">
          {filters.map((category) => (
            <li key={category}>
              <button
                type="button"
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
                className={`rounded px-4 py-2 transition ${
                  filter === category
                    ? "bg-green-600 text-black"
                    : "bg-gray-700 text-white hover:bg-green-500 hover:text-black"
                }`}
              >
                {category}
              </button>
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            const cover = project.image[0];
            const size = imageSizes[cover] ?? { width: 800, height: 600 };
            return (
              <article
                key={project.id}
                className="overflow-hidden rounded bg-gray-800 shadow"
              >
                <img
                  src={cover}
                  alt={`${project.title} preview`}
                  width={size.width}
                  height={size.height}
                  loading="lazy"
                  className="h-48 w-full object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <p className="text-sm text-gray-400">{project.desc}</p>
                  <div className="mt-2 flex gap-4">
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-400 hover:text-green-300"
                      >
                        <Eye className="mr-1 inline h-4 w-4" aria-hidden="true" />
                        Preview
                      </a>
                    )}
                    <a
                      href={ROUTES.PROJECT_DETAILS(project.id)}
                      className="text-green-400 hover:text-green-300"
                    >
                      <Info className="mr-1 inline h-4 w-4" aria-hidden="true" />
                      Details
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-400 hover:text-green-300"
                      >
                        <ExternalLink className="mr-1 inline h-4 w-4" aria-hidden="true" />
                        Demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
