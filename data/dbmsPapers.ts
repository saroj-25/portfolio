export const dbmsPapers = [
  { year: "2023" },
  { year: "2021", original: "/notes/exams/dbms/tu-bca-dbms-2021.docx" },
  { year: "2020", original: "/notes/exams/dbms/tu-bca-dbms-2020.docx" },
].map((p) => ({
  ...p,
  file: "/notes/exams/dbms/tu-bca-dbms-" + p.year + ".pdf",
  path: "/notes/questions/tu-bca/dbms/" + p.year,
}));
