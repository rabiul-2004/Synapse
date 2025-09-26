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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await addNote(formData);
    if (response.success) {
      toast.success("Note Added");
    } else {
      toast.error("Failed to Add Note !!");
    }

    setFormData({
      title: "",
      description: "",
      tag: "",
    });
  };
  return (
    <div className="w-full max-w-lg bg-gray-800 rounded-2xl shadow-xl p-8 mb-10 border border-gray-700">
      <h2 className="text-3xl font-bold mb-6 text-emerald-400 text-center">
        ✍️ Add a New Note
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <p className="block text-sm font-medium mb-1 text-gray-200">Title</p>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter note title..."
            className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-2 text-gray-100 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder-gray-400"
            required
            minLength={3}
          />
        </div>

        <div>
          <p className="block text-sm font-medium mb-1 text-gray-200">
            Description
          </p>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Write your thoughts..."
            rows="4"
            className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-2 text-gray-100 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder-gray-400"
            required
            minLength={5}
          />
        </div>

        <div>
          <p className="block text-sm font-medium mb-1 text-gray-200">Tag</p>
          <input
            type="text"
            name="tag"
            value={formData.tag}
            onChange={handleChange}
            placeholder="e.g. work, personal"
            className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-2 text-gray-100 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder-gray-400"
          />
        </div>

        <button
          type="submit"
          disabled={
            formData.title.length < 3 || formData.description.length < 5
          }
          className={`w-full rounded-xl py-2 text-sm font-medium shadow-md transition transform
    ${
      formData.title.length < 3 || formData.description.length < 5
        ? "bg-gray-500 text-gray-300 cursor-not-allowed"
        : "bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
    }`}
        >
          💾 Save Note
        </button>
      </form>
    </div>
  );
};

export default AddNote;
