import { cLabs, cLabPath } from "@/data/cLabs";
import { courses } from "@/data/programmingCourses";
import { aiNotes } from "@/data/notes";
import { daaNotes } from "@/data/daaNotes";
import { detailPages } from "@/data/caseStudies";
import { examYears, subjects } from "@/data/examYears";
import { syllabi, syllabusPath } from "@/data/syllabi";
import dsa from "@/data/dsa.json";
import papers from "@/data/pastPapers.json";

export type Entry = {
  folder: string;
  kind: string;
  title: string;
  href: string;
  keywords: string;
};
const tags: Record<string, string> = {
  "artificial-intelligence": "AI CSC266 CSIT.312 BCA FWU TU",
  "design-and-analysis-of-algorithms": "DAA CSC325 CSIT.311 FWU TU",
  "data-structures-and-algorithms": "DSA CSC211 CSIT.121 BCA FWU TU",
  "c-programming": "BCA-102 CSC115 CSIT.115 FWU TU",
  "advanced-java": "BCA CSC419 CSIT.412 FWU TU",
  dbms: "BCA CSC265 CSIT.223 FWU TU",
  multimedia: "BCA CSC330 TU",
};
export function library() {
  const entries: Entry[] = [];
  function add(
    folder: string,
    kind: string,
    title: string,
    href: string,
    keywords = "",
  ) {
    entries.push({ folder, kind, title, href, keywords });
  }
  for (const [slug, name] of Object.entries(subjects)) {
    const base = "/notes/" + slug;
    const units =
      courses.find((c) => c.slug === slug)?.units ??
      (slug === "artificial-intelligence" ? aiNotes : daaNotes);
    add(name, "Notes", "Course overview", base, tags[slug]);
    units.forEach((u, i) => {
      const label =
        slug === "c-programming"
          ? "Topic " + (i + 1)
          : "Unit " + ("unit" in u ? u.unit : i + 1);
      const keywords = "topics" in u ? u.topics.join(" ") : u.summary;
      add(
        name,
        "Notes",
        label + " · " + u.title,
        base + "/" + u.slug,
        tags[slug] + " " + keywords,
      );
      if ("file" in u && u.file) add(name, "PDF", u.title, u.file, tags[slug]);
    });
  }
  const c = subjects["c-programming"],
    algorithms = subjects["data-structures-and-algorithms"];
  add(c, "Labs", "C practical manual", cLabPath);
  for (const l of cLabs)
    add(c, "Labs", "Lab " + l.number + " · " + l.title, l.path, l.summary);
  for (const t of dsa.filter((t) => t.lab).sort((a, b) => a.lab - b.lab)) {
    const index = dsa.filter((x) => x.unit === t.unit).indexOf(t) + 1;
    add(
      algorithms,
      "Labs",
      "Lab " + t.lab + " · " + t.title,
      "/notes/data-structures-and-algorithms/" + t.unit + "#concept-" + index,
      "C Java Python " + t.task,
    );
  }
  add(
    subjects["advanced-java"],
    "PDF",
    "Advanced Java complete notes",
    "/notes/advanced-java/advanced-java-complete.pdf",
  );
  add(subjects.dbms, "PDF", "SQL practice", "/notes/dbms/sql-practice.pdf");
  for (const id of ["fwu", "tu"] as const) {
    const u = syllabi[id];
    const label = id.toUpperCase() + " BSc CSIT";
    add(
      "Syllabi",
      "Syllabus",
      label + " syllabus · " + u.edition + " BS",
      syllabusPath(id),
      u.name + " bsccsit",
    );
    u.semesters.forEach((list, i) =>
      add(
        "Syllabi",
        "Syllabus",
        label + " · Semester " + (i + 1),
        syllabusPath(id) + "#semester-" + (i + 1),
        [
          u.name,
          "bsccsit",
          ...list,
          ...u.electives
            .filter((g) => g.semester === i + 1)
            .flatMap((g) => g.options),
        ].join(" "),
      ),
    );
  }
  add(
    "Exam papers",
    "Questions",
    "All old questions and solutions",
    "/notes/tu-questions",
    "TU BCA CSIT FWU",
  );
  for (const e of examYears) {
    const uni = e.program.startsWith("FWU") ? e.program : "TU " + e.program;
    add(
      subjects[e.course] ?? "Exam papers",
      "Questions",
      uni + " · " + e.date + " · " + e.name,
      e.path,
      "old questions solutions " + e.rows.map((q) => q.question).join(" "),
    );
  }
  papers.sets.forEach((set, i) =>
    set.forEach((f) =>
      add(
        "Exam papers",
        "PDF",
        "FWU · Semester " + (i + 1) + " · " + f.title,
        f.url,
        "CSIT past questions Google Drive",
      ),
    ),
  );
  add(
    subjects["artificial-intelligence"],
    "Practice",
    "AI search visualizer",
    "/notes/ai-search-visualizer",
    "BFS DFS A* informed uninformed",
  );
  for (const [slug, p] of [
    ["artificial-intelligence", detailPages.searchExample],
    ["design-and-analysis-of-algorithms", detailPages.knapsackExample],
  ] as const)
    add(subjects[slug], "Practice", p.title, p.path);
  return entries;
}
