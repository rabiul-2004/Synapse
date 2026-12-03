import { useContext, useState, useMemo } from "react";
import NoteContext from "../context/notes/NoteContext";
import EditNoteModal from "./EditNoteModal";
import { toast } from "react-toastify";

const Noteitem = ({ note }) => {
  const { editNote, deleteNote } = useContext(NoteContext);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Deterministic color and tilt from note ID
  const colorClass = useMemo(() => {
    const colors = [
      'note-sunflower',
      'note-blush',
      'note-sage',
      'note-sky',
      'note-cream',
    ];
    let hash = 0;
    for (let i = 0; i < note._id.length; i++) {
      hash = note._id.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  }, [note._id]);

  const tiltClass = useMemo(() => {
    const tilts = [
      'tilt-n1', 'tilt-n2', 'tilt-n3', 'tilt-n4',
      'tilt-n5', 'tilt-n6', 'tilt-n7', 'tilt-n8',
    ];
    let hash = 0;
    for (let i = 0; i < note._id.length; i++) {
      hash = note._id.charCodeAt(i) + ((hash << 5) - hash);
    }
    return tilts[Math.abs(hash) % tilts.length];
  }, [note._id]);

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
      toast.success("NOTE UPDATED");
    } else {
      toast.error(response.error || "Update failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this note?")) return;

    setIsDeleting(true);
    const response = await deleteNote(id);
    setIsDeleting(false);
    if (response.success) {
      toast.success("NOTE DELETED");
    } else {
      toast.error(response.error || "Deletion failed");
    }
  };

  // Format date
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  // Inline SVG icons
  const PencilIcon = ({ className }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a1 1 0 01-1 1h-1" />
    </svg>
  );

  const TrashIcon = ({ className }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
    </svg>
  );

  return (
    <>
      <div
        className={`${colorClass} ${tiltClass} w-full h-56 sm:h-64 border-ink border-2 shadow-paper p-4 flex flex-col justify-between animate-note-drop-in transition-all duration-300 hover:animate-note-hover`}
        role="listitem"
        style={{
          backgroundColor: `var(--note-bg)`,
          transformOrigin: 'center center',
        }}
      >
        {/* Wasabi tape */}
        <div className="washi-tape" style={{ backgroundColor: `var(--tape-bg)` }} />

        {/* Content */}
        <div className="flex-1 min-h-0">
          <h2 className="text-lg sm:text-xl font-heading text-ink mb-2 truncate pr-2">{note.title}</h2>
          <p className="text-ink-soft text-sm leading-relaxed line-clamp-4">{note.description}</p>
        </div>

        {/* Footer: date + tag + actions */}
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-ink">
          <span className="text-mono text-xs text-ink-soft pl-3">{formatDate(note.createdAt)}</span>
          <div className="flex items-center gap-2 ml-4">
            <span className="text-mono text-xs px-2 py-0.5 bg-ink/10 border-ink border rounded text-ink capitalize whitespace-nowrap">{note.tag}</span>
            <div className="flex items-center space-x-1">
              <button
                className="p-2 rounded bg-paper border-ink border hover:bg-paper-deep transition-colors disabled:opacity-40"
                title="Edit Note"
                onClick={() => !isLoading && !isDeleting && setIsModalOpen(true)}
                disabled={isLoading || isDeleting}
                aria-label="Edit note"
              >
                <PencilIcon className="w-4 h-4 text-ink-soft hover:text-cobalt" />
              </button>
              <button
                className="p-2 rounded bg-paper border-ink border hover:bg-blush hover:border-tomato transition-colors disabled:opacity-40"
                title="Delete Note"
                onClick={() => !isLoading && !isDeleting && handleDelete(note._id)}
                disabled={isLoading || isDeleting}
                aria-label="Delete note"
              >
                <TrashIcon className="w-4 h-4 text-ink-soft hover:text-tomato" />
              </button>
            </div>
          </div>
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