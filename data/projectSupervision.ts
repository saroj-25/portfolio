export type SupervisedProject = {
  slug: string;
  title: string;
  semester: number;
  courseCode: string;
  courseTitle: string;
  focus: string[];
  note?: string;
};

export const projectPrograms = {
  "tu-bca": {
    name: "TU BCA",
    university: "Tribhuvan University",
    edition: "2025",
    syllabus: "/notes/tu-bca-syllabus",
    projects: [
      { slug: "mini-project", title: "Mini Project", semester: 4, courseCode: "256", courseTitle: "Project I",
        focus: ["Problem statement and objectives", "Requirements and a small prototype", "Testing and demonstration"] },
      { slug: "minor-project", title: "Minor Project", semester: 6, courseCode: "CAPJ356", courseTitle: "Project II",
        focus: ["System design and module interfaces", "Implementation and integration", "Test cases and technical report"] },
      { slug: "major-project", title: "Major Project", semester: 8, courseCode: "CACS452", courseTitle: "Project III",
        focus: ["Project scope and work plan", "Implementation and evaluation", "Complete documentation and presentation"],
        note: "The supplied syllabus identifies this course as Project III. The separate 2025 program listing uses Internship; check your batch’s curriculum." },
    ],
  },
  "tu-csit": {
    name: "TU BSc CSIT",
    university: "Tribhuvan University",
    edition: "2079 BS",
    syllabus: "/notes/tu-bsccsit-syllabus",
    projects: [
      { slug: "project-work", title: "Project Work", semester: 7, courseCode: "CSC422", courseTitle: "Project Work",
        focus: ["Problem selection and literature review", "System design and implementation", "Evaluation and project report"] },
      { slug: "internship", title: "Internship", semester: 8, courseCode: "CSC476", courseTitle: "Internship",
        focus: ["Work plan and supervision record", "Implementation evidence", "Final report and presentation"] },
    ],
  },
  "fwu-csit": {
    name: "FWU BSc CSIT",
    university: "Far Western University",
    edition: "2074 BS",
    syllabus: "/notes/fwu-bsccsit-syllabus",
    projects: [
      { slug: "minor-project-i", title: "Minor Project I", semester: 6, courseCode: "CSIT.326", courseTitle: "Minor Project I",
        focus: ["Problem definition and literature review", "Requirements and prototype", "Progress report"] },
      { slug: "minor-project-ii", title: "Minor Project II", semester: 7, courseCode: "CSIT.414", courseTitle: "Minor Project II",
        focus: ["Design and module development", "Integration and testing", "Project report and demonstration"] },
      { slug: "internship", title: "Internship", semester: 8, courseCode: "CSIT.422", courseTitle: "Internship",
        focus: ["Work plan and supervision record", "Implementation evidence", "Final report and presentation"] },
    ],
  },
} satisfies Record<string, {
  name: string; university: string; edition: string; syllabus: string; projects: SupervisedProject[];
}>;

export type ProjectProgram = keyof typeof projectPrograms;
export const projectProgramIds = Object.keys(projectPrograms) as ProjectProgram[];
export function projectProgram(id: string) {
  return Object.prototype.hasOwnProperty.call(projectPrograms, id)
    ? projectPrograms[id as ProjectProgram] : undefined;
}

export const defenseGuide = [
  { title: "Title defense", stage: "Initial approval", requirements: [
    "Present the proposed title and the problem it addresses.",
    "Check previous senior batches’ projects and explain that the title and work have not already been done by them.",
  ] },
  { title: "Proposal defense", stage: "Defense 1", requirements: [
    "Prepare the proposal with objectives, scope and a literature review of at least three papers.",
    "Include IEEE literature in the review. IEEE sources are compulsory for this supervision.",
  ] },
  { title: "Mid defense", stage: "Defense 2", requirements: [
    "Complete the project report through Chapter 3.",
    "Bring the supervision record with at least eight supervisor signatures.",
  ] },
  { title: "Final defense", stage: "Defense 3", requirements: [
    "Demonstrate the completed project.",
    "Submit the complete project documentation and report.",
  ] },
];
