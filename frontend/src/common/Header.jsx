import { Code2, Github, Mail, Terminal, Twitter } from "lucide-react";

const Header = () => {
  return (
    <>
      <header className="px-4 py-4 z-10 w-full flex items-center justify-between bg-[#f9f9f9]">
        <div>
          <h1 className="text-3xl uppercase font-bold tracking-widest">
            Arzaid
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/Mohd-Arzaid"
            target="_blank"
            rel="noopener noreferrer"
            className="h-[30px] w-[30px] text-purple-500 rounded-full flex items-center justify-center text-lg border-2 border-[#E6E6E6]"
          >
            <Github size={19} />
          </a>
          <a
            href="https://leetcode.com/u/arzaid010103/"
            target="_blank"
            rel="noopener noreferrer"
            className="h-[30px] w-[30px] text-purple-500 rounded-full flex items-center justify-center text-lg border-2 border-[#E6E6E6]"
          >
            <Code2 size={19} />
          </a>
          <a
            href="https://x.com/__Arzaid__"
            target="_blank"
            rel="noopener noreferrer"
            className="h-[30px] w-[30px] text-purple-500 rounded-full flex items-center justify-center text-lg border-2 border-[#E6E6E6]"
          >
            <Twitter size={19} />
          </a>
          <a
            href="mailto:arzaid010103@gmail.com"
            className="h-[30px] w-[30px] text-purple-500 rounded-full flex items-center justify-center text-lg border-2 border-[#E6E6E6]"
          >
            <Mail size={19} />
          </a>
        </div>
      </header>

      <div className="max-w-[100%] mt-4 mb-5 flex flex-col">
        <div className="mt-2 mx-6 flex flex-col gap-2">
          <span className="text-sm flex items-center mt-1 gap-2 font-medium tracking-widest uppercase">
            <Terminal size={17} className="opacity-70" />
            <span className="opacity-70">Hello World</span>
          </span>

          <p className="opacity-80 text-lg font-medium mb-2">
            I&apos;m Arzaid, living in India. I love to code and develop{" "}
            <span className="text-blue-900">
              Full-stack websites/ applications.
            </span>
          </p>
        </div>
      </div>
    </>
  );
};

export default Header;
