import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const ShowProjects = ({ projects }) => {
  return (
    <div className="flex flex-col">
      {projects.map((project) => (
        <Link
          key={project.id}
          to={`/project/${project.slug}`}
          className="group"
        >
          <article className="flex flex-row gap-0 items-center justify-between lg:justify-center mt-3 mb-3 w-full">
            <div className="flex flex-col justify-start opacity-100 flex-none shrink-0 h-auto relative whitespace-pre w-auto mr-3">
              <h1 className="text-lg font-medium leading-[1.3em] text-left text-neutral-600 group-hover:text-neutral-800">
                {project.title}
              </h1>
            </div>
            <div className="w-full mr-2 border-y border-neutral-400 transition duration-[110ms] opacity-80 group-hover:border-neutral-900"></div>
            <ChevronRight
              className="text-neutral-500 transition-all duration-[110ms] group-hover:text-neutral-900 h-4 w-4 shrink-0"
              size={20}
            />
          </article>
        </Link>
      ))}
    </div>
  );
};

export default ShowProjects;
