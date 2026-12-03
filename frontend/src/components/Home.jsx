import { Link } from "react-router-dom";
import Notes from "./Notes";
import AddNote from "./AddNote";
import AuthContext from "../context/auth/AuthContext";
import { useContext } from "react";

const Home = () => {
  const { isAuthenticated } = useContext(AuthContext);

  if (!isAuthenticated) {
    // Not logged in view
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 text-slate-100 px-4">
        <div className="text-center max-w-2xl">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-emerald-500/20 mb-8">
            <svg className="w-10 h-10 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a1 1 0 01-1 1h-1" />
            </svg>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
            Welcome to Synapse
          </h1>
          <p className="text-slate-400 text-lg mb-10 max-w-md mx-auto leading-relaxed">
            Your thoughts, connected. A secure, beautiful space to capture ideas,
            organize notes, and build your second brain.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/login"
              className="px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-emerald-500/25 focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-slate-950"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-semibold transition-all border border-slate-700 focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-slate-950"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Logged in view
  return (
    <div className="flex flex-col items-center min-h-screen px-4 py-8 bg-slate-950 text-slate-100">
      <AddNote />
      <div className="w-full max-w-6xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-slate-100">Your Notes</h2>
        </div>
        <Notes />
      </div>
    </div>
  );
};

export default Home;