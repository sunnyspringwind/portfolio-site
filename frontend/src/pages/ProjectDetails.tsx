import { Link, useParams } from "react-router-dom";
import AppLayout from "../components/AppLayout";
import Header from "../components/Header";
import {
  imageSizes,
  projectList,
  type Project,
} from "../components/ProjectSection";

const ProjectPage: React.FC = () => {
  const { id } = useParams();
  const project = projectList.find((item) => item.id === Number(id));

  if (!project) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Header isMainPage={false} />
        <AppLayout>
          <section className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
            <h1 className="text-4xl font-bold text-red-400">Project not found</h1>
            <Link
              to="/"
              className="rounded-lg bg-green-600 px-4 py-2 font-semibold text-black hover:bg-green-500"
            >
              Back to home
            </Link>
          </section>
        </AppLayout>
      </div>
    );
  }

  return <ProjectDetails {...project} />;
};

const ProjectDetails: React.FC<Project> = (project) => {
  const cover = project.image[0];
  const coverSize = imageSizes[cover] ?? { width: 1200, height: 800 };

  return (
    <div className="min-h-screen bg-black text-white">
      <Header isMainPage={false} />
      <AppLayout>
        <div className="mx-auto max-w-5xl space-y-8 p-6">
          <div className="grid items-center gap-6 md:grid-cols-2">
            <div className="overflow-hidden rounded-lg border border-gray-800 shadow-lg">
              <img
                src={cover}
                alt={project.title}
                width={coverSize.width}
                height={coverSize.height}
                fetchPriority="high"
                className="w-full object-cover"
              />
            </div>
            <div className="space-y-4">
              <h1 className="text-3xl font-bold text-green-400">{project.title}</h1>
              <p className="leading-relaxed text-gray-300">{project.desc}</p>
              <div className="mt-4 flex gap-4">
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-gradient-to-r from-green-600 via-emerald-500 to-green-400 px-4 py-2 font-semibold text-black transition hover:brightness-110"
                  >
                    Visit Site
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-gradient-to-r from-purple-600 via-pink-500 to-purple-400 px-4 py-2 font-semibold text-white transition hover:brightness-110"
                  >
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>

          {project.image.length > 1 && (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {project.image.map((image, index) => {
                const size = imageSizes[image] ?? { width: 1200, height: 800 };
                return (
                  <div
                    key={image}
                    className="overflow-hidden rounded-lg border border-gray-700"
                  >
                    <img
                      src={image}
                      alt={`${project.title} view ${index + 1}`}
                      width={size.width}
                      height={size.height}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-10 rounded-lg border border-gray-800 bg-gray-900/80 p-6 shadow-md">
            <h2 className="mb-2 text-xl font-semibold text-emerald-300">
              Project Details
            </h2>
            <div className="text-gray-400">
              <p>
                <span className="text-gray-500">Project Type:</span>{" "}
                {project.category}
              </p>
              {project.url && (
                <p>
                  <span className="text-gray-500">Website:</span>{" "}
                  <a href={project.url} className="text-blue-400 hover:underline">
                    {project.url}
                  </a>
                </p>
              )}
              {project.demo && (
                <p>
                  <span className="text-gray-500">Demo:</span>{" "}
                  <a href={project.demo} className="text-pink-400 hover:underline">
                    {project.demo}
                  </a>
                </p>
              )}
            </div>
          </div>
        </div>
      </AppLayout>
    </div>
  );
};

export default ProjectPage;
