import { Github, Instagram, Mail, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="w-full max-w-[512px] mx-auto px-3 py-2 md:px-4 md:py-3 pb-24">
        <main>
          <div className="my-6 flex justify-between items-center">
            <h1 className="text-2xl text-neutral-800">About</h1>
          </div>

          <p className="text-neutral-800 opacity-80 text-lg font-medium">
            I love building software that solves real world problems, which is
            probably why everything I build is{" "}
            <a
              href="https://github.com/Mohd-Arzaid"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-800 font-medium"
            >
              open source
            </a>
            .
          </p>

          <p className="mt-3 text-neutral-600 text-base leading-relaxed">
            My everyday stack includes React, JavaScript, Tailwind, and more —
            with VS Code as my IDE.
          </p>

          <div className="mt-8 flex items-center">
            <div className="aspect-square flex-none h-2.5 w-2.5 bg-blue-500 rounded-full"></div>
            <span className="ml-2 text-neutral-800">
              Available for new opportunities
            </span>
          </div>

          <div className="mt-3 flex items-center gap-2 md:gap-3">
            <a
              href="https://github.com/Mohd-Arzaid"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-600 p-1 md:p-1.5 rounded-full flex items-center justify-center border-2 border-neutral-200"
              aria-label="GitHub"
            >
              <Github size={19} />
            </a>
            <a
              href="https://x.com/__Arzaid__"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-600 p-1 md:p-1.5 rounded-full flex items-center justify-center border-2 border-neutral-200"
              aria-label="Twitter"
            >
              <Twitter size={19} />
            </a>
            <a
              href="mailto:arzaid010103@gmail.com?body=Hello"
              className="text-purple-600 p-1 md:p-1.5 rounded-full flex items-center justify-center border-2 border-neutral-200"
              aria-label="Email"
            >
              <Mail size={19} />
            </a>
            <a
              href="https://instagram.com/arzaid._.xd"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-600 p-1 md:p-1.5 rounded-full flex items-center justify-center border-2 border-neutral-200"
              aria-label="Instagram"
            >
              <Instagram size={19} />
            </a>
          </div>

          <p className="mt-8 text-neutral-600 text-base leading-relaxed">
            Reach me at{" "}
            <a
              href="mailto:arzaid010103@gmail.com?body=Hello"
              rel="noopener noreferrer"
              target="_blank"
              className="text-blue-800 font-medium"
            >
              arzaid010103@gmail.com
            </a>{" "}
            or{" "}
            <a
              href="https://x.com/__Arzaid__"
              rel="noopener noreferrer"
              target="_blank"
              className="text-blue-800 font-medium"
            >
              Twitter
            </a>
            . Open to freelance projects and collaborations.
          </p>

          <div className="flex flex-col items-stretch gap-4 mt-7 w-full">
            <Link
              to="/contact"
              className="loadmorebtn !w-full !max-w-none flex justify-center items-center"
            >
              Leave A Message
            </Link>
            <Link
              to="/"
              className="loadmorebtn !w-full !max-w-none flex justify-center items-center"
            >
              Visit Projects
            </Link>
          </div>
        </main>
        <div className="h-24 shrink-0" aria-hidden="true" />
      </div>
    </div>
  );
};

export default About;
