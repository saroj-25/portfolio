export const cProgrammingPdfs = [
  { year: "2024", file: "/notes/exams/tu-bca-c-programming-2024.pdf" },
  { year: "2023", file: "/notes/exams/tu-bca-c-programming-2023.pdf" },
  { year: "2022", file: "/notes/exams/tu-bca-c-programming-2022.pdf" },
  { year: "2018", file: "/notes/exams/tu-bca-c-programming-2018.pdf" },
].map((paper) => ({
  ...paper,
  path: "/notes/questions/tu-bca/c-programming/" + paper.year,
}));
