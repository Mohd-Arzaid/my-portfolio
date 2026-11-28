import { Star } from "lucide-react";
import Filters from "./Filters";
import { useState } from "react";
import ShowProjects from "./ShowProjects";
import projectsData from "@/ProjectData/projectsData";

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState("Full Stack");

  return (
    <div className="main-layout bg-[#EDEDED] border-2 border-white mb-28">
      <main className="p-4">
        <div className="flex flex-col gap-3">
          <span className="flex text-lg items-center font-bold justify-center gap-2">
            <Star
              className="fill-current text-black opacity-70"
              size={18}
            />
            <h1 className="tracking-widest opacity-70 uppercase">Projects</h1>
          </span>

          <Filters onFilterChange={setSelectedCategory} />
        </div>

        <div className="pb-8 mt-7 grid grid-cols-1 gap-5">
          <ShowProjects
            projects={projectsData.filter((project) =>
              project.categories.includes(selectedCategory)
            )}
          />
        </div>
      </main>
    </div>
  );
};

export default Home;
