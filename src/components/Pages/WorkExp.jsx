import React from "react";

const experiences = [
  {
    startYear: "Jul 2021",
    endYear: "Feb 2026",
    position: "Associate Consultant",
    company: "Infosys",
    description:
      "Working as a ServiceNow Developer at Infosys, responsible for developing and customizing modules, catalog items, and workflows. I work on client and server scripts, Flow Designer, and API integrations to automate business processes. I also handle impact assessments, testing, and deployments to ensure smooth platform functionality and performance.",
    skills: [
      "ServiceNow Development",
      "Server Scripts",
      "Business Rules",
      "Service Portals",
      "Client Scripts",
      "Integrations",
    ],
  },
  {
    startYear: "Mar 2026",
    position: "Senior Software Developer",
    company: "Wipro",
    description:
      "Recently joined Wipro as a Senior Software Developer working for a telecom client. I'm focused on learning the platform and contributing to integration tasks such as REST APIs and scripted endpoints.",
    skills: [
      "REST API Integration",
      "Scripted REST APIs",
      "ServiceNow Integrations",
    ],
  },
];

const WorkExp = () => {
  return (
    <>
      {experiences.map((experience, index) => (
        <React.Fragment key={index}>
          <div className="experience my-6">
            <div className="years dark-grey text-sm">
              {experience.startYear} - {experience.endYear || "Present"}
            </div>
            <div className="job-details">
              <div className="job-title text-md font-semibold dark:text-white">
                {experience.position} | {experience.company}
              </div>
              <div className="job-description mt-2 text-sm leading-relaxed opacity-60">
                {experience.description}
              </div>
              <div className="skills-pill flex flex-wrap gap-4 mt-4">
                {experience.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="text-sm px-3 py-1 rounded-full cursor-pointer border border-dashed"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
          {index < experiences.length - 1 && <hr className="my-4" />}
        </React.Fragment>
      ))}
    </>
  );
};

export default WorkExp;
