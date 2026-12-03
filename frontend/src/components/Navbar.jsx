import { useState, useContext } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import AuthContext from "../context/auth/AuthContext";
import { toast } from "react-toastify";

const Navbar = () => {
  const { isAuthenticated, dologout } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    dologout();
    navigate("/login");
    toast.success("LOGGED OUT");
    setIsOpen(false);
  };

  const closeMobileMenu = () => {
    setIsOpen(false);
  };

  // Paper strip mark - hand-drawn spark synapse
  const SynapseMark = () => (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" style={{transform: "rotate(-3deg)"}}>
      <path d="M7 18L11 14M11 14L7 10M11 14H21M14 7V7M14 14V14M14 21V21" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="14" cy="14" r="2.5" fill="currentColor"/>
    </svg>
  );

  return (
    <nav className="border-b-ink border-b-2 bg-paper sticky top-0 z-50 shadow-paper-sm" role="navigation" aria-label="Main navigation">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" onClick={closeMobileMenu} className="flex items-center gap-2 hover:opacity-80 transition-opacity" aria-label="Synapse home">
          <SynapseMark />
          <span className="text-2xl font-heading tracking-wide text-ink">Synapse</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          <ul className="flex space-x-6" role="menubar">
            <li role="none">
              <Link
                role="menuitem"
                className={`text-mono text-sm font-medium transition-colors relative py-1 ${location.pathname === '/' ? 'active-underline' : 'text-ink-soft hover:text-cobalt'}`}
                to="/"
                onClick={closeMobileMenu}
              >
                Home
              </Link>
            </li>
            <li role="none">
              <Link
                role="menuitem"
                className={`text-mono text-sm font-medium transition-colors relative py-1 ${location.pathname === '/about' ? 'active-underline' : 'text-ink-soft hover:text-cobalt'}`}
                to="/about"
                onClick={closeMobileMenu}
              >
                About
              </Link>
            </li>
            <li role="none">
              <Link
                role="menuitem"
                className={`text-mono text-sm font-medium transition-colors relative py-1 ${location.pathname === '/contact' ? 'active-underline' : 'text-ink-soft hover:text-cobalt'}`}
                to="/contact"
                onClick={closeMobileMenu}
              >
                Contact
              </Link>
            </li>
          </ul>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-3 ml-4 border-l border-ink pl-4">
            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="btn-paper btn-paper--danger text-mono text-sm h-9"
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={closeMobileMenu}
                  className="btn-paper text-mono text-sm h-9"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={closeMobileMenu}
                  className="btn-paper btn-paper--primary text-mono text-sm h-9"
                >
                  Signup
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded border-ink border bg-paper-deep hover:bg-paper transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div id="mobile-menu" className="md:hidden bg-paper-deep border-t border-ink animate-slide-down" role="dialog" aria-label="Mobile menu">
          <ul className="flex flex-col space-y-3 py-4 px-6 text-lg font-medium">
            <li>
              <Link
                className="text-mono hover:text-cobalt transition-colors block py-2"
                to="/"
                onClick={closeMobileMenu}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                className="text-mono hover:text-cobalt transition-colors block py-2"
                to="/about"
                onClick={closeMobileMenu}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                className="text-mono hover:text-cobalt transition-colors block py-2"
                to="/contact"
                onClick={closeMobileMenu}
              >
                Contact
              </Link>
            </li>
          </ul>

          {/* Auth Buttons for Mobile */}
          <div className="flex flex-col space-y-2 px-6 pb-6 pt-4 border-t border-ink">
            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="btn-paper btn-paper--danger text-mono text-center w-full"
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={closeMobileMenu}
                  className="btn-paper text-mono text-center block w-full"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={closeMobileMenu}
                  className="btn-paper btn-paper--primary text-mono text-center block w-full"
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