import ExplorerFolderPage from "../ExplorerFolderPage";
import { notesMetadata } from "../metadata";
export const metadata = notesMetadata("Old Questions by Program and Subject | TU and FWU", "Browse TU BCA, TU CSIT and FWU CSIT exam questions by subject and year.", "/notes/questions");
export default function Page() {
  return <ExplorerFolderPage folder="questions" title="Old questions" description="Browse past questions by university, subject and exam year." />;
}
