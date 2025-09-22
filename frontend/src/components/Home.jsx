import { useState } from "react";
import Notes from "./Notes";

const Home = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    tag: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Saved Note:", formData);

    setFormData({
      title: "",
      description: "",
      tag: "",
    });
  };

  return (
    <div className="flex flex-col items-center min-h-screen px-4 py-8 bg-gray-900 text-gray-100">
      {/* Form Card */}
      <div className="w-full max-w-lg bg-gray-800 rounded-2xl shadow-xl p-8 mb-10 border border-gray-700">
        <h2 className="text-3xl font-bold mb-6 text-emerald-400 text-center">
          ✍️ Add a New Note
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-200">
              Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter note title..."
              className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-2 text-gray-100 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder-gray-400"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-200">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Write your thoughts..."
              rows="4"
              className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-2 text-gray-100 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder-gray-400"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-200">
              Tag
            </label>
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
            className="w-full bg-emerald-600 text-white rounded-xl py-2 text-sm font-medium shadow-md hover:bg-emerald-700 hover:shadow-lg transition transform hover:-translate-y-0.5"
          >
            💾 Save Note
          </button>
        </form>
      </div>

      {/* Notes Section */}
      <div className="w-full max-w-6xl">
        <h2 className="text-2xl font-semibold text-gray-200 mb-6">
          Your Notes
        </h2>
        <Notes />
      </div>
    </div>
  );
};

export default Home;
