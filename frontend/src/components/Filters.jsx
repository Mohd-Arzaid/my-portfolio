import { useState } from "react";

const Filters = ({ onFilterChange }) => {
  const projects = ["Full Stack", "Backend", "Frontend", "Landing Pages"];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="relative py-2 px-1.5 flex flex-wrap items-center gap-1.5 bg-[#F9F9F9] border-2 border-white rounded-md">
      {projects.map((project, index) => (
        <button
          key={project}
          className={`relative px-2 z-10 uppercase tracking-wider text-[10px] whitespace-nowrap rounded-md py-1.5 ${
            activeIndex === index
              ? "text-[#186867] bg-[#EDEDED]"
              : "text-gray-800"
          }`}
          onClick={() => {
            setActiveIndex(index);
            onFilterChange(project);
          }}
        >
          {project === "Landing Pages" ? "Landing" : project}
        </button>
      ))}
    </div>
  );
};

export default Filters;
