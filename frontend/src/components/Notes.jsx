import { useContext, useState, useMemo } from "react";
import NoteContext from "../context/notes/NoteContext";
import Noteitem from "./Noteitem";

const Notes = () => {
  const {
    filteredNotes,
    searchTerm,
    filterTag,
    handleSearch,
    handleFilter,
    allnotes,
    isLoading,
    pagination,
    goToPage,
    changeLimit,
  } = useContext(NoteContext);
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

  const handleLimitChange = (e) => {
    changeLimit(parseInt(e.target.value, 10));
  };

  const renderPagination = () => {
    const { page, totalPages } = pagination;
    if (totalPages <= 1) return null;

    const pages = [];
    const maxVisible = 5;
    let start = Math.max(1, page - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);

    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return (
      <nav className="flex items-center justify-center gap-2 mt-6" aria-label="Pagination">
        <button
          onClick={() => goToPage(page - 1)}
          disabled={page === 1}
          className="px-3 py-2 text-sm bg-slate-800 border border-slate-700 rounded-lg text-slate-300 hover:bg-slate-700 hover:text-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
          aria-label="Previous page"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        {start > 1 && (
          <>
            <button
              onClick={() => goToPage(1)}
              className="px-3 py-2 text-sm bg-slate-800 border border-slate-700 rounded-lg text-slate-300 hover:bg-slate-700 hover:text-slate-100 transition"
            >
              1
            </button>
            {start > 2 && (
              <span className="px-2 text-slate-500">...</span>
            )}
          </>
        )}
        {pages.map((p) => (
          <button
            key={p}
            onClick={() => goToPage(p)}
            className={`px-3 py-2 text-sm rounded-lg transition ${
              p === page
                ? "bg-emerald-600 text-white"
                : "bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-slate-100"
            }`}
            aria-label={`Page ${p}`}
            aria-current={p === page ? "page" : undefined}
          >
            {p}
          </button>
        ))}
        {end < totalPages && (
          <>
            {end < totalPages - 1 && (
              <span className="px-2 text-slate-500">...</span>
            )}
            <button
              onClick={() => goToPage(totalPages)}
              className="px-3 py-2 text-sm bg-slate-800 border border-slate-700 rounded-lg text-slate-300 hover:bg-slate-700 hover:text-slate-100 transition"
            >
              {totalPages}
            </button>
          </>
        )}
        <button
          onClick={() => goToPage(page + 1)}
          disabled={page === totalPages}
          className="px-3 py-2 text-sm bg-slate-800 border border-slate-700 rounded-lg text-slate-300 hover:bg-slate-700 hover:text-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
          aria-label="Next page"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </nav>
    );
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
        <div className="flex flex-col sm:flex-row gap-3">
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
          <select
            value={pagination.limit}
            onChange={handleLimitChange}
            className="px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition min-w-[120px]"
            aria-label="Notes per page"
          >
            <option value={5}>5 per page</option>
            <option value={10}>10 per page</option>
            <option value={20}>20 per page</option>
            <option value={50}>50 per page</option>
          </select>
        </div>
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
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="list" aria-label="Notes">
            {filteredNotes.map((item) => (
              <Noteitem key={item._id} note={item} />
            ))}
          </div>
          {renderPagination()}
        </>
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