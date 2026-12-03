import { useContext, useState, useMemo } from "react";
import NoteContext from "../context/notes/NoteContext";
import Noteitem from "./Noteitem";

const Notes = () => {
  const { filteredNotes, searchTerm, filterTag, handleSearch, handleFilter, allnotes, isLoading } = useContext(NoteContext);
  const [localSearch, setLocalSearch] = useState(searchTerm);

  const uniqueTags = useMemo(() => {
    const tags = new Set(allnotes.map((note) => note.tag));
    return ["All", ...tags];
  }, [allnotes]);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setLocalSearch(value);
    handleSearch(value);
  };

  const handleFilterChange = (e) => {
    handleFilter(e.target.value);
  };

  return (
    <div>
      <div className="mb-6 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search notes..."
            value={localSearch}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
            aria-label="Search notes"
          />
        </div>
        <select
          value={filterTag}
          onChange={handleFilterChange}
          className="px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition min-w-[150px]"
          aria-label="Filter by tag"
        >
          {uniqueTags.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
      </div>

      {isLoading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading notes">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="rounded-2xl bg-slate-800 border border-slate-700 p-5 animate-pulse">
              <div className="h-5 bg-slate-700 rounded w-3/4 mb-3" />
              <div className="h-4 bg-slate-700 rounded w-full mb-2" />
              <div className="h-4 bg-slate-700 rounded w-2/3" />
            </div>
          ))}
        </div>
      ) : filteredNotes.length !== 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="list" aria-label="Notes">
          {filteredNotes.map((item) => (
            <Noteitem key={item._id} note={item} />
          ))}
        </div>
      ) : (
        <p className="text-slate-500 col-span-full text-center py-12">
          {allnotes.length === 0
            ? "No notes yet. Create your first note above!"
            : "No notes match your search or filter"}
        </p>
      )}
    </div>
  );
};

export default Notes;