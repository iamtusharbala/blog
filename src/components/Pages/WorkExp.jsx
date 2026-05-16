import React from "react";

const experiences = [
  {
    startYear: "Mar 2026",
    position: "Senior Software Developer",
    company: "Wipro",
    description:
      "Working as a ServiceNow Developer, responsible for developing and supporting ITSM solutions in a telecommunications environment. I work on workflow automation, platform customization, REST API integrations, dashboards, and reports to improve operational efficiency. I also develop modern ServiceNow applications using Build Agent and React JS to deliver scalable and user-friendly platform experiences.",
    skills: [
      "Workflow Automation",
      "Platform Customization",
      "REST API Integration",
      "Dashboards & Reports",
      "Build Agent",
    ],
  },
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
