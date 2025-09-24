import NoteContext from "./NoteContext";
import { useState, useEffect } from "react";

const NoteState = (props) => {
  const [allnotes, setAllnotes] = useState([]);
  useEffect(() => {
    const myHeaders = new Headers();
    myHeaders.append(
      "auth-token",
      "eyJhbGciOiJIUzI1NiJ9.NjhjZDI5MmM1YzNlYjk1NmE1ZWFmZTQ5.LqYGWAWjl0o3uDP4vLn2Ic8jo6ejdaLAaa5tBfM-Iuw"
    );

    const requestOptions = {
      method: "GET",
      headers: myHeaders,
      redirect: "manual",
    };

    fetch("http://localhost:3000/api/notes/getallnotes", requestOptions)
      .then((response) => response.json())
      .then((result) => setAllnotes(result))
      .catch((error) => console.error(error));
  }, [allnotes]);

  const addNote = (formData) => {
    const myHeaders = new Headers();
    myHeaders.append(
      "auth-token",
      "eyJhbGciOiJIUzI1NiJ9.NjhjZDI5MmM1YzNlYjk1NmE1ZWFmZTQ5.LqYGWAWjl0o3uDP4vLn2Ic8jo6ejdaLAaa5tBfM-Iuw"
    );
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
      .then((result) => setAllnotes(allnotes.concat(result)))
      .catch((error) => console.error(error));
  };

  const editNote = async (id, title, description, tag) => {
    const myHeaders = new Headers();
    myHeaders.append(
      "auth-token",
      "eyJhbGciOiJIUzI1NiJ9.NjhjZDI5MmM1YzNlYjk1NmE1ZWFmZTQ5.LqYGWAWjl0o3uDP4vLn2Ic8jo6ejdaLAaa5tBfM-Iuw"
    );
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
      .then((result) => console.log(result))
      .catch((error) => console.error(error));

    console.log("Editing note with id: ", id);
  };

  const deleteNote = async (id) => {
    const myHeaders = new Headers();
    myHeaders.append(
      "auth-token",
      "eyJhbGciOiJIUzI1NiJ9.NjhjZDI5MmM1YzNlYjk1NmE1ZWFmZTQ5.LqYGWAWjl0o3uDP4vLn2Ic8jo6ejdaLAaa5tBfM-Iuw"
    );

    const requestOptions = {
      method: "DELETE",
      headers: myHeaders,
      redirect: "manual",
    };

    fetch(`http://localhost:3000/api/notes/deletenote/${id}`, requestOptions)
      .then((response) => response.text())
      .then((result) => {
        console.log(result);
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
          return { success: true };
        } else {
          return { success: false, error: result.error };
        }
      })
      .catch((error) => console.error(error));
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
          return { success: true };
        } else {
          return { success: false, error: result.error };
        }
      })
      .catch((error) => console.error(error));
  };

  return (
    <NoteContext.Provider
      value={{ allnotes, addNote, editNote, deleteNote, dologin, dosignup }}
    >
      {props.children}
    </NoteContext.Provider>
  );
};

export default NoteState;
