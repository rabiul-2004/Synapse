import { useContext } from "react";
import NoteContext from "../context/notes/NoteContext";
import Noteitem from "./Noteitem";

const Notes = () => {
  const { allnotes } = useContext(NoteContext);

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {allnotes.length !== 0 ? (
        allnotes.map((item, index) => <Noteitem key={index} note={item} />)
      ) : (
        <p className="text-gray-400 col-span-full text-center">
          No items to display
        </p>
      )}
    </div>
  );
};

export default Notes;
