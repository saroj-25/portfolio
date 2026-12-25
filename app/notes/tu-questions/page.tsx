import QuestionFolders from "../QuestionFolders";
import { notesMetadata } from "../metadata";
export const metadata = { ...notesMetadata("Old Questions by Subject and Year | TU BCA, TU CSIT, FWU CSIT", "Read subject-wise old questions and scanned papers for TU BCA, TU BSc CSIT and FWU BSc CSIT.", "/notes/questions"), alternates: { canonical: "/notes/questions" } };
export default function Page() {
  return <><h1>Old questions by subject</h1><QuestionFolders /></>;
}
