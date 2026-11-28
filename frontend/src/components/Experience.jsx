import { Briefcase } from "lucide-react";
import experienceData from "@/ProjectData/experienceData";

function Step({ children }) {
  return (
    <li className="mb-4 ml-2">
      <div className="flex items-start">
        <span className="mr-2 mt-0.5 shrink-0 leading-none text-gray-700">
          •
        </span>
        <p className="text-sm text-gray-700">{children}</p>
      </div>
    </li>
  );
}

const Experience = () => {
  return (
    <div className="main-layout bg-[#EDEDED] border-2 border-white pb-32">
      <main className="m-5">
        <span className="flex text-lg items-center font-bold gap-2 mb-6">
          <Briefcase
            className="fill-current text-black opacity-70"
            size={18}
          />
          <h1 className="tracking-widest opacity-70 uppercase">
            Work Experience
          </h1>
        </span>

        <section className="w-full">
          {experienceData.map((role, index) => (
            <div key={`${role.company}-${role.dates}`} className="w-full">
              {index > 0 && (
                <div className="border border-gray-300 w-full my-6" />
              )}

              <div className="flex flex-col gap-1">
                <h4 className="text-lg font-bold tracking-tight text-gray-900">
                  {role.title}
                </h4>
                <p className="text-sm text-gray-500 shrink-0">{role.dates}</p>
              </div>

              <div className="mt-1 flex flex-col gap-1">
                <p className="font-medium italic text-gray-800">
                  {role.company}
                </p>
                <p className="text-sm italic text-gray-500 shrink-0">
                  {role.location}
                </p>
              </div>

              <ul className="mt-4">
                {role.points.map((point) => (
                  <Step key={point}>{point}</Step>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
};

export default Experience;
