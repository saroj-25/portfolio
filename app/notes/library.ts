import { fwuSubjects } from "@/data/fwuStudy";
import { bcaUnits } from "@/data/bcaC";
import { semesters } from "@/data/study";
import { guides } from "@/data/guides";
import { cLabs, cLabPath } from "@/data/cLabs";
import { courses } from "@/data/programmingCourses";
import { aiNotes } from "@/data/notes";
import { daaNotes } from "@/data/daaNotes";
import { detailPages } from "@/data/caseStudies";
import { subjects } from "@/data/examYears";
import { syllabi, syllabusPath } from "@/data/syllabi";
import dsa from "@/data/dsa.json";
import { paperGroups } from "@/data/paperGroups";
import bca from "@/data/bcaStudy.json";

export type Entry = {
  folder: string;
  kind: string;
  title: string;
  href: string;
  keywords: string;
  group?: string;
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
    group?: string,
  ) {
    entries.push({ folder, kind, title, href, keywords, group });
  }
  for (const subject of fwuSubjects)
    add(
      "FWU CSIT Notes",
      "Notes",
      subject.code + " · " + subject.name,
      subject.path,
      "FWU Far Western University BSc CSIT " +
        subject.checklist.join(" ") +
        " " +
        subject.sections.map((x) => x.title).join(" "),
      "Semester " + subject.semester,
    );
  for (const [slug, name] of Object.entries(subjects)) {
    const base = "/notes/" + slug;
    const units =
      courses.find((c) => c.slug === slug)?.units ??
      (slug === "artificial-intelligence" ? aiNotes : daaNotes);
    if (slug === "c-programming") {
      const keywords =
        tags[slug] + " BCA 102 TU 2025 semester 1 first semester";
      add(
        name,
        "Notes",
        "BCA-102 · Semester 1 · 2025 syllabus",
        base,
        keywords,
      );
      for (const unit of bcaUnits) {
        const title = "Unit " + unit.number + " · " + unit.title;
        const group = title + " · " + unit.hours + " hrs";
        add(
          name,
          "Notes",
          "Unit overview and worked examples",
          "/notes/bca-102/unit-" + unit.number,
          keywords + " " + title + " " + unit.summary,
          group,
        );
        for (const topic of unit.topics) {
          const u = units.find((item) => item.slug === topic)!;
          add(
            name,
            "Notes",
            u.title,
            base + "/" + topic,
            keywords +
              " " +
              title +
              " " +
              ("summary" in u ? u.summary : u.description),
            group,
          );
        }
        for (const lab of cLabs.filter((l) => l.unit === unit.number))
          add(
            name,
            "Labs",
            "Lab " + lab.number + " · " + lab.title,
            lab.path,
            keywords + " " + title + " " + lab.summary,
            group,
          );
      }
      add(
        name,
        "Notes",
        "Programming techniques and modular design",
        base + "/programming-techniques",
        keywords,
        "Supplement",
      );
      continue;
    }
    add(name, "Notes", "Course overview", base, tags[slug]);
    units.forEach((u, i) => {
      const label = "Unit " + ("unit" in u ? u.unit : i + 1);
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
  add(
    "Syllabus",
    "Syllabus",
    "TU BCA syllabus · 2025",
    "/notes/tu-bca-syllabus",
    "Tribhuvan University",
    "TU BCA",
  );
  for (const course of bca) {
    const term = "Semester " + course.semester;
    add(
      "TU BCA",
      "Notes",
      "BCA " + course.code + " · " + course.title,
      "/notes/tu-bca-syllabus#bca-" + course.code,
      term + " " + course.topics.join(" ") + " " + course.note,
      term,
    );
  }
  for (let n = 1; n <= 8; n++)
    add(
      "Syllabus",
      "Syllabus",
      "TU BCA · Semester " + n,
      "/notes/tu-bca-syllabus#semester-" + n,
      bca
        .filter((c) => c.semester === n)
        .map((c) => c.title)
        .join(" "),
      "TU BCA",
    );
  for (const id of ["fwu", "tu"] as const) {
    const u = syllabi[id];
    const label = id.toUpperCase() + " BSc CSIT";
    add(
      "Syllabus",
      "Syllabus",
      label + " syllabus · " + u.edition + " BS",
      syllabusPath(id),
      u.name + " bsccsit",
      label,
    );
    u.semesters.forEach((list, i) =>
      add(
        "Syllabus",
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
        label,
      ),
    );
  }
  for (const g of paperGroups) {
    for (const t of g.terms) {
      const group = "Semester " + t.semester;
      const folder = "Exam papers · " + g.name;
      for (const rows of t.courses)
        for (const e of rows) {
          add(
            folder,
            "Questions",
            e.name + " · " + e.date,
            e.path,
            group +
              " old questions solutions " +
              e.rows.map((q) => q.question).join(" "),
            group,
          );
        }
      for (const f of t.scans)
        add(
          folder,
          "Questions",
          f.title + " · " + f.pages + " pages",
          f.path,
          group + " past questions exam papers",
          group,
        );
    }
  }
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
  for (const x of semesters)
    add(
      "Semester guides",
      "Notes",
      x.title,
      x.path,
      x.subjects.map((c) => c.code + " " + c.title).join(" "),
      x.program.name,
    );
  for (const g of guides)
    add("Degree guides", "Guide", g.title, "/notes/guides/" + g.slug, g.answer);
  add(
    "Practice room",
    "Practice",
    "MCQs, bilingual lessons and viva",
    "/notes/practice",
    "English Nepali quiz viva",
  );
  add(
    "Practice room",
    "Practice",
    "Sorting visualizer",
    "/notes/practice#sort",
    "selection bubble sort",
  );
  add(
    "Practice room",
    "Practice",
    "C, Java and Python playground",
    "/notes/practice#code",
    "compiler online editor",
  );
  return entries.filter(
    (entry) =>
      ["Notes", "Labs", "PDF"].includes(entry.kind) &&
      !["TU BCA", "Semester guides"].includes(entry.folder),
  );
}
