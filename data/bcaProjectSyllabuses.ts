import projectIII from "./bcaProjectIII.json";

export type ProjectSyllabus = {
  code: string;
  title: string;
  semester: string;
  credits: number;
  classLoad: string;
  sections: { title: string; body: string }[];
};

const projectII: ProjectSyllabus = {
  code: "CAPJ356",
  title: "Project II",
  semester: "III / VI",
  credits: 2,
  classLoad: "4 hours per week, 4 hours practical",
  sections: [
    { title: "Course description", body: "Develop a small-scale project using application development platforms and tools such as Java, Visual C++, PHP, Python or other current platforms. This course provides practical, skill-based knowledge." },
    { title: "Course objectives", body: "Develop project management skills in developing, implementing and managing collaboration. Learn to work as a team and prepare project documentation." },
    { title: "Unit 1 · Project ideas and proposal guidance (4 hours)", body: "1.1 Project concept and scope\n1.2 Proposal writing techniques" },
    { title: "Unit 2 · Application development (8 hours)", body: "2.1 Object-oriented programming\n2.2 Frameworks and APIs\n2.3 Programming design patterns\n2.4 Data collection for projects\n2.5 Application of GPUs" },
    { title: "Unit 3 · Project management, teamwork and collaboration (8 hours)", body: "3.1 Project management techniques\n3.1.1 Develop a project management plan\n3.1.2 Project implementation, monitoring and control\n3.2 Collaborative development environment\n3.2.1 Communications planning process\n3.2.2 Organizing and conducting effective meetings" },
    { title: "Unit 4 · Project guidance (5 hours)", body: "" },
    { title: "Unit 5 · Project work (30 hours)", body: "" },
    { title: "Unit 6 · Project documentation guidance (5 hours)", body: "6.1 Documentation format\n6.2 Table writing format\n6.3 Figure writing format\n6.4 Writing equations\n6.5 References and citation techniques\n6.6 Abstract writing" },
  ],
};

const projectIIIOutline: ProjectSyllabus = {
  code: "CACS452",
  title: "Project III",
  semester: "IV / VIII",
  credits: 6,
  classLoad: "12 practical hours per week",
  sections: projectIII,
};

export const bcaProjectSyllabuses: Record<string, ProjectSyllabus> = {
  "minor-project": projectII,
  "major-project": projectIIIOutline,
};
