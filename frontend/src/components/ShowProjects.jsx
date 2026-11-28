import { Github, ArrowUpRight } from "lucide-react";

const ShowProjects = ({ projects }) => {
  const handleLiveDemo = (url) => {
    if (url) window.open(url, "_blank");
  };

  const handleSourceCode = (url) => {
    if (url) window.open(url, "_blank");
  };

  return (
    <>
      {projects.map((project) => (
        <div
          key={project.id}
          className="min-w-0 w-full overflow-hidden px-3 py-3 flex flex-col gap-4 bg-gray-50 rounded-xl border border-slate-300 shadow-sm hover:shadow-lg transition duration-200"
        >
          <div
            className="h-[10rem] md:h-[14rem] lg:h-[16rem] bg-cover bg-top rounded-lg shrink-0"
            style={{ backgroundImage: `url(${project.imageUrl})` }}
          ></div>

          <div className="flex items-center justify-between gap-2 min-w-0">
            <h4 className="font-bold text-xl truncate min-w-0">
              {project.title}
            </h4>
            <div className="flex gap-2 shrink-0">
              {project.githubCode && (
                <button
                  type="button"
                  onClick={() => handleSourceCode(project.githubCode)}
                  className="text-gray-800 bg-gray-200 hover:bg-gray-300 rounded-md p-2 transition duration-200 cursor-pointer"
                >
                  <Github size={18} />
                </button>
              )}
              {project.liveDemo && (
                <button
                  type="button"
                  onClick={() => handleLiveDemo(project.liveDemo)}
                  className="text-gray-800 bg-gray-200 hover:bg-gray-300 rounded-md p-2 transition duration-200 cursor-pointer"
                >
                  <ArrowUpRight size={18} />
                </button>
              )}
            </div>
          </div>

          <div className="text-gray-800 text-sm leading-relaxed">
            {project.description}
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {project.techStackMobile.map((tech, index) => (
              <span
                key={index}
                className="leading-5 text-gray-800 rounded-md text-xs italic bg-gray-200 px-2 py-0.5"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      ))}
    </>
  );
};

export default ShowProjects;
