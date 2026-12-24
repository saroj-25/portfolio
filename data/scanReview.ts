import review from "./scanReview.json";

export function scanStatus(id: string, page: number) {
  return review[(id + "/" + page) as keyof typeof review] ?? "automatic";
}
export function scanLabel(status: ReturnType<typeof scanStatus>) {
  switch (status) {
    case "divider":
      return "Section divider · checked against scan";
    case "reviewed":
      return "Question text checked against scan";
    case "partial":
      return "Readable prompts checked · consult scan for diagrams and exact data";
    case "check":
      return "Low-confidence OCR · consult the original scan";
    default:
      return "Automatic transcription · verify against scan";
  }
}
