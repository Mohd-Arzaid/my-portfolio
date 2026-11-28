import { useNavigate, useParams, Link } from "react-router-dom";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";
import projectsData from "@/ProjectData/projectsData";

const actionClass =
  "flex flex-row items-center justify-start gap-2.5 text-gray-800 transition duration-300 ease-in-out bg-gray-100 hover:bg-gray-50 border border-gray-200 rounded-md px-3 py-2.5";

const ProjectDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen w-full bg-white flex items-center justify-center px-3 py-2 md:px-4 md:py-3">
        <div className="w-full max-w-xl">
          <p className="text-zinc-600">Project not found.</p>
          <Link
            to="/"
            className="inline-block mt-4 text-sm font-bold text-gray-900"
          >
            Back to projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-white text-gray-900 flex items-center justify-center px-3 py-2 md:px-4 md:py-3">
      <div className="w-full max-w-xl flex flex-col">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className={`${actionClass} cursor-pointer self-start`}
          aria-label="Go back"
        >
          <ArrowLeft size={18} />
        </button>

        <img
          src={project.imageUrl}
          alt={project.title}
          className="block mx-auto rounded-md mt-5 object-cover object-top w-[85%] max-h-56"
        />

        <div className="flex flex-row items-center my-5 gap-3 w-full">
          <h1 className="text-2xl md:text-4xl font-bold tracking-tight text-left text-black">
            {project.title}
          </h1>
          <div className="flex flex-row items-center flex-nowrap ml-auto gap-2">
            {project.githubCode && (
              <a
                href={project.githubCode}
                target="_blank"
                rel="noreferrer"
                className={actionClass}
                aria-label="GitHub repository"
              >
                <Github size={18} />
              </a>
            )}
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noreferrer"
                className={actionClass}
                aria-label="Live demo"
              >
                <ExternalLink size={18} />
              </a>
            )}
          </div>
        </div>

        <div className="flex flex-col items-start justify-start gap-2.5 w-full">
          <p className="text-left text-zinc-600 leading-7">
            {project.description}
          </p>
          <div className="flex flex-row flex-wrap items-center justify-start gap-2.5">
            {project.techStackMobile?.map((tag) => (
              <span
                key={tag}
                className="text-xs italic bg-gray-50 text-gray-700 rounded-md px-1 py-0.5 mb-5"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
