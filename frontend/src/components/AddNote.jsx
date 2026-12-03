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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const response = await addNote(formData);
    if (response.success) {
      toast.success("Note added");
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
    <div className="w-full max-w-lg bg-slate-900 rounded-2xl shadow-2xl p-8 mb-10 border border-slate-800 animate-fade-in-up">
      <h2 className="text-2xl font-bold mb-6 text-emerald-400 text-center flex items-center justify-center gap-2">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a1 1 0 01-1 1h-1" />
        </svg>
        New Note
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium mb-1 text-slate-200">Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter note title..."
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
            required
            minLength={3}
            maxLength={100}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1 text-slate-200">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Write your thoughts..."
            rows="4"
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition resize-none"
            required
            minLength={5}
            maxLength={5000}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1 text-slate-200">Tag (optional)</label>
          <input
            type="text"
            name="tag"
            value={formData.tag}
            onChange={handleChange}
            placeholder="e.g. work, personal, ideas"
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
            maxLength={30}
          />
        </div>

        <button
          type="submit"
          disabled={!isValid || isLoading}
          className={`w-full rounded-xl py-3 text-sm font-medium shadow-md transition-all ${
            !isValid || isLoading
              ? "bg-slate-700 text-slate-500 cursor-not-allowed"
              : "bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-500/25 -translate-y-0.5 cursor-pointer focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-slate-900"
          }`}
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Saving...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3M11 16l-4-4m0 0l4-4m-4 4h14" />
              </svg>
              Save Note
            </span>
          )}
        </button>
      </form>
    </div>
  );
};

export default AddNote;