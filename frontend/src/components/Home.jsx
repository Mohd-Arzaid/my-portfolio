import { Star } from "lucide-react";
import ShowProjects from "./ShowProjects";
import projectsData from "@/ProjectData/projectsData";

const Home = () => {
  return (
    <div className="main-layout bg-[#d8d8d8] border-2 border-white mb-28">
      <main className="p-4">
        <span className="flex text-lg items-center font-bold justify-center gap-2">
          <Star className="fill-current text-black opacity-70" size={18} />
          <h1 className="tracking-widest opacity-70 uppercase">Projects</h1>
        </span>

        <div className="pb-8 mt-7 grid grid-cols-1 gap-5">
          <ShowProjects projects={projectsData} />
        </div>
      </main>
    </div>
  );
};

export default Home;
