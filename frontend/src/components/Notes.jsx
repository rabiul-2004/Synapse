import { useContext } from "react";
import NoteContext from "../context/notes/NoteContext";
import Noteitem from "./Noteitem";

const Notes = () => {
  const { allnotes, addNote } = useContext(NoteContext);

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {allnotes.map((item, index) => (
        <Noteitem key={index} note={item} />
      ))}
    </div>
  );
};

export default Notes;
