import ShowProjects from "./ShowProjects";
import projectsData from "@/ProjectData/projectsData";

const Home = () => {
  return (
    <div className="main-layout bg-white border-2 border-white">
      <main>
        <div className="mt-5">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl text-gray-900 mt-5 mb-5">Projects</h1>
          </div>
          <ShowProjects projects={projectsData} />
        </div>
      </main>
    </div>
  );
};

export default Home;
