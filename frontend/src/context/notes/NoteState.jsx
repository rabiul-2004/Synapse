import NoteContext from "./NoteContext";
import { useState } from "react";

const NoteState = (props) => {
  const [allnotes, setAllnotes] = useState([
    {
      _id: "68cd4e7e31a3fc4d6a4a7338",
      user: "68cc10b375b3cf56e5b0b02f",
      title: "Meeting Notes - Project Atlas",
      description:
        "Summary of key discussion points and action items from today’s project meeting.",
      tag: "work",
      createdAt: "2025-09-19T12:37:18.143Z",
      updatedAt: "2025-09-19T12:37:18.143Z",
      __v: 0,
    },
    {
      _id: "68cd4e9031a3fc4d6a4a733a",
      user: "68cc10b375b3cf56e5b0b02f",
      title: "Book Ideas",
      description:
        "Rough outline and brainstorming for my next writing project.",
      tag: "creative",
      createdAt: "2025-09-19T12:37:36.995Z",
      updatedAt: "2025-09-19T12:37:36.995Z",
      __v: 0,
    },
    {
      _id: "68cd4eac31a3fc4d6a4a733c",
      user: "68cc10b375b3cf56e5b0b02f",
      title: "Workout Tracker",
      description: "Daily exercise log including sets, reps, and duration.",
      tag: "health",
      createdAt: "2025-09-19T12:38:04.171Z",
      updatedAt: "2025-09-19T12:38:04.171Z",
      __v: 0,
    },
    {
      _id: "68cd4ebf31a3fc4d6a4a733e",
      user: "68cc10b375b3cf56e5b0b02f",
      title: "Travel Bucket List",
      description: "Places I want to visit along with reasons and notes.",
      tag: "personal",
      createdAt: "2025-09-19T12:38:23.168Z",
      updatedAt: "2025-09-19T12:38:23.168Z",
      __v: 0,
    },
  ]);

  return (
    <NoteContext.Provider value={{ allnotes, setAllnotes }}>
      {props.children}
    </NoteContext.Provider>
  );
};

export default NoteState;
