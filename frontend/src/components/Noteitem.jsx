import { useContext, useState } from "react";
import NoteContext from "../context/notes/NoteContext";
import EditNoteModal from "./EditNoteModal";
import { toast } from "react-toastify";

const Noteitem = ({ note }) => {
  const { editNote, deleteNote } = useContext(NoteContext);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Handle update from modal
  const handleUpdate = async (updatedNote) => {
    const response = await editNote(
      note._id,
      updatedNote.title,
      updatedNote.description,
      updatedNote.tag
    );
    setIsModalOpen(false);
    if (response.success) {
      toast.success("Note Updated");
    } else {
      toast.error("Updation failed !!");
    }
  };

  const handleDelete = async (id) => {
    const response = await deleteNote(id);
    if (response.success) {
      toast.success("Note Deleted");
    } else {
      toast.error("Deletion Failed !!");
    }
  };

  return (
    <>
      <div className="w-full rounded-2xl bg-gray-800 border border-gray-700 shadow-md hover:shadow-lg transition p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-gray-100">{note.title}</h2>
          <span className="px-2 py-1 text-xs font-medium text-gray-100 bg-emerald-600 rounded-full capitalize">
            {note.tag}
          </span>
        </div>

        <p className="text-gray-300 text-sm leading-relaxed mb-4">
          {note.description}
        </p>

        <div className="flex justify-end space-x-4">
          <i
            className="fa-regular fa-pen-to-square cursor-pointer text-gray-300 hover:text-emerald-400 transition transform hover:scale-110"
            title="Edit Note"
            onClick={() => setIsModalOpen(true)}
          ></i>
          <i
            className="fa-regular fa-trash-can cursor-pointer text-gray-300 hover:text-red-500 transition transform hover:scale-110"
            title="Delete Note"
            onClick={() => handleDelete(note._id)}
          ></i>
        </div>
      </div>

      <EditNoteModal
        isOpen={isModalOpen}
        note={note}
        onClose={() => setIsModalOpen(false)}
        onUpdate={handleUpdate}
      />
    </>
  );
};

export default Noteitem;
