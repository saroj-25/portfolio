import { scanStatus } from "@/data/scanReview";
import texts from "@/data/scanText.json";
import { examYears } from "@/data/examYears";
import { scans } from "@/data/scans";
export const dynamic = "force-static";
export function GET() {
  return Response.json([
    ...examYears.map((e) => ({
      title:
        (e.program.startsWith("FWU") ? "" : "TU ") +
        e.program +
        " · " +
        e.name +
        " · " +
        e.date,
      path: e.path,
      text: e.rows.map((q) => q.question).join(" "),
    })),
    ...scans.flatMap((s) =>
      texts[s.id as keyof typeof texts].map((t, i) => ({
        title:
          "FWU CSIT · Semester " +
          s.semester +
          " · " +
          s.title +
          " · Page " +
          (i + 1),
        path: s.path + "#page-" + (i + 1),
        text: scanStatus(s.id, i + 1) === "check" ? "" : t.replace(/\s+/g, " "),
      })),
    ),
  ]);
}
