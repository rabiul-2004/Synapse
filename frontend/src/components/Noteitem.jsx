import { useContext, useState, useMemo } from "react";
import NoteContext from "../context/notes/NoteContext";
import EditNoteModal from "./EditNoteModal";
import { toast } from "react-toastify";

const MAX_TAG_TOTAL = 21;

// Shorten very long tags. Anything that still doesn't fit is cut with an
// ellipsis by CSS (.note-tag), and the full text is available via title="".
function formatTag(tag) {
  if (!tag) return "";
  return tag.length > MAX_TAG_TOTAL ? tag.slice(0, MAX_TAG_TOTAL) + "…" : tag;
}

// Icons live outside the component so they are not re-created on every render.
const PencilIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5a2.121 2.121 0 0 1 3 3z" />
  </svg>
);

const TrashIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
  </svg>
);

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

  return (
    <>
      <div
        className={`${colorClass} ${tiltClass} w-full h-56 sm:h-64 border-ink border-2 shadow-paper p-4 flex flex-col animate-note-drop-in transition-all duration-300 hover:animate-note-hover`}
        role="listitem"
        style={{
          backgroundColor: `var(--note-bg)`,
          transformOrigin: 'center center',
        }}
      >
        {/* Wasabi tape */}
        <div className="washi-tape" style={{ backgroundColor: `var(--tape-bg)` }} />

        {/* Content */}
        <div className="flex-1 min-h-0 flex flex-col">
          <h2 className="text-lg sm:text-xl font-heading text-ink mb-2 truncate pr-2">{note.title}</h2>
          <p className="text-ink-soft text-sm leading-relaxed line-clamp-4 flex-1">{note.description}</p>
        </div>

        {/* Footer: one row, date | tag | actions. Styles live in .note-footer*. */}
        <div className="note-footer">
          <span className="note-footer__date">{formatDate(note.createdAt)}</span>

          <div className="note-footer__tag-slot">
            {note.tag && (
              <span className="note-tag" title={note.tag}>
                {formatTag(note.tag)}
              </span>
            )}
          </div>

          <div className="note-footer__actions">
            <button
              type="button"
              className="note-action note-action--edit"
              title="Edit Note"
              onClick={() => !isLoading && !isDeleting && setIsModalOpen(true)}
              disabled={isLoading || isDeleting}
              aria-label="Edit note"
            >
              <PencilIcon />
            </button>
            <button
              type="button"
              className="note-action note-action--danger"
              title="Delete Note"
              onClick={() => !isLoading && !isDeleting && handleDelete(note._id)}
              disabled={isLoading || isDeleting}
              aria-label="Delete note"
            >
              <TrashIcon />
            </button>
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