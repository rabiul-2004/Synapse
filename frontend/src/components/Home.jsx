import { Link } from "react-router-dom";
import Notes from "./Notes";
import AddNote from "./AddNote";
import NoteContext from "../context/notes/NoteContext";
import { useContext } from "react";

const Home = () => {
  const { isAuthenticated } = useContext(NoteContext);

  if (!isAuthenticated) {
    // Not logged in view
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-gray-100 px-4">
        <h1 className="text-4xl font-bold text-emerald-400 mb-4">
          Welcome to iNotebook
        </h1>
        <p className="text-gray-400 text-lg mb-8 text-center max-w-md">
          Please login or signup to start creating and managing your notes
          securely.
        </p>
        <div className="flex gap-4">
          <Link
            to="/login"
            className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-semibold transition"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-semibold transition"
          >
            Signup
          </Link>
        </div>
      </div>
    );
  }

  // Logged in view
  return (
    <div className="flex flex-col items-center min-h-screen px-4 py-8 bg-gray-900 text-gray-100">
      <AddNote />
      <div className="w-full max-w-6xl">
        <h2 className="text-2xl font-semibold text-gray-200 mb-6">
          Your Notes
        </h2>
        <Notes />
      </div>
    </div>
  );
};

export default Home;
