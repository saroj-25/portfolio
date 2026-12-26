export const projectReportSections = [
  "Cover and Title Page",
  "Abstract",
  "Acknowledgement",
  "Table of Contents",
  "List of Abbreviations, List of Figures, and List of Tables",
  "Chapter 1: Introduction",
  "Chapter 2: Background Study and Literature Review",
  "Chapter 3: System Analysis and Design",
  "Appendices (screenshots)",
  "References",
  "Bibliography (if applicable)",
];

export const reportChapters = [
  { title: "Chapter 1 · Introduction", items: [
    "Introduction", "Problem Statement", "Objectives", "Scope and Limitations",
    "Development Methodology", "Report Organization",
  ] },
  { title: "Chapter 2 · Background Study and Literature Review", items: [
    "Background Study", "Literature Review",
  ] },
  { title: "Chapter 3 · System Analysis and Design", items: [
    "System Analysis", "Requirement Analysis (functional and non-functional requirements)",
    "Feasibility Analysis", "System Modelling (ER diagram, DFD or UML diagrams, as applicable)",
    "System Design (architecture, database schema, UI/UX and relevant diagrams)",
    "Algorithm Details (if applicable)",
  ] },
];

export const reportFormatting = [
  "Use A4 paper with 1-inch top, bottom and right margins and a 1.25-inch left margin.",
  "Use Times New Roman, 12 pt body text, justified paragraphs and 1.5 line spacing.",
  "Use bold 16 pt chapter titles, 14 pt section headings and 12 pt subsection headings.",
  "Number preliminary pages with Roman numerals and start Arabic numerals at Chapter 1. Center page numbers at the bottom.",
  "Center figures and tables. Place figure captions below figures and table captions above tables, using bold 12 pt captions.",
];

export const titleDefense = {
  presentation: [
    "Project title and objective",
    "Problem statements",
    "Literature review",
    "Dataset and how you will obtain it",
    "Architecture flow",
    "Tools and technologies",
  ],
  requirements: [
    "Present a short, descriptive title and check earlier senior batches’ projects for duplication.",
    "Explain the idea, real-world problem, 3–4 measurable objectives, scope and proposed solution.",
    "Justify the chosen technologies. The supplied eighth-semester title format asks for AI/ML algorithms and an explanation of the dataset source.",
    "The supplied eighth-semester title format allows five minutes per student. Slides made with generative AI tools are not accepted.",
    "The supplied sixth-semester guidelines require a printed document submitted to the department before title defense.",
  ],
};

export const defenseFormats = [
  {
    id: "proposal", title: "Proposal defense", label: "Defense 1",
    summary: "Present a clear proposal, review three related projects or papers and use IEEE citations.",
    report: [
      "Introduction and project background", "Problem statement", "Objectives",
      "Methodology covering requirements, feasibility and high-level system design",
      "Gantt chart and milestones", "Expected outcome", "References in IEEE format",
    ],
    presentation: [
      "Introduce the project and its importance", "Explain the problem and why the project is needed", "Compare three related projects or papers and identify their gaps",
      "Present specific objectives", "Explain requirement collection and analysis",
      "Discuss technical, operational and economic feasibility", "Demonstrate system design and workflow",
      "Show the Gantt chart and schedule", "Explain expected outcomes and benefits", "Cite references and prepare for questions",
    ],
    file: "/notes/projects/bca-proposal-format.pdf", fileLabel: "BCA proposal format",
  },
  {
    id: "mid", title: "Mid defense", label: "Defense 2",
    summary: "Submit the report fully completed through Chapter 3 and at least eight supervisor signatures.",
    report: projectReportSections,
    presentation: [
      "Title, team members, roll numbers, supervisor and college",
      "Introduction, domain background and need for the project",
      "Problem statement, affected users and limitations of the current approach",
      "Three or four objectives matching the report",
      "Existing systems, IEEE-style literature review and identified gaps",
      "Proposed system, target users and major modules",
      "Functional, non-functional, software and hardware requirements",
      "Architecture, component interactions and relevant design diagrams",
      "Gantt chart showing completed, ongoing and planned activities",
      "Implementation progress, 2–4 relevant screenshots and remaining tasks",
      "Conclusion, expected outcome, future work and Q&A",
    ],
    file: "/notes/projects/bca-mid-defense-format.pdf", fileLabel: "BCA mid-defense PPT format",
  },
  {
    id: "final", title: "Final defense", label: "Defense 3",
    summary: "Demonstrate the completed project and submit the complete report and documentation.",
    report: [
      "Preliminary pages and required approvals", "Chapters 1–3", "Chapter 4: Implementation and Testing",
      "Chapter 5: Conclusion and Future Recommendations", "Appendices and supporting evidence",
      "References in IEEE format and bibliography if applicable",
    ],
    presentation: [
      "Title, student details, semester, college and supervisor", "Introduction and domain background",
      "Problem statement and limitations of the existing system", "Three to five measurable objectives",
      "Existing systems, related research and gaps", "Proposed solution and key modules",
      "Architecture, technology stack and workflow", "Implementation, major features and algorithms",
      "Testing methods, test cases, results, screenshots and relevant performance metrics",
      "Conclusion, fulfilled objectives, limitations, future work and Q&A", "IEEE references",
    ],
    file: "/notes/projects/bca-final-defense-format.pdf", fileLabel: "BCA final-defense PPT format",
  },
];
