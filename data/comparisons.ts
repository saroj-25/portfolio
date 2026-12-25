import { syllabi } from "./syllabi";
import { subjectSyllabus } from "./syllabusPages";

const topics = [
  ["C programming", "CSC115", "CSIT.115", "Build a command line program and practise pointers."],
  ["Data structures", "CSC211", "CSIT.121", "Use queues for a help desk and trees for a searchable catalogue."],
  ["Databases", "CSC265", "CSIT.223", "Design a library database and write SQL queries for overdue loans."],
  ["Artificial intelligence", "CSC266", "CSIT.312", "Compare search strategies for finding a route."],
  ["Algorithm design", "CSC325", "CSIT.311", "Compare sorting approaches and explain their running time."],
  ["Operating systems", "CSC264", "CSIT.215", "Explore process scheduling and memory management."],
  ["Software engineering", "CSC375", "CSIT.324", "Plan, implement and review a team software project."],
  ["Advanced Java", "CSC419", "CSIT.412", "Build a database backed Java application."],
];
function locate(id: "tu" | "fwu", code: string) {
  const u = syllabi[id];
  const semester = u.semesters.findIndex((term) => term.some((line) => line.split(" ")[0] === code)) + 1;
  const line = u.semesters.flat().find((x) => x.split(" ")[0] === code);
  return { code, semester, title: line?.slice(code.length + 1) ?? code,
    pdf: subjectSyllabus(id === "tu" ? "tu-csit" : "fwu-csit", code),
    path: "/notes/semester/" + (id === "tu" ? "tu-csit" : "fwu-csit") + "-" + semester };
}
export const comparisons = topics.map(([name, tu, fwu, project]) => ({
  name, project, tu: locate("tu", tu), fwu: locate("fwu", fwu),
}));
