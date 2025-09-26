import NoteContext from "./NoteContext";
import { useState, useEffect } from "react";

const NoteState = (props) => {
  const [allnotes, setAllnotes] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("token")
  );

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
    fetchAllNotes();
  }, []);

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

  const dologin = async (account) => {
    try {
      const response = await fetch("http://localhost:3000/api/user/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(account),
      });

      const result = await response.json();

      if (result.success) {
        localStorage.setItem("token", result.token);
        setIsAuthenticated(true);
        await fetchAllNotes();
        return { success: true };
      } else {
        return { success: false, error: result.error };
      }
    } catch (error) {
      console.error(error);
      return { success: false, error: "Something went wrong. Try again." };
    }
  };

  const dosignup = async (account) => {
    try {
      const response = await fetch("http://localhost:3000/api/user/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(account),
      });

      const result = await response.json();

      if (result.success) {
        localStorage.setItem("token", result.token);
        setIsAuthenticated(true);
        await fetchAllNotes();
        return { success: true };
      } else {
        return { success: false, error: result.error };
      }
    } catch (error) {
      console.error(error);
      return { success: false, error: "Something went wrong. Try again." };
    }
  };

  const dologout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
    setAllnotes([]);
  };

  const getuser = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/user/getuser", {
        method: "POST",
        headers: getAuthHeaders(),
      });
      const result = await response.json();
      return result.userdata.name;
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <NoteContext.Provider
      value={{
        allnotes,
        addNote,
        editNote,
        deleteNote,
        dologin,
        dosignup,
        dologout,
        getuser,
        isAuthenticated,
      }}
    >
      {props.children}
    </NoteContext.Provider>
  );
};

export default NoteState;
