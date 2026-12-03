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
      <nav className="flex items-center justify-center gap-2 mt-8" aria-label="Pagination">
        <button
          onClick={() => goToPage(page - 1)}
          disabled={page === 1}
          className="btn-paper text-mono text-sm py-2 px-3 disabled:opacity-40"
          aria-label="Previous page"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        {start > 1 && (
          <>
            <button
              onClick={() => goToPage(1)}
              className="btn-paper text-mono text-sm py-2 px-3"
            >
              1
            </button>
            {start > 2 && (
              <span className="px-2 text-mono text-ink-soft">…</span>
            )}
          </>
        )}
        {pages.map((p) => (
          <button
            key={p}
            onClick={() => goToPage(p)}
            className={`btn-paper text-mono text-sm py-2 px-3 ${p === page ? 'btn-paper--primary' : ''}`}
            aria-label={`Page ${p}`}
            aria-current={p === page ? "page" : undefined}
          >
            {p}
          </button>
        ))}
        {end < totalPages && (
          <>
            {end < totalPages - 1 && (
              <span className="px-2 text-mono text-ink-soft">…</span>
            )}
            <button
              onClick={() => goToPage(totalPages)}
              className="btn-paper text-mono text-sm py-2 px-3"
            >
              {totalPages}
            </button>
          </>
        )}
        <button
          onClick={() => goToPage(page + 1)}
          disabled={page === totalPages}
          className="btn-paper text-mono text-sm py-2 px-3 disabled:opacity-40"
          aria-label="Next page"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </nav>
    );
  };

  // Pencil scribble loading
  const LoadingPencil = () => (
    <div className="loading-pencil" aria-busy="true" aria-label="Loading notes">
      <svg viewBox="0 0 48 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 18L12 6M12 6L20 14M20 14L28 4M28 4L36 16M36 16L44 8" stroke="#1F1D2B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="8" strokeDashoffset="8" className="animate-pencil-scribble"/>
        <circle cx="44" cy="8" r="3" fill="#E8503A" className="animate-doodle-bob"/>
      </svg>
    </div>
  );

  return (
    <div>
      {/* Search & Filter bar */}
      <div className="mb-8 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 input-line">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-soft pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search notes…"
            value={localSearch}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-3 bg-transparent text-ink placeholder-ink-soft focus:outline-none"
            aria-label="Search notes"
          />
          <span className="line-draw" aria-hidden="true" />
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <select
            value={filterTag}
            onChange={handleFilterChange}
            className="btn-paper text-mono text-sm py-3 px-4 min-w-[150px] appearance-none bg-paper-deep"
            aria-label="Filter by tag"
          >
            {uniqueTags.map((tag) => (
              <option key={tag} value={tag}>{tag}</option>
            ))}
          </select>
          <select
            value={pagination.limit}
            onChange={handleLimitChange}
            className="btn-paper text-mono text-sm py-3 px-4 min-w-[120px] appearance-none bg-paper-deep"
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
            <div key={i} className="h-56 bg-paper-deep border-ink border-2 shadow-paper animate-pulse" />
          ))}
        </div>
      ) : filteredNotes.length !== 0 ? (
        <>
          <div className="stagger-notes grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="list" aria-label="Notes">
            {filteredNotes.map((item) => (
              <Noteitem key={item._id} note={item} />
            ))}
          </div>
          {renderPagination()}
        </>
      ) : (
        <div className="text-center py-16">
          {/* Empty state doodle */}
          <div className="empty-doodle mx-auto mb-6 animate-doodle-draw" aria-hidden="true">
            <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="20" y="40" width="120" height="100" rx="4" stroke="#1F1D2B" strokeWidth="2.5" strokeDasharray="280" strokeDashoffset="280" className="animate-doodle-draw"/>
              <path d="M40 70h80M40 90h60M40 110h40" stroke="#1F1D2B" strokeWidth="2" strokeLinecap="round" strokeDasharray="100" strokeDashoffset="100" className="animate-doodle-draw" style={{animationDelay: "0.5s"}}/>
              <circle cx="100" cy="30" r="6" fill="#E8503A" className="animate-doodle-bob"/>
            </svg>
          </div>
          <p className="text-heading text-2xl text-ink mb-2">
            {allnotes.length === 0
              ? "No notes yet"
              : "Nothing matches"}
          </p>
          <p className="text-ink-soft max-w-md mx-auto">
            {allnotes.length === 0
              ? "Create your first note above — it'll appear right here."
              : "Try a different search or filter."}
          </p>
        </div>
      )}
    </div>
  );
};

export default Notes;