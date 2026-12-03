import { useState, useContext } from "react";
import NoteContext from "../context/notes/NoteContext";
import { toast } from "react-toastify";

const AddNote = () => {
  const { addNote } = useContext(NoteContext);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    tag: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showStamp, setShowStamp] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const response = await addNote(formData);
    if (response.success) {
      toast.success("NOTE SAVED");
      setShowStamp(true);
      setTimeout(() => setShowStamp(false), 1500);
    } else {
      toast.error(response.error || "Failed to add note");
    }

    setFormData({
      title: "",
      description: "",
      tag: "",
    });
    setIsLoading(false);
  };

  const isValid = formData.title.length >= 3 && formData.description.length >= 5;

  return (
    <div className="w-full max-w-2xl mx-auto mb-10 animate-form-slide">
      {/* Taped down form sheet */}
      <div className="relative bg-paper-deep border-ink border-2 shadow-paper p-6 sm:p-8">
        {/* Washi tape on top */}
        <div className="washi-tape" style={{ backgroundColor: "var(--color-cobalt)" }} />

        {/* Header */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cobalt">
            <path d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a1 1 0 01-1 1h-1" />
          </svg>
          <h2 className="text-xl sm:text-2xl font-heading text-ink">New Note</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="title" className="text-mono text-xs text-ink-soft uppercase tracking-wide block mb-1.5">
              Title
            </label>
            <div className="input-line">
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter note title…"
                required
                minLength={3}
                maxLength={100}
                disabled={isLoading}
                className="text-ink placeholder-ink-soft"
              />
              <span className="line-draw" aria-hidden="true" />
            </div>
          </div>

          <div>
            <label htmlFor="description" className="text-mono text-xs text-ink-soft uppercase tracking-wide block mb-1.5">
              Description
            </label>
            <div className="input-line">
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Write your thoughts…"
                rows="4"
                required
                minLength={5}
                maxLength={5000}
                disabled={isLoading}
                className="text-ink placeholder-ink-soft resize-none ruled-paper"
              />
              <span className="line-draw" aria-hidden="true" />
            </div>
          </div>

          <div>
            <label htmlFor="tag" className="text-mono text-xs text-ink-soft uppercase tracking-wide block mb-1.5">
              Tag (optional)
            </label>
            <div className="input-line">
              <input
                type="text"
                id="tag"
                name="tag"
                value={formData.tag}
                onChange={handleChange}
                placeholder="work, personal, ideas…"
                maxLength={30}
                disabled={isLoading}
                className="text-ink placeholder-ink-soft"
              />
              <span className="line-draw" aria-hidden="true" />
            </div>
          </div>

          <button
            type="submit"
            disabled={!isValid || isLoading}
            className="btn-paper btn-paper--primary w-full btn-paper-lg text-mono"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Saving…
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3M11 16l-4-4m0 0l4-4m-4 4h14" />
                </svg>
                Save Note
              </span>
            )}
          </button>
        </form>

        {/* SAVED stamp */}
        {showStamp && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 animate-stamp-thump animate-stamp-fade pointer-events-none">
            <div className="bg-tomato text-white text-mono text-xs px-4 py-2 border-ink border-2 shadow-stamp transform rotate-3 uppercase tracking-wide">
              SAVED
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddNote;