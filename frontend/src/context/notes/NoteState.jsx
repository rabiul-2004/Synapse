import NoteContext from "./NoteContext";
import { useState, useEffect, useContext } from "react";
import AuthContext from "../auth/AuthContext";

const NoteState = (props) => {
  const { isAuthenticated } = useContext(AuthContext);
  const [allnotes, setAllnotes] = useState([]);

  const getAuthHeaders = () => {
    const myHeaders = new Headers();
    const token = localStorage.getItem("token");
    if (token) {
      myHeaders.append("auth-token", token);
    }
    return myHeaders;
  };

  const fetchAllNotes = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const response = await fetch(
        "http://localhost:3000/api/notes/getallnotes",
        {
          method: "GET",
          headers: getAuthHeaders(),
        }
      );
      const result = await response.json();
      setAllnotes(result);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchAllNotes();
    } else {
      setAllnotes([]);
    }
  }, [isAuthenticated]);

  const addNote = async (formData) => {
    try {
      const myHeaders = getAuthHeaders();
      myHeaders.append("Content-Type", "application/json");

      if (formData.tag === "") {
        formData.tag = "General";
      }

      const raw = JSON.stringify({
        title: formData.title,
        description: formData.description,
        tag: formData.tag,
      });

      const response = await fetch(
        "http://localhost:3000/api/notes/createnote",
        {
          method: "POST",
          headers: myHeaders,
          body: raw,
        }
      );

      const result = await response.json();
      setAllnotes(allnotes.concat(result));
      fetchAllNotes();
      return { success: true };
    } catch (error) {
      console.error(error);
      return { success: false };
    }
  };

  const editNote = async (id, title, description, tag) => {
    try {
      const myHeaders = getAuthHeaders();
      myHeaders.append("Content-Type", "application/json");

      const raw = JSON.stringify({ title, description, tag });

      await fetch(`http://localhost:3000/api/notes/updatenote/${id}`, {
        method: "PUT",
        headers: myHeaders,
        body: raw,
      });
      fetchAllNotes();
      return { success: true };
    } catch (error) {
      console.error(error);
      return { success: false };
    }
  };

  const deleteNote = async (id) => {
    try {
      await fetch(`http://localhost:3000/api/notes/deletenote/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });

      const newAllnote = allnotes.filter((item) => item._id !== id);
      setAllnotes(newAllnote);
      return { success: true };
    } catch (error) {
      console.error(error);
      return { success: false };
    }
  };

  return (
    <NoteContext.Provider
      value={{
        allnotes,
        setAllnotes,
        addNote,
        editNote,
        deleteNote,
        fetchAllNotes,
        getAuthHeaders,
      }}
    >
      {props.children}
    </NoteContext.Provider>
  );
};

export default NoteState;
