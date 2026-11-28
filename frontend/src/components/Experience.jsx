import experienceData from "@/ProjectData/experienceData";

const Experience = () => {
  return (
    <div className="mt-5">
      <div className="flex flex-col">
        {experienceData.map((exp) => (
          <article
            key={`${exp.company}-${exp.dates}`}
            className="mt-3 mb-3"
          >
            <div className="flex justify-between items-center gap-4">
              <h1 className="text-lg font-medium leading-[1.3em] text-left text-gray-800">
                {exp.company}
              </h1>
              <p className="text-sm text-gray-500 shrink-0">{exp.location}</p>
            </div>
            <div className="flex justify-between items-center gap-4 mt-1">
              <p className="text-sm text-gray-500">{exp.title}</p>
              <p className="text-sm text-gray-500 shrink-0">{exp.dates}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Experience;
