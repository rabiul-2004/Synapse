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

  const fetchAllNotes = () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const myHeaders = getAuthHeaders();

    const requestOptions = {
      method: "GET",
      headers: myHeaders,
    };

    fetch("http://localhost:3000/api/notes/getallnotes", requestOptions)
      .then((response) => response.json())
      .then((result) => setAllnotes(result))
      .catch((error) => console.error(error));
  };

  useEffect(() => {
    fetchAllNotes();
  }, []);

  const addNote = (formData) => {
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

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "manual",
    };

    fetch("http://localhost:3000/api/notes/createnote", requestOptions)
      .then((response) => response.json())
      .then((result) => {
        setAllnotes(allnotes.concat(result));
        fetchAllNotes();
      })
      .catch((error) => console.error(error));
  };

  const editNote = async (id, title, description, tag) => {
    const myHeaders = getAuthHeaders();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({ title, description, tag });

    const requestOptions = {
      method: "PUT",
      headers: myHeaders,
      body: raw,
      redirect: "manual",
    };

    fetch(`http://localhost:3000/api/notes/updatenote/${id}`, requestOptions)
      .then((response) => response.json())
      .then(() => {
        fetchAllNotes();
      })
      .catch((error) => console.error(error));
  };

  const deleteNote = async (id) => {
    const myHeaders = getAuthHeaders();

    const requestOptions = {
      method: "DELETE",
      headers: myHeaders,
      redirect: "manual",
    };

    fetch(`http://localhost:3000/api/notes/deletenote/${id}`, requestOptions)
      .then((response) => response.text())
      .then(() => {
        const newAllnote = allnotes.filter((item) => item._id !== id);
        setAllnotes(newAllnote);
      })
      .catch((error) => console.error(error));
  };

  const dologin = async (account) => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      email: account.email,
      password: account.password,
    });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "manual",
    };

    fetch("http://localhost:3000/api/user/login", requestOptions)
      .then((response) => response.json())
      .then((result) => {
        if (result.success) {
          localStorage.setItem("token", result.token);
          setIsAuthenticated(true);
          fetchAllNotes();
          return { success: true };
        } else {
          return { success: false, error: result.error };
        }
      })
      .catch((error) => console.error(error));

    fetchAllNotes();
  };

  const dosignup = async (account) => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      name: account.name,
      email: account.email,
      password: account.password,
    });

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "manual",
    };

    fetch("http://localhost:3000/api/user/signup", requestOptions)
      .then((response) => response.json())
      .then((result) => {
        if (result.success) {
          localStorage.setItem("token", result.token);
          setIsAuthenticated(true);
          fetchAllNotes();
          return { success: true };
        } else {
          return { success: false, error: result.error };
        }
      })
      .catch((error) => console.error(error));

    fetchAllNotes();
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
        isAuthenticated,
      }}
    >
      {props.children}
    </NoteContext.Provider>
  );
};

export default NoteState;
