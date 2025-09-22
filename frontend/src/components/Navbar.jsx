import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-gray-100 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-extrabold tracking-wide cursor-pointer text-emerald-400">
          <Link to="/">iNotebook</Link>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex space-x-8 text-lg font-medium">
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
        </div>
      )}
    </nav>
  );
};

export default Navbar;
