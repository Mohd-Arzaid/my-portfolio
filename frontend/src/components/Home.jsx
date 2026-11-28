import { Terminal } from "lucide-react";
import ShowProjects from "./ShowProjects";
import projectsData from "@/ProjectData/projectsData";

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="w-full max-w-[512px] mx-auto px-3 py-2 md:px-4 md:py-3 pb-24">
        <header className="py-3 md:py-5 w-full">
          <h1 className="text-3xl text-neutral-900 uppercase font-bold tracking-widest">
            Arzaid
          </h1>
        </header>

        <div className="my-4 flex flex-col">
          <div className="flex flex-col gap-2">
            <span className="text-sm text-neutral-600 flex items-center gap-2 font-medium tracking-widest uppercase">
              <Terminal size={17} className="opacity-70" />
              <span className="opacity-70">Hello World</span>
            </span>

            <p className="text-neutral-800 opacity-80 text-lg font-medium mb-2">
              I&apos;m Arzaid, living in India. I love to code and develop{" "}
              <span className="text-blue-800">
                Full-stack websites/ applications.
              </span>
            </p>
          </div>
        </div>

        <main>
          <div className="my-6 flex justify-between items-center">
            <h1 className="text-2xl text-neutral-800">Projects</h1>
          </div>
          <ShowProjects projects={projectsData} />
        </main>
      </div>
    </div>
  );
};

export default Home;
