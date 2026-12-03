import { useContext, useState, useMemo } from "react";
import NoteContext from "../context/notes/NoteContext";
import EditNoteModal from "./EditNoteModal";
import { toast } from "react-toastify";

const MAX_TAG_TOTAL = 21;
const MAX_TAG_LINE = 11;

function formatTag(tag) {
  if (!tag) return '';
  
  const words = tag.split(' ');
  const shouldWrap = words.length > 1 || words.some(w => w.length > 10);
  const displayTag = tag.length > 21 ? tag.slice(0, 21) + '…' : tag;
  
  if (!shouldWrap) {
    return displayTag;
  }
  
  return words.map((word) => {
    if (word.length > 10) {
      const chunks = word.match(new RegExp(`.{1,${11}}`, 'g')) || [word];
      return chunks.join(' ');
    }
    return word;
  }).join(' ');
}

function getTagClasses(tag) {
  const words = tag.split(' ');
  const shouldWrap = words.length > 1 || words.some(w => w.length > 10);
  return `tag-chip ${shouldWrap ? 'flex-wrap' : ''} max-w-[10rem]`;
}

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

  // Inline SVG icons - fixed pencil icon
  const PencilIcon = ({ className }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5a2.121 2.121 0 0 1 3 3z" />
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

        {/* Footer: three equal zones - date | tag | actions */}
        <div className="note-card-footer flex items-center justify-between gap-4 mt-auto pt-3 border-t border-ink px-4 pb-4 mx-[-2px] mb-[-2px] border-b-0 border-r-0 border-l-0">
          {/* Zone 1: Date (left) */}
          <div className="flex-shrink-0 w-[33%] min-w-0">
            <span className="text-mono text-xs text-ink-soft leading-none whitespace-nowrap truncate block">{formatDate(note.createdAt)}</span>
          </div>

          {/* Zone 2: Tag (center) */}
          <div className="flex-shrink-0 w-[34%] min-w-0 flex justify-center">
            <span className={`tag-chip ${getTagClasses(note.tag).includes('flex-wrap') ? 'flex-wrap' : ''} max-w-full w-auto`}>
              {formatTag(note.tag)}
            </span>
          </div>

          {/* Zone 3: Actions (right) - edit + delete as single group */}
          <div className="flex-shrink-0 w-[33%] min-w-0 flex justify-end">
            <div className="note-footer-actions flex items-center gap-3 justify-end">
              <button
                className="btn-paper btn-icon bg-paper border-ink border hover:bg-paper-deep transition-colors disabled:opacity-40"
                title="Edit Note"
                onClick={() => !isLoading && !isDeleting && setIsModalOpen(true)}
                disabled={isLoading || isDeleting}
                aria-label="Edit note"
              >
                <PencilIcon className="text-ink-soft hover:text-cobalt" />
              </button>
              <button
                className="btn-paper btn-icon btn-paper--danger bg-paper border-ink border hover:bg-blush hover:border-tomato transition-colors disabled:opacity-40"
                title="Delete Note"
                onClick={() => !isLoading && !isDeleting && handleDelete(note._id)}
                disabled={isLoading || isDeleting}
                aria-label="Delete note"
              >
                <TrashIcon className="text-ink-soft hover:text-tomato" />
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