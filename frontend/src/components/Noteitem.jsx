import { useContext, useState } from "react";
import NoteContext from "../context/notes/NoteContext";
import EditNoteModal from "./EditNoteModal";
import { toast } from "react-toastify";
import { PencilIcon, TrashIcon } from "@heroicons/react/24/outline";

const Noteitem = ({ note }) => {
  const { editNote, deleteNote } = useContext(NoteContext);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Handle update from modal
  const handleUpdate = async (updatedNote) => {
    setIsLoading(true);
    const response = await editNote(
      note._id,
      updatedNote.title,
      updatedNote.description,
      updatedNote.tag
    );
    setIsLoading(false);
    setIsModalOpen(false);
    if (response.success) {
      toast.success("Note updated");
    } else {
      toast.error(response.error || "Update failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;

    setIsDeleting(true);
    const response = await deleteNote(id);
    setIsDeleting(false);
    if (response.success) {
      toast.success("Note deleted");
    } else {
      toast.error(response.error || "Deletion failed");
    }
  };

  return (
    <>
      <div
        className="w-full rounded-2xl bg-slate-900 border border-slate-800 shadow-lg hover:shadow-xl hover:border-slate-700 transition-all duration-300 p-5 flex flex-col justify-between animate-fade-in-up"
        role="listitem"
      >
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-slate-100 truncate pr-4">{note.title}</h2>
          <span className="px-2 py-1 text-xs font-medium text-emerald-300 bg-emerald-500/20 rounded-full capitalize flex-shrink-0">
            {note.tag}
          </span>
        </div>

        <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3">{note.description}</p>

        <div className="flex justify-end space-x-2">
          <button
            className={`p-2 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-slate-800 transition ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
            title="Edit Note"
            onClick={() => !isLoading && !isDeleting && setIsModalOpen(true)}
            disabled={isLoading || isDeleting}
            aria-label="Edit note"
          >
            <PencilIcon className="w-5 h-5" />
          </button>
          <button
            className={`p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition ${isDeleting ? "opacity-50 cursor-not-allowed" : ""}`}
            title="Delete Note"
            onClick={() => !isLoading && !isDeleting && handleDelete(note._id)}
            disabled={isLoading || isDeleting}
            aria-label="Delete note"
          >
            <TrashIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      <EditNoteModal
        isOpen={isModalOpen}
        note={note}
        onClose={() => setIsModalOpen(false)}
        onUpdate={handleUpdate}
        isLoading={isLoading}
      />
    </>
  );
};

export default Noteitem;