import {
  GitHubLogoIcon,
  InstagramLogoIcon,
  TwitterLogoIcon,
} from "@radix-ui/react-icons";
import { Info, MailPlus, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/common/Header";
import LeftSideBar from "@/common/LeftSideBar";

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="w-full max-w-[512px] mx-auto p-5 lg:p-0">
        <Header />
        <main>
          <h1 className="text-3xl text-center font-bold tracking-wide">
            Hi. I&apos;m{" "}
            <span className="text-balance text-blue-500">Mohd Arzaid</span>
          </h1>

          <h2 className="text-lg mt-3 flex gap-1.5 items-center font-semibold tracking-wide">
            <Info size={16} />
            Short Bio
          </h2>

          <p className="text-md mt-2 flex flex-col gap-2 whitespace-break-spaces font-normal">
            <span>
              I love building software that solves real world problems which is
              probably why everything I build is{" "}
              <a
                href="https://github.com/Mohd-Arzaid"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-green-500"
              >
                Open Source
              </a>
              .
            </span>

            <span>
              My everyday tech stack includes{" "}
              <span className="font-bold">
                ReactJS , Javascript , Tailwind , and so on....{" "}
              </span>
              (the list goes long lol 🔋) and{" "}
              <a
                href="https://code.visualstudio.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg text-blue-500 font-bold uppercase"
              >
                VSCODE
              </a>{" "}
              for IDE .
            </span>
          </p>

          <h2 className="text-lg mt-3 flex gap-1.5 items-center font-semibold tracking-wide">
            <Zap size={16} />
            Lets Connect
          </h2>

          <div className="flex items-center">
            <div className="aspect-square flex-none h-[14px] overflow-hidden relative w-3.5 will-change-transform bg-blue-500 rounded-full"></div>
            <span className="text-lg ml-2">Available for new opportunities</span>
          </div>

          <div className="flex gap-3 flex-wrap mt-4 mb-4 items-center">
            <a
              href="https://github.com/Mohd-Arzaid"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubLogoIcon className="h-6 w-8 duration-200 hover:-translate-y-2 cursor-pointer" />
            </a>

            <a
              href="https://x.com/__Arzaid__"
              target="_blank"
              rel="noopener noreferrer"
            >
              <TwitterLogoIcon className="h-6 w-8 duration-200 hover:-translate-y-2 cursor-pointer" />
            </a>
            <a
              href="mailto:arzaid010103@gmail.com?body=Hello"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MailPlus className="h-6 w-8 duration-200 hover:-translate-y-2 cursor-pointer" />
            </a>
            <a
              href="https://instagram.com/arzaid._.xd"
              target="_blank"
              rel="noopener noreferrer"
            >
              <InstagramLogoIcon className="h-6 w-8 duration-200 hover:-translate-y-2 cursor-pointer" />
            </a>
          </div>
          <p className="text-md whitespace-break-spaces font-normal">
            I&apos;m excited to connect with others via email (
            <a
              href="mailto:arzaid010103@gmail.com?body=Hello"
              rel="noopener noreferrer"
              target="_blank"
              className="text-blue-500 italic font-bold"
            >
              arzaid010103@gmail.com
            </a>
            ) and{" "}
            <a
              href="https://x.com/__Arzaid__"
              rel="noopener noreferrer"
              target="_blank"
              className="font-bold italic text-blue-500"
            >
              Twitter
            </a>{" "}
            to chat about projects and ideas I&apos;m taking on freelance
            projects and I am open to hearing about potential opportunities,
            discussing them with you and then potentially collaborating if
            it&apos;s a good fit.
          </p>

          <div className="flex justify-center flex-wrap gap-5 items-center mt-7">
            <Link
              to="/contact"
              className="loadmorebtn flex justify-center items-center"
            >
              Leave A Message
            </Link>
            <Link
              to="/"
              className="loadmorebtn flex justify-center items-center"
            >
              Visit Projects
            </Link>
          </div>
        </main>
      </div>
      <LeftSideBar />
    </div>
  );
};

export default About;
