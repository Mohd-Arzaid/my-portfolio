import ShowProjects from "./ShowProjects";
import projectsData from "@/ProjectData/projectsData";

const Home = () => {
  return (
    <main>
      <div className="my-8 flex justify-between items-center">
        <h1 className="text-2xl text-neutral-800">Projects</h1>
      </div>
      <ShowProjects projects={projectsData} />
    </main>
  );
};

export default Home;
