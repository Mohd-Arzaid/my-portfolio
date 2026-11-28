import { Code2, Github, Mail, Terminal, Twitter } from "lucide-react";
import ShowProjects from "./ShowProjects";
import projectsData from "@/ProjectData/projectsData";

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="w-full max-w-[512px] mx-auto p-5 lg:p-0 pb-28">
        <header className="py-4 md:py-8 w-full flex items-center justify-between">
          <div>
            <h1 className="text-3xl text-neutral-900 uppercase font-bold tracking-widest">
              Arzaid
            </h1>
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            <a
              href="https://github.com/Mohd-Arzaid"
              target="_blank"
              rel="noopener noreferrer"
              className=" text-purple-600 p-1 md:p-1.5 rounded-full flex items-center justify-center text-lg border-2 border-neutral-200"
            >
              <Github size={19} />
            </a>
            <a
              href="https://leetcode.com/u/arzaid010103/"
              target="_blank"
              rel="noopener noreferrer"
              className=" text-purple-600 p-1 md:p-1.5 rounded-full flex items-center justify-center text-lg border-2 border-neutral-200"
            >
              <Code2 size={19} />
            </a>
            <a
              href="https://x.com/__Arzaid__"
              target="_blank"
              rel="noopener noreferrer"
              className=" text-purple-600 p-1 md:p-1.5 rounded-full flex items-center justify-center text-lg border-2 border-neutral-200"
            >
              <Twitter size={19} />
            </a>
            <a
              href="mailto:arzaid010103@gmail.com"
              className=" text-purple-600 p-1 md:p-1.5 rounded-full flex items-center justify-center text-lg border-2 border-neutral-200"
            >
              <Mail size={19} />
            </a>
          </div>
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
          <div className="my-8 flex justify-between items-center">
            <h1 className="text-2xl text-neutral-800">Projects</h1>
          </div>
          <ShowProjects projects={projectsData} />
        </main>
      </div>
    </div>
  );
};

export default Home;
