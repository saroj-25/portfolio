import ExplorerFolderPage from "../ExplorerFolderPage";
import { notesMetadata } from "../metadata";
export const metadata = notesMetadata("Old Questions by Program and Semester | TU and FWU", "Browse TU BCA, TU CSIT and FWU CSIT exam questions by semester, subject and year.", "/notes/questions");
export default function Page() {
  return <ExplorerFolderPage folder="questions" title="Old questions" description="Browse past questions by program, semester, subject and exam year." />;
}
