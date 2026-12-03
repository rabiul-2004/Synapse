import NoteContext from "./NoteContext";
import { useState, useEffect, useCallback, useContext } from "react";
import AuthContext from "../auth/AuthContext";

const NoteState = (props) => {
  const { isAuthenticated } = useContext(AuthContext);
  const [allnotes, setAllnotes] = useState([]);
  const [filteredNotes, setFilteredNotes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterTag, setFilterTag] = useState("All");
  const [isLoading, setIsLoading] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

  const getAuthHeaders = useCallback(() => {
    const myHeaders = new Headers();
    const token = localStorage.getItem("token");
    if (token) {
      myHeaders.append("Authorization", `Bearer ${token}`);
    }
    return myHeaders;
  }, []);

  const filterNotes = useCallback((notes, search, tag) => {
    let filtered = notes;

    if (search) {
      const lowerSearch = search.toLowerCase();
      filtered = filtered.filter(
        (note) =>
          note.title.toLowerCase().includes(lowerSearch) ||
          note.description.toLowerCase().includes(lowerSearch)
      );
    }

    if (tag && tag !== "All") {
      filtered = filtered.filter((note) =>
        note.tag.toLowerCase() === tag.toLowerCase()
      );
    }

    setFilteredNotes(filtered);
  }, []);

  const handleSearch = useCallback((term) => {
    setSearchTerm(term);
    filterNotes(allnotes, term, filterTag);
  }, [allnotes, filterTag, filterNotes]);

  const handleFilter = useCallback((tag) => {
    setFilterTag(tag);
    filterNotes(allnotes, searchTerm, tag);
  }, [allnotes, searchTerm, filterNotes]);

  const fetchAllNotes = useCallback(async (page = 1, limit = 10) => {
    const token = localStorage.getItem("token");
    if (!token) return;

    setIsLoading(true);
    try {
      const response = await fetch(
        `${API_URL}/api/notes/getallnotes?page=${page}&limit=${limit}`,
        {
          method: "GET",
          headers: getAuthHeaders(),
        }
      );
      const result = await response.json();
      if (result.success && result.notes) {
        setAllnotes(result.notes);
        filterNotes(result.notes, searchTerm, filterTag);
        return result.pagination || null;
      }
      return null;
    } catch (error) {
      console.error(error);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [API_URL, getAuthHeaders, searchTerm, filterTag, filterNotes]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchAllNotes();
    } else {
      setAllnotes([]);
      setFilteredNotes([]);
    }
  }, [isAuthenticated, fetchAllNotes]);

  const addNote = useCallback(async (formData) => {
    try {
      const myHeaders = getAuthHeaders();
      myHeaders.append("Content-Type", "application/json");

      const tag = formData.tag?.trim() || "General";

      const raw = JSON.stringify({
        title: formData.title,
        description: formData.description,
        tag,
      });

      const response = await fetch(`${API_URL}/api/notes/createnote`, {
        method: "POST",
        headers: myHeaders,
        body: raw,
      });

      const result = await response.json();
      if (result.success) {
        await fetchAllNotes();
        return { success: true };
      }
      return { success: false, error: result.error || "Failed to add note" };
    } catch (error) {
      console.error(error);
      return { success: false, error: "Something went wrong" };
    }
  }, [API_URL, getAuthHeaders, fetchAllNotes]);

  const editNote = useCallback(async (id, title, description, tag) => {
    try {
      const myHeaders = getAuthHeaders();
      myHeaders.append("Content-Type", "application/json");

      const raw = JSON.stringify({ title, description, tag });

      const response = await fetch(`${API_URL}/api/notes/updatenote/${id}`, {
        method: "PUT",
        headers: myHeaders,
        body: raw,
      });

      const result = await response.json();
      if (result.success) {
        await fetchAllNotes();
        return { success: true };
      }
      return { success: false, error: result.error || "Failed to update note" };
    } catch (error) {
      console.error(error);
      return { success: false, error: "Something went wrong" };
    }
  }, [API_URL, getAuthHeaders, fetchAllNotes]);

  const deleteNote = useCallback(async (id) => {
    try {
      const response = await fetch(`${API_URL}/api/notes/deletenote/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });

      const result = await response.json();
      if (result.success) {
        const newAllnotes = allnotes.filter((item) => item._id !== id);
        setAllnotes(newAllnotes);
        filterNotes(newAllnotes, searchTerm, filterTag);
        return { success: true };
      }
      return { success: false, error: result.error || "Failed to delete note" };
    } catch (error) {
      console.error(error);
      return { success: false, error: "Something went wrong" };
    }
  }, [API_URL, getAuthHeaders, allnotes, searchTerm, filterTag, filterNotes]);

  return (
    <NoteContext.Provider
      value={{
        allnotes,
        filteredNotes,
        isLoading,
        addNote,
        editNote,
        deleteNote,
        fetchAllNotes,
        getAuthHeaders,
        searchTerm,
        filterTag,
        handleSearch,
        handleFilter,
      }}
    >
      {props.children}
    </NoteContext.Provider>
  );
};

export default NoteState;