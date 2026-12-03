import { useState, useEffect, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import { motion as Motion } from "framer-motion";

const EditNoteModal = ({ isOpen, note, onClose, onUpdate, isLoading }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    tag: "",
  });
  const modalRef = useRef(null);
  const previousActiveElement = useRef(null);

  // Sync form with note prop
  useEffect(() => {
    if (note) {
      setFormData({
        title: note.title,
        description: note.description,
        tag: note.tag,
      });
    }
  }, [note]);

  // Handle escape key and focus trap
  useEffect(() => {
    if (!isOpen) return;

    previousActiveElement.current = document.activeElement;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
      if (e.key === "Tab" && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    // Focus first input
    setTimeout(() => {
      const firstInput = modalRef.current?.querySelector("input");
      firstInput?.focus();
    }, 100);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      previousActiveElement.current?.focus();
    };
  }, [isOpen, onClose]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(formData);
  };

  // Inline SVG icons
  const XMarkIcon = ({ className }) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <Motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        className="fixed inset-0 bg-ink/50 flex items-center justify-center z-50 p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <Motion.div
          ref={modalRef}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="bg-paper-deep border-ink border-2 shadow-paper w-full max-w-md"
        >
          <div className="flex items-center justify-between p-4 border-b border-ink">
            <h2 id="modal-title" className="text-xl font-heading text-ink">Edit Note</h2>
            <button
              className="p-2 rounded bg-paper border-ink border hover:bg-paper-deep transition-colors"
              onClick={onClose}
              aria-label="Close modal"
            >
              <XMarkIcon className="w-5 h-5 text-ink-soft hover:text-tomato" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4">
            <div>
              <label htmlFor="edit-title" className="text-mono text-xs text-ink-soft uppercase tracking-wide block mb-1.5">
                Title
              </label>
              <div className="input-line">
                <input
                  id="edit-title"
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Title"
                  required
                  minLength={3}
                  maxLength={100}
                  className="text-ink placeholder-ink-soft"
                />
                <span className="line-draw" aria-hidden="true" />
              </div>
            </div>

            <div>
              <label htmlFor="edit-description" className="text-mono text-xs text-ink-soft uppercase tracking-wide block mb-1.5">
                Description
              </label>
              <div className="input-line">
                <textarea
                  id="edit-description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Description"
                  rows="4"
                  required
                  minLength={5}
                  maxLength={5000}
                  className="text-ink placeholder-ink-soft resize-none ruled-paper"
                />
                <span className="line-draw" aria-hidden="true" />
              </div>
            </div>

            <div>
              <label htmlFor="edit-tag" className="text-mono text-xs text-ink-soft uppercase tracking-wide block mb-1.5">
                Tag
              </label>
              <div className="input-line">
                <input
                  id="edit-tag"
                  type="text"
                  name="tag"
                  value={formData.tag}
                  onChange={handleChange}
                  placeholder="Tag"
                  maxLength={30}
                  className="text-ink placeholder-ink-soft"
                />
                <span className="line-draw" aria-hidden="true" />
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-2">
              <button
                type="button"
                className="btn-paper text-mono btn-paper-sm"
                onClick={onClose}
                disabled={isLoading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-paper btn-paper--primary text-mono btn-paper-sm"
                disabled={isLoading}
              >
                {isLoading ? "Saving…" : "Update"}
              </button>
            </div>
          </form>
        </Motion.div>
      </Motion.div>
    </AnimatePresence>
  );
};

export default EditNoteModal;