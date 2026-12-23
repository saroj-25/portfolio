import TeachingBoard from "./[course]/[unit]/TeachingBoard";
type Lecture = {
  title: string;
  pages: number;
  file: string;
  description?: string;
  summary?: string;
  exercise?: string;
  question?: string;
  answer?: string;
  sections?: { title: string; text: string }[];
};
type Example = {
  title: string;
  question: string;
  output: string;
  code?: string;
  why?: string;
};
export default function LectureBoard({
  note,
  examples,
}: {
  note: Lecture;
  examples?: Example[];
}) {
  const prompt =
    note.exercise || note.question || "What is the main idea on this page?";
  const summary = [
    note.summary || note.description,
    ...(note.sections || []).map((x) => x.title + "\n" + x.text),
  ].join("\n\n");
  const items = examples ||
    note.sections?.map((x) => ({
      title: x.title,
      question: "Explain this topic in your own words.",
      output: x.text,
    })) || [
      { title: note.title, question: prompt, output: note.answer || summary },
    ];
  const chapters = Object.fromEntries(
    Array.from({ length: note.pages }, (_, i) => [i + 1, "Page " + (i + 1)]),
  );
  return (
    <TeachingBoard
      key={note.file}
      file={note.file}
      summary={summary}
      items={items}
      unit={{
        name: note.title,
        pages: note.pages,
        chapters,
        prompts: Object.fromEntries(
          Object.keys(chapters).map((k) => [k, prompt]),
        ),
        explain: [],
      }}
    />
  );
}
