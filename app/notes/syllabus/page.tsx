import SyllabusFolders from "../SyllabusFolders";
import { notesMetadata } from "../metadata";
export const metadata = notesMetadata("BCA and CSIT Syllabus by Subject | TU and FWU", "Read TU BCA, TU BSc CSIT and FWU BSc CSIT syllabuses by subject in the online PDF viewer.", "/notes/syllabus");
export default function Page() {
  return <><h1>Subject syllabuses</h1><SyllabusFolders /></>;
}
