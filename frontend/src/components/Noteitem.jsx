import React from "react";

const Noteitem = ({ note }) => {
  return (
    <div className="w-full rounded-2xl bg-gray-800 border border-gray-700 shadow-md hover:shadow-lg transition p-5 flex flex-col justify-between">
      {/* Header: Title + Tag */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold text-gray-100">{note.title}</h2>
        <span className="px-2 py-1 text-xs font-medium text-gray-100 bg-emerald-600 rounded-full capitalize">
          {note.tag}
        </span>
      </div>

      {/* Description */}
      <p className="text-gray-300 text-sm leading-relaxed mb-4">
        {note.description}
      </p>

      {/* Action Icons */}
      <div className="flex justify-end space-x-4">
        <i
          className="fa-regular fa-pen-to-square cursor-pointer text-gray-300 hover:text-emerald-400 transition transform hover:scale-110"
          title="Edit Note"
        ></i>
        <i
          className="fa-regular fa-trash-can cursor-pointer text-gray-300 hover:text-red-500 transition transform hover:scale-110"
          title="Delete Note"
        ></i>
      </div>
    </div>
  );
};

export default Noteitem;
