import ExplorerFolderPage from "../ExplorerFolderPage";
import { notesMetadata } from "../metadata";
export const metadata = notesMetadata("BCA and CSIT Syllabus by Subject | TU and FWU", "Browse TU BCA, TU CSIT and FWU CSIT syllabuses by semester and subject.", "/notes/syllabus");
export default function Page() {
  return <ExplorerFolderPage folder="syllabus" title="BCA and CSIT syllabus" description="Browse university syllabuses by program, semester and subject." />;
}
