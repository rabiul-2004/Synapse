import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import NoteContext from "../context/notes/NoteContext";
import { toast } from "react-toastify";

const Navbar = () => {
  const { isAuthenticated, dologout } = useContext(NoteContext);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    dologout();
    navigate("/login");
    toast.success("Logged Out Successfully");
  };

  return (
    <nav className="bg-gray-900 text-gray-100 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-extrabold tracking-wide cursor-pointer text-emerald-400">
          <Link to="/">iNotebook</Link>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8 text-lg font-medium">
          <ul className="flex space-x-8">
            <li>
              <Link className="hover:text-emerald-400 transition" to="/">
                Home
              </Link>
            </li>
            <li>
              <Link className="hover:text-emerald-400 transition" to="/about">
                About
              </Link>
            </li>
            <li>
              <Link className="hover:text-emerald-400 transition" to="/contact">
                Contact
              </Link>
            </li>
          </ul>

          {/* Auth Buttons */}
          <div className="flex space-x-4">
            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-lg border border-emerald-500 text-emerald-400 hover:bg-emerald-500 hover:text-white transition"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 rounded-lg bg-emerald-500 text-white hover:bg-emerald-600 transition"
                >
                  Signup
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div
          className="md:hidden cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-7 w-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-7 w-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-gray-800">
          <ul className="flex flex-col space-y-4 py-4 px-6 text-lg font-medium">
            <li>
              <Link
                className="hover:text-emerald-400 transition cursor-pointer"
                to="/"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                className="hover:text-emerald-400 transition cursor-pointer"
                to="/about"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                className="hover:text-emerald-400 transition cursor-pointer"
                to="/contact"
              >
                Contact
              </Link>
            </li>
          </ul>

          {/* Auth Buttons for Mobile */}
          <div className="flex flex-col space-y-3 px-6 pb-6">
            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition text-center"
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-lg border border-emerald-500 text-emerald-400 hover:bg-emerald-500 hover:text-white transition text-center"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 rounded-lg bg-emerald-500 text-white hover:bg-emerald-600 transition text-center"
                >
                  Signup
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
