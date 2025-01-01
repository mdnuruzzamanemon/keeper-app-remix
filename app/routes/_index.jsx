import { useLoaderData } from "@remix-run/react";
import CreateNote from "../components/createNote";
import Note from "../components/Note"

export default function Index() {
  return (
    <main>

      <CreateNote />

      {/* <!-- Notes Container --> */}
      <div className="notes-container">
        {/* <!-- Sample Note --> */}
        <Note />
      </div>
    </main>
  );
}


