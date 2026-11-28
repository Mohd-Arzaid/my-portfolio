import { Github, Instagram, Mail, Twitter } from "lucide-react";
import ShowProjects from "./ShowProjects";
import projectsData from "@/ProjectData/projectsData";

const socialClass =
  "text-zinc-800 p-1 md:p-1.5 rounded-full flex items-center justify-center border-2 border-gray-200";

const Home = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="w-full max-w-[512px] mx-auto px-3 py-2 md:px-4 md:py-3">
        <main>
          <div className="my-6 flex justify-between items-center">
            <h1 className="font-bold text-3xl md:text-5xl tracking-tight text-black mb-2">
              Mohd Arzaid
            </h1>
          </div>

          <p className="text-zinc-600 leading-7">
            I love building software that solves real world problems, which is
            probably why everything I build is{" "}
            <a
              href="https://github.com/Mohd-Arzaid"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold"
            >
              open source
            </a>
            .
          </p>

          <div className="mt-8 flex items-center">
            <div className="aspect-square flex-none h-2.5 w-2.5 bg-blue-500 rounded-full"></div>
            <span className="ml-2 text-gray-900">
              Available for new opportunities
            </span>
          </div>

          <div className="mt-3 flex items-center gap-2 md:gap-3">
            <a
              href="https://github.com/Mohd-Arzaid"
              target="_blank"
              rel="noopener noreferrer"
              className={socialClass}
              aria-label="GitHub"
            >
              <Github size={19} />
            </a>
            <a
              href="https://x.com/__Arzaid__"
              target="_blank"
              rel="noopener noreferrer"
              className={socialClass}
              aria-label="Twitter"
            >
              <Twitter size={19} />
            </a>
            <a
              href="mailto:arzaid010103@gmail.com?body=Hello"
              className={socialClass}
              aria-label="Email"
            >
              <Mail size={19} />
            </a>
            <a
              href="https://www.instagram.com/_arzaid_/"
              target="_blank"
              rel="noopener noreferrer"
              className={socialClass}
              aria-label="Instagram"
            >
              <Instagram size={19} />
            </a>
          </div>

          <p className="mt-8 text-zinc-600 leading-7">
            Reach me at{" "}
            <a
              href="mailto:arzaid010103@gmail.com?body=Hello"
              rel="noopener noreferrer"
              target="_blank"
              className="font-bold"
            >
              arzaid010103@gmail.com
            </a>{" "}
            or{" "}
            <a
              href="https://x.com/__Arzaid__"
              rel="noopener noreferrer"
              target="_blank"
              className="font-bold"
            >
              Twitter
            </a>
            . Open to freelance projects and collaborations.
          </p>

          <div className="my-6 flex justify-between items-center">
            <h2 className="font-bold text-2xl md:text-4xl tracking-tight text-black">
              Projects
            </h2>
          </div>
          <ShowProjects projects={projectsData} />
        </main>
      </div>
    </div>
  );
};

export default Home;
