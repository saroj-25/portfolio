import { questionCatalog } from "@/data/questionCatalog";
export async function GET(_request: Request, { params }: { params: Promise<{ program: string; subject: string; year: string }> }) {
  const { program, subject, year } = await params;
  const paper = questionCatalog.find((p) => p.id === program)?.subjects
    .find((s) => s.course === subject)?.years.find((y) => y.slug === year);
  if (!paper) return Response.json({ error: "Question paper not found" }, { status: 404 });
  return Response.json(paper.rows.map(({ question, label, group, image, alt }) => ({ question, label, group, image, alt })));
}
