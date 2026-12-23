import papers from "./pastPapers.json";
export const scans = papers.sets.flatMap((sets, i) =>
  sets.map((set) => ({
    ...set,
    semester: i + 1,
    path: "/notes/fwu-exams/" + set.id,
    starts: set.starts as Record<string, number | undefined>,
  })),
);
